'use strict';
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
var ENT = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'"
};
function decodeXml(s) {
  if (s.indexOf("&") < 0) return s;
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-z]+);/g, function (m, e) {
    if (e.charAt(0) === "#") {
      var code = e.charAt(1) === "x" || e.charAt(1) === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return isNaN(code) ? m : String.fromCharCode(code);
    }
    return ENT[e] !== void 0 ? ENT[e] : m;
  });
}
function parseXmltvTime(s) {
  if (!s) return 0;
  var m = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?\s*([+-]\d{2}):?(\d{2})?/.exec(s.trim());
  if (!m) {
    var m2 = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?/.exec(s.trim());
    if (!m2) return 0;
    return Date.UTC(+m2[1], +m2[2] - 1, +m2[3], +m2[4], +m2[5], +(m2[6] || 0));
  }
  var utc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
  var sign = m[7].charAt(0) === "-" ? -1 : 1;
  var offMin = sign * (Math.abs(parseInt(m[7], 10)) * 60 + parseInt(m[8] || "0", 10));
  return utc - offMin * 6e4;
}
function attr(tag, name) {
  var re = new RegExp("\\s" + name + '\\s*=\\s*"([^"]*)"');
  var m = re.exec(tag);
  if (m) return decodeXml(m[1]);
  var re2 = new RegExp("\\s" + name + "\\s*=\\s*'([^']*)'");
  var m2 = re2.exec(tag);
  return m2 ? decodeXml(m2[1]) : "";
}
function childText(xml, name) {
  var open = xml.indexOf("<" + name);
  if (open < 0) return "";
  var gt = xml.indexOf(">", open);
  if (gt < 0) return "";
  if (xml.charAt(gt - 1) === "/") return "";
  var close = xml.indexOf("</" + name + ">", gt);
  if (close < 0) return "";
  var t = xml.slice(gt + 1, close);
  if (t.indexOf("<![CDATA[") >= 0) t = t.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  return decodeXml(t.trim());
}
function allChildText(xml, name) {
  var out = [];
  var pos = 0;
  for (;;) {
    var open = xml.indexOf("<" + name, pos);
    if (open < 0) break;
    var gt = xml.indexOf(">", open);
    var close = xml.indexOf("</" + name + ">", gt);
    if (gt < 0 || close < 0) break;
    out.push(decodeXml(xml.slice(gt + 1, close).trim()));
    pos = close + name.length + 3;
  }
  return out;
}
var XmltvParser = function () {
  "use strict";

  function XmltvParser(opts) {
    _classCallCheck(this, XmltvParser);
    this.opts = opts || {};
    this.buf = "";
    this.count = 0;
  }
  return _createClass(XmltvParser, [{
    key: "write",
    value: function write(chunk) {
      this.buf += chunk;
      this._drain();
    }
  }, {
    key: "end",
    value: function end() {
      this._drain();
      this.buf = "";
    }
  }, {
    key: "_drain",
    value: function _drain() {
      var buf = this.buf;
      var pos = 0;
      var opts = this.opts;
      for (;;) {
        var p = buf.indexOf("<programme", pos);
        var c = buf.indexOf("<channel", pos);
        var start2 = void 0;
        var isProg = void 0;
        if (p < 0 && c < 0) {
          var lt = buf.lastIndexOf("<");
          pos = lt >= pos ? lt : buf.length;
          break;
        }
        if (p >= 0 && (c < 0 || p < c)) {
          start2 = p;
          isProg = true;
        } else {
          start2 = c;
          isProg = false;
        }
        var endTag = isProg ? "</programme>" : "</channel>";
        var end = buf.indexOf(endTag, start2);
        if (end < 0) {
          if (!isProg) {
            var gt2 = buf.indexOf(">", start2);
            if (gt2 > 0 && buf.charAt(gt2 - 1) === "/") {
              var tag2 = buf.slice(start2, gt2 + 1);
              if (opts.onChannel) opts.onChannel({
                id: attr(tag2, "id"),
                names: [],
                icon: ""
              });
              pos = gt2 + 1;
              continue;
            }
          }
          pos = start2;
          break;
        }
        var xml = buf.slice(start2, end + endTag.length);
        pos = end + endTag.length;
        var gt = xml.indexOf(">");
        var tag = xml.slice(0, gt + 1);
        if (isProg) {
          var ch = attr(tag, "channel");
          if (opts.wantProgramme && !opts.wantProgramme(ch)) continue;
          var startMs = parseXmltvTime(attr(tag, "start"));
          var stopMs = parseXmltvTime(attr(tag, "stop")) || startMs + 30 * 6e4;
          if (opts.from && stopMs < opts.from) continue;
          if (opts.to && startMs > opts.to) continue;
          this.count++;
          if (opts.onProgramme) {
            opts.onProgramme({
              channel: ch,
              start: startMs,
              stop: stopMs,
              title: childText(xml, "title"),
              sub: childText(xml, "sub-title"),
              desc: childText(xml, "desc")
            });
          }
        } else if (opts.onChannel) {
          var iconM = /<icon[^>]*src\s*=\s*"([^"]*)"/.exec(xml);
          opts.onChannel({
            id: attr(tag, "id"),
            names: allChildText(xml, "display-name"),
            icon: iconM ? decodeXml(iconM[1]) : ""
          });
        }
      }
      this.buf = buf.slice(pos);
    }
  }]);
}();
function normName(s) {
  return String(s || "").toLowerCase().replace(/\[[^\]]*\]|\([^)]*\)/g, " ").replace(/\b(hd|fhd|uhd|4k|sd|hevc|h265|backup)\b/g, " ").replace(/[^a-z0-9åäöæøüéè]+/g, "");
}
var EpgStore = function () {
  "use strict";

  function EpgStore() {
    _classCallCheck(this, EpgStore);
    this.reset();
  }
  return _createClass(EpgStore, [{
    key: "reset",
    value: function reset() {
      this.programmes = {};
      this.aliases = {};
      this.channelCount = 0;
      this.programmeCount = 0;
    }
  }, {
    key: "createParser",
    value: function createParser(keys, from, to) {
      var wantIds = {};
      var wantNames = {};
      var filter = keys && keys.length > 0;
      if (filter) {
        keys.forEach(function (k) {
          if (k.id) wantIds[k.id.toLowerCase()] = true;
          if (k.name) wantNames[normName(k.name)] = true;
        });
      }
      var self = this;
      return new XmltvParser({
        from,
        to,
        onChannel: function onChannel(ch) {
          if (!ch.id) return;
          var id = ch.id.toLowerCase();
          self.channelCount++;
          for (var i = 0; i < ch.names.length; i++) {
            var n = normName(ch.names[i]);
            if (!n) continue;
            if (!self.aliases[n]) self.aliases[n] = id;
            if (filter && wantNames[n]) wantIds[id] = true;
          }
          var nid = normName(ch.id);
          if (nid && !self.aliases[nid]) self.aliases[nid] = id;
          if (filter && nid && wantNames[nid]) wantIds[id] = true;
        },
        wantProgramme: filter ? function (chId) {
          return !!wantIds[String(chId).toLowerCase()];
        } : null,
        onProgramme: function onProgramme(p) {
          var id = String(p.channel).toLowerCase();
          var list = self.programmes[id];
          if (!list) list = self.programmes[id] = [];
          list.push([p.start, p.stop, p.title, (p.desc || "").slice(0, 600), p.sub || ""]);
          self.programmeCount++;
        }
      });
    }
  }, {
    key: "finish",
    value: function finish() {
      var progs = this.programmes;
      Object.keys(progs).forEach(function (id) {
        progs[id].sort(function (a, b) {
          return a[0] - b[0];
        });
        var out = [];
        for (var i = 0; i < progs[id].length; i++) {
          var p = progs[id][i];
          if (out.length && out[out.length - 1][0] === p[0]) continue;
          out.push(p);
        }
        progs[id] = out;
      });
    }
  }, {
    key: "resolve",
    value: function resolve(key) {
      if (key.id) {
        var id = key.id.toLowerCase();
        if (this.programmes[id]) return id;
        var viaAlias = this.aliases[normName(key.id)];
        if (viaAlias && this.programmes[viaAlias]) return viaAlias;
      }
      if (key.name) {
        var a = this.aliases[normName(key.name)];
        if (a && this.programmes[a]) return a;
      }
      return null;
    }
  }, {
    key: "query",
    value: function query(keys, from, to) {
      var out = {};
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        var id = this.resolve(key);
        if (!id) {
          out[key.k] = [];
          continue;
        }
        var list = this.programmes[id];
        var res = [];
        for (var j = 0; j < list.length; j++) {
          var p = list[j];
          if (p[1] < from) continue;
          if (p[0] > to) break;
          res.push(p);
        }
        out[key.k] = res;
      }
      return out;
    }
  }]);
}();
var http = require("http");
var https = require("https");
var urlLib = require("url");
var zlib = require("zlib");
var os = require("os");
var qs = require("querystring");
var StringDecoder = require("string_decoder").StringDecoder;
var VERSION = "0.2.0";
var LOCAL_PORT = 18765;
var LAN_PORT = 18766;
var DEFAULT_UA = "VLC/3.0.20 LibVLC/3.0.20";
var TLS_RETRY_CODES = ["UNABLE_TO_VERIFY_LEAF_SIGNATURE", "CERT_HAS_EXPIRED", "SELF_SIGNED_CERT_IN_CHAIN", "UNABLE_TO_GET_ISSUER_CERT_LOCALLY", "DEPTH_ZERO_SELF_SIGNED_CERT", "UNABLE_TO_GET_ISSUER_CERT", "CERT_UNTRUSTED", "ERR_TLS_CERT_ALTNAME_INVALID"];
function log() {
  try {
    console.log.apply(console, ["[LumaIPTV]"].concat([].slice.call(arguments)));
  } catch (e) {}
}
function fetchUpstream(target, options, cb) {
  var done = false;
  var redirects = 0;
  var insecure = false;
  var currentReq = null;
  function finish(err, res) {
    if (done) return;
    done = true;
    cb(err, res);
  }
  function go(u) {
    var parsed;
    try {
      parsed = urlLib.parse(u);
    } catch (e) {
      return finish(e);
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return finish(new Error("Invalid URL: " + u));
    var mod = parsed.protocol === "https:" ? https : http;
    var headers = {
      "User-Agent": options.ua || DEFAULT_UA,
      "Accept": "*/*",
      "Connection": "close"
    };
    if (options.gzip) headers["Accept-Encoding"] = "gzip";
    if (options.range) headers["Range"] = options.range;
    var reqOpts = {
      protocol: parsed.protocol,
      hostname: parsed.hostname,
      port: parsed.port || (parsed.protocol === "https:" ? 443 : 80),
      path: parsed.path,
      method: "GET",
      headers
    };
    if (parsed.auth) reqOpts.auth = parsed.auth;
    if (parsed.protocol === "https:") {
      reqOpts.servername = parsed.hostname;
      if (insecure) reqOpts.rejectUnauthorized = false;
    }
    var req = mod.request(reqOpts, function (res) {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects < 8) {
        redirects++;
        res.resume();
        go(urlLib.resolve(u, res.headers.location));
        return;
      }
      res.finalUrl = u;
      finish(null, res);
    });
    currentReq = req;
    req.on("error", function (err) {
      if (!insecure && parsed.protocol === "https:" && err && TLS_RETRY_CODES.indexOf(err.code) >= 0) {
        log("TLS error (" + err.code + "), retrying without certificate check:", parsed.hostname);
        insecure = true;
        go(u);
        return;
      }
      finish(err);
    });
    req.setTimeout(options.timeout || 3e4, function () {
      req.abort();
      finish(new Error("Timed out"));
    });
    req.end();
  }
  go(target);
  return {
    abort: function abort() {
      done = true;
      if (currentReq) try {
        currentReq.abort();
      } catch (e) {}
    }
  };
}
function streamText(target, ua, onChunk, onEnd) {
  fetchUpstream(target, {
    ua,
    gzip: true,
    timeout: 12e4
  }, function (err, res) {
    if (err) return onEnd(err);
    if (res.statusCode >= 400) {
      res.resume();
      return onEnd(new Error("HTTP " + res.statusCode));
    }
    var decoder = new StringDecoder("utf8");
    var gunzip = null;
    var first = true;
    var bytes = 0;
    var ended = false;
    function end(e) {
      if (ended) return;
      ended = true;
      if (!e) {
        var rest = decoder.end();
        if (rest) onChunk(rest, bytes);
      }
      onEnd(e || null);
    }
    res.on("data", function (chunk) {
      bytes += chunk.length;
      if (first) {
        first = false;
        if (chunk.length >= 2 && chunk[0] === 31 && chunk[1] === 139) {
          gunzip = zlib.createGunzip();
          gunzip.on("data", function (d) {
            onChunk(decoder.write(d), bytes);
          });
          gunzip.on("end", function () {
            end(null);
          });
          gunzip.on("error", function (e) {
            end(e);
          });
        } else if (chunk.length >= 6 && chunk[0] === 253 && chunk[1] === 55) {
          res.destroy();
          return end(new Error("XZ-compressed EPG is not supported, use .xml or .xml.gz"));
        }
      }
      if (gunzip) gunzip.write(chunk);else onChunk(decoder.write(chunk), bytes);
    });
    res.on("end", function () {
      if (gunzip) gunzip.end();else end(null);
    });
    res.on("error", function (e) {
      end(e);
    });
  });
}
var epg = {
  store: new EpgStore(),
  state: "idle",
  key: "",
  error: "",
  updated: 0,
  bytes: 0,
  loadId: 0
};
function epgStatus() {
  return {
    state: epg.state,
    key: epg.key,
    error: epg.error,
    updated: epg.updated,
    bytes: epg.bytes,
    channels: epg.store.channelCount,
    programmes: epg.store.programmeCount
  };
}
function loadEpg(body) {
  var urls = (body.urls || []).filter(function (u) {
    return !!u;
  });
  var key = String(body.key || urls.join("|"));
  var maxAge = (body.maxAgeHours || 12) * 36e5;
  if (!body.force && epg.key === key && (epg.state === "loading" || epg.state === "ready" && Date.now() - epg.updated < maxAge)) {
    return epgStatus();
  }
  var loadId = ++epg.loadId;
  var store = new EpgStore();
  var from = Date.now() - (body.pastHours || 6) * 36e5;
  var to = Date.now() + (body.futureHours || 48) * 36e5;
  var keys = body.keys || [];
  epg.key = key;
  epg.state = "loading";
  epg.error = "";
  epg.bytes = 0;
  if (!urls.length) {
    epg.state = "error";
    epg.error = "No EPG source";
    return epgStatus();
  }
  var errors = [];
  var i = 0;
  function next() {
    if (loadId !== epg.loadId) return;
    if (i >= urls.length) {
      store.finish();
      epg.store = store;
      epg.updated = Date.now();
      epg.state = store.programmeCount > 0 ? "ready" : "error";
      epg.error = store.programmeCount > 0 ? "" : errors.join("; ") || "No programmes found for the channels";
      log("EPG ready:", store.programmeCount, "programmes");
      return;
    }
    var url = urls[i++];
    var parser = store.createParser(keys, from, to);
    log("Loading EPG:", url);
    streamText(url, body.ua, function (text, bytes) {
      if (loadId !== epg.loadId) return;
      epg.bytes = bytes;
      parser.write(text);
    }, function (err) {
      if (err) errors.push(String(err.message || err));else parser.end();
      next();
    });
  }
  next();
  return epgStatus();
}
var inbox = [];
function lanAddresses() {
  var out = [];
  try {
    var ifs = os.networkInterfaces();
    Object.keys(ifs).forEach(function (name) {
      (ifs[name] || []).forEach(function (a) {
        if (a.family === "IPv4" && !a.internal) out.push(a.address);
      });
    });
  } catch (e) {}
  return out;
}
function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Range");
  res.setHeader("Access-Control-Expose-Headers", "Content-Length, Content-Range, X-Final-Url");
}
function sendJson(res, code, obj) {
  cors(res);
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(obj));
}
function readBody(req, limit, cb) {
  var chunks = [];
  var size = 0;
  var failed = false;
  req.on("data", function (c) {
    if (failed) return;
    size += c.length;
    if (size > limit) {
      failed = true;
      cb(new Error("Request too large"));
      return;
    }
    chunks.push(c);
  });
  req.on("end", function () {
    if (!failed) cb(null, Buffer.concat(chunks).toString("utf8"));
  });
  req.on("error", function (e) {
    if (!failed) {
      failed = true;
      cb(e);
    }
  });
}
function rewritePlaylist(up, res) {
  var chunks = [];
  var size = 0;
  up.on("data", function (c) {
    size += c.length;
    if (size < 8 * 1024 * 1024) chunks.push(c);
  });
  up.on("end", function () {
    var buf = Buffer.concat(chunks);
    if (buf.length >= 2 && buf[0] === 31 && buf[1] === 139) {
      try {
        buf = zlib.gunzipSync(buf);
      } catch (e) {}
    }
    var base = up.finalUrl;
    var text = buf.toString("utf8").split(/\r?\n/).map(function (line) {
      var t = line.trim();
      if (!t) return line;
      if (t.charAt(0) === "#") {
        return line.replace(/URI="([^"]+)"/g, function (m, u) {
          return 'URI="' + urlLib.resolve(base, u) + '"';
        });
      }
      return urlLib.resolve(base, t);
    }).join("\n");
    res.writeHead(200, {
      "Content-Type": "application/vnd.apple.mpegurl",
      "Cache-Control": "no-store",
      "X-Final-Url": base
    });
    res.end(text);
  });
  up.on("error", function () {
    try {
      res.end();
    } catch (e) {}
  });
}
function handleLocal(req, res) {
  var u = urlLib.parse(req.url, true);
  var path = u.pathname;
  if (req.method === "OPTIONS") {
    cors(res);
    res.writeHead(204);
    return res.end();
  }
  if (path === "/ping") {
    var ips = lanAddresses();
    return sendJson(res, 200, {
      ok: true,
      name: "luma-iptv",
      version: VERSION,
      lan: ips.map(function (ip) {
        return "http://" + ip + ":" + LAN_PORT + "/";
      }),
      lanOk: lanServerOk
    });
  }
  if (path === "/proxy") {
    var target = u.query.url;
    if (!target) return sendJson(res, 400, {
      error: "url is missing"
    });
    var upstream = fetchUpstream(target, {
      ua: u.query.ua,
      gzip: false,
      range: req.headers.range,
      timeout: 3e4
    }, function (err, up) {
      if (err) return sendJson(res, 502, {
        error: String(err.message || err)
      });
      cors(res);
      var ctype = String(up.headers["content-type"] || "").toLowerCase();
      if (up.statusCode < 300 && (ctype.indexOf("mpegurl") >= 0 || /\.m3u8(\?|$)/i.test(up.finalUrl))) {
        return rewritePlaylist(up, res);
      }
      var headers = {};
      ["content-type", "content-length", "content-range", "accept-ranges", "content-encoding", "last-modified"].forEach(function (h) {
        if (up.headers[h]) headers[h] = up.headers[h];
      });
      headers["X-Final-Url"] = up.finalUrl;
      headers["Cache-Control"] = "no-store";
      res.writeHead(up.statusCode, headers);
      up.pipe(res);
      up.on("error", function () {
        try {
          res.end();
        } catch (e) {}
      });
    });
    res.on("close", function () {
      upstream.abort();
    });
    return;
  }
  if (path === "/epg/status") return sendJson(res, 200, epgStatus());
  if (path === "/epg/load" && req.method === "POST") {
    return readBody(req, 20 * 1024 * 1024, function (err, text) {
      if (err) return sendJson(res, 400, {
        error: err.message
      });
      var body;
      try {
        body = JSON.parse(text);
      } catch (e) {
        return sendJson(res, 400, {
          error: "Invalid JSON"
        });
      }
      sendJson(res, 200, loadEpg(body));
    });
  }
  if (path === "/epg/get" && req.method === "POST") {
    return readBody(req, 5 * 1024 * 1024, function (err, text) {
      if (err) return sendJson(res, 400, {
        error: err.message
      });
      var body;
      try {
        body = JSON.parse(text);
      } catch (e) {
        return sendJson(res, 400, {
          error: "Invalid JSON"
        });
      }
      if (epg.state !== "ready" && epg.state !== "loading") return sendJson(res, 200, {
        state: epg.state,
        data: {}
      });
      sendJson(res, 200, {
        state: epg.state,
        data: epg.store.query(body.keys || [], body.from || 0, body.to || Infinity)
      });
    });
  }
  if (path === "/inbox") {
    var since = parseInt(u.query.since || "0", 10) || 0;
    return sendJson(res, 200, {
      items: inbox.filter(function (it) {
        return it.id > since;
      })
    });
  }
  sendJson(res, 404, {
    error: "Not found"
  });
}
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    }[c];
  });
}
var FORM_CSS = "body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#0f1216;color:#e8eaed;margin:0;padding:24px;max-width:560px}h1{font-size:22px;margin:0 0 4px}p{color:#9aa0a6;line-height:1.5}label{display:block;margin:16px 0 6px;font-size:14px;color:#bdc1c6}input{width:100%;box-sizing:border-box;padding:12px;border-radius:8px;border:1px solid #3c4043;background:#1b1f24;color:#e8eaed;font-size:16px}.tabs{display:flex;margin:20px 0 4px}.tabs label{flex:1;margin:0;text-align:center;padding:12px;border:1px solid #3c4043;cursor:pointer;color:#e8eaed}.tabs label:first-child{border-radius:8px 0 0 8px}.tabs label:last-child{border-radius:0 8px 8px 0}input[type=radio]{display:none}#t-m3u:checked~.tabs label[for=t-m3u],#t-x:checked~.tabs label[for=t-x]{background:#1e88e5;border-color:#1e88e5}.x{display:none}#t-x:checked~.x{display:block}#t-x:checked~.m{display:none}button{margin-top:24px;width:100%;padding:14px;border:0;border-radius:8px;background:#1e88e5;color:#fff;font-size:17px;font-weight:600}";
var FORM_TEXT = {
  en: {
    intro: "Add a playlist to the TV. The details are only sent to the TV on your home network.",
    m3u: "M3U link",
    name: "Name",
    namePh: "My playlist",
    url: "M3U URL",
    server: "Server",
    user: "Username",
    pass: "Password",
    epg: "EPG URL (optional)",
    send: "Send to the TV",
    bad: "Check the address \u2013 it must start with http:// or https://",
    sent: "Sent! Look at the TV."
  },
  sv: {
    intro: "L\xE4gg till en spellista p\xE5 TV:n. Uppgifterna skickas bara till TV:n i ditt hemn\xE4tverk.",
    m3u: "M3U-l\xE4nk",
    name: "Namn",
    namePh: "Min spellista",
    url: "M3U-adress",
    server: "Server",
    user: "Anv\xE4ndarnamn",
    pass: "L\xF6senord",
    epg: "EPG-adress (valfritt)",
    send: "Skicka till TV:n",
    bad: "Kontrollera adressen \u2013 den m\xE5ste b\xF6rja med http:// eller https://",
    sent: "Skickat! Titta p\xE5 TV:n."
  },
  ar: {
    intro: "\u0623\u0636\u0641 \u0642\u0627\u0626\u0645\u0629 \u062A\u0634\u063A\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632. \u062A\u064F\u0631\u0633\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0625\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0641\u0642\u0637 \u0639\u0628\u0631 \u0634\u0628\u0643\u062A\u0643 \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629.",
    m3u: "\u0631\u0627\u0628\u0637 M3U",
    name: "\u0627\u0644\u0627\u0633\u0645",
    namePh: "\u0642\u0627\u0626\u0645\u062A\u064A",
    url: "\u0631\u0627\u0628\u0637 M3U",
    server: "\u0627\u0644\u062E\u0627\u062F\u0645",
    user: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645",
    pass: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",
    epg: "\u0631\u0627\u0628\u0637 EPG (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",
    send: "\u0625\u0631\u0633\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632",
    bad: "\u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u0644\u0639\u0646\u0648\u0627\u0646\u060C \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0628\u0640 http:// \u0623\u0648 https://",
    sent: "\u062A\u0645 \u0627\u0644\u0625\u0631\u0633\u0627\u0644! \u0627\u0646\u0638\u0631 \u0625\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632."
  }
};
function formLang(req) {
  var al = String(req.headers["accept-language"] || "").toLowerCase();
  var parts = al.split(",");
  for (var i = 0; i < parts.length; i++) {
    var code = parts[i].trim().slice(0, 2);
    if (FORM_TEXT[code]) return code;
  }
  return "en";
}
function formPage(lang, msgKey) {
  var T = FORM_TEXT[lang] || FORM_TEXT.en;
  var rtl = lang === "ar";
  return '<!doctype html><html lang="' + lang + '"' + (rtl ? ' dir="rtl"' : "") + '><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma IPTV</title><style>' + FORM_CSS + "</style></head><body><h1>Luma IPTV</h1><p>" + esc(T.intro) + "</p>" + (msgKey ? '<p style="color:' + (msgKey === "sent" ? "#81c995" : "#f28b82") + '">' + esc(T[msgKey]) + "</p>" : "") + '<form method="post" action="/submit"><input type="radio" name="type" value="m3u" id="t-m3u" checked><input type="radio" name="type" value="xtream" id="t-x"><div class="tabs"><label for="t-m3u">' + esc(T.m3u) + '</label><label for="t-x">Xtream Codes</label></div><label>' + esc(T.name) + '</label><input name="name" placeholder="' + esc(T.namePh) + '"><div class="m"><label>' + esc(T.url) + '</label><input name="url" type="url" dir="ltr" placeholder="http://\u2026/playlist.m3u"></div><div class="x"><label>' + esc(T.server) + '</label><input name="server" type="url" dir="ltr" placeholder="http://server:8080"><label>' + esc(T.user) + '</label><input name="user" dir="ltr" autocapitalize="off" autocomplete="off"><label>' + esc(T.pass) + '</label><input name="pass" dir="ltr" autocapitalize="off" autocomplete="off"></div><label>' + esc(T.epg) + '</label><input name="epg" type="url" dir="ltr" placeholder="http://\u2026/epg.xml.gz"><button type="submit">' + esc(T.send) + "</button></form></body></html>";
}
function handleLan(req, res) {
  var u = urlLib.parse(req.url, true);
  if (u.pathname === "/submit" && req.method === "POST") {
    return readBody(req, 64 * 1024, function (err, text) {
      if (err) {
        res.writeHead(400);
        return res.end();
      }
      var f = qs.parse(text);
      var item = {
        id: Date.now() + inbox.length,
        type: f.type === "xtream" ? "xtream" : "m3u",
        name: String(f.name || "").slice(0, 100),
        url: String(f.url || "").trim(),
        server: String(f.server || "").trim(),
        user: String(f.user || "").trim(),
        pass: String(f.pass || "").trim(),
        epg: String(f.epg || "").trim()
      };
      if (item.type === "xtream" && item.server && !/^https?:\/\//i.test(item.server)) item.server = "http://" + item.server;
      var valid = item.type === "m3u" ? /^https?:\/\//i.test(item.url) : !!item.server && !!item.user;
      var lang = formLang(req);
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
      });
      if (!valid) return res.end(formPage(lang, "bad"));
      inbox.push(item);
      if (inbox.length > 20) inbox.shift();
      res.end(formPage(lang, "sent"));
    });
  }
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });
  res.end(formPage(formLang(req), ""));
}
var lanServerOk = false;
function start() {
  var local = http.createServer(handleLocal);
  local.on("error", function (e) {
    log("Local server could not start:", e.code || e);
  });
  local.listen(LOCAL_PORT, "127.0.0.1", function () {
    log("Proxy listening on", LOCAL_PORT);
  });
  var lan = http.createServer(handleLan);
  lan.on("error", function (e) {
    lanServerOk = false;
    log("LAN server could not start:", e.code || e);
  });
  lan.listen(LAN_PORT, "0.0.0.0", function () {
    lanServerOk = true;
    log("Phone page on port", LAN_PORT);
  });
}
start();
module.exports = {
  version: VERSION,
  handleLocal,
  handleLan
};