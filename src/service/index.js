// Luma IPTV – background service run by TizenBrew (Node.js on the TV).
// 1) Local proxy on 127.0.0.1 that adds CORS headers (IPTV servers often lack them).
// 2) Reads and filters XMLTV EPG in the service instead of the browser (saves memory).
// 3) A small web page on the local network where playlists can be pasted from a phone.
//
// Written to work on old Node versions (Tizen 3 has Node 4.4.3).

import { EpgStore } from '../shared/epgstore';

const http = require('http');
const https = require('https');
const urlLib = require('url');
const zlib = require('zlib');
const os = require('os');
const qs = require('querystring');
const StringDecoder = require('string_decoder').StringDecoder;

const VERSION = '__VERSION__';
const LOCAL_PORT = 18765;
const LAN_PORT = 18766;
const DEFAULT_UA = 'VLC/3.0.20 LibVLC/3.0.20';
const TLS_RETRY_CODES = ['UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'CERT_HAS_EXPIRED', 'SELF_SIGNED_CERT_IN_CHAIN',
  'UNABLE_TO_GET_ISSUER_CERT_LOCALLY', 'DEPTH_ZERO_SELF_SIGNED_CERT', 'UNABLE_TO_GET_ISSUER_CERT', 'CERT_UNTRUSTED',
  'ERR_TLS_CERT_ALTNAME_INVALID'];

function log() {
  try { console.log.apply(console, ['[LumaIPTV]'].concat([].slice.call(arguments))); } catch (e) { /* ignore */ }
}

// ---------------------------------------------------------------- HTTP client
function fetchUpstream(target, options, cb) {
  let done = false;
  let redirects = 0;
  let insecure = false;
  let currentReq = null;

  function finish(err, res) {
    if (done) return;
    done = true;
    cb(err, res);
  }

  function go(u) {
    let parsed;
    try { parsed = urlLib.parse(u); } catch (e) { return finish(e); }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return finish(new Error('Invalid URL: ' + u));
    const mod = parsed.protocol === 'https:' ? https : http;
    const headers = {
      'User-Agent': options.ua || DEFAULT_UA,
      'Accept': '*/*',
      'Connection': 'close'
    };
    if (options.gzip) headers['Accept-Encoding'] = 'gzip';
    if (options.range) headers['Range'] = options.range;
    const reqOpts = {
      protocol: parsed.protocol,
      hostname: parsed.hostname,
      port: parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
      path: parsed.path,
      method: 'GET',
      headers: headers
    };
    if (parsed.auth) reqOpts.auth = parsed.auth;
    if (parsed.protocol === 'https:') {
      reqOpts.servername = parsed.hostname;
      if (insecure) reqOpts.rejectUnauthorized = false;
    }
    const req = mod.request(reqOpts, function (res) {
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
    req.on('error', function (err) {
      if (!insecure && parsed.protocol === 'https:' && err && TLS_RETRY_CODES.indexOf(err.code) >= 0) {
        // Old TVs often have outdated root certificates. Retry without verification.
        log('TLS error (' + err.code + '), retrying without certificate check:', parsed.hostname);
        insecure = true;
        go(u);
        return;
      }
      finish(err);
    });
    req.setTimeout(options.timeout || 30000, function () {
      req.abort();
      finish(new Error('Timed out'));
    });
    req.end();
  }

  go(target);
  return {
    abort: function () {
      done = true;
      if (currentReq) try { currentReq.abort(); } catch (e) { /* ignore */ }
    }
  };
}

// Fetches a URL and passes the text on in chunks (gunzips automatically).
function streamText(target, ua, onChunk, onEnd) {
  fetchUpstream(target, { ua: ua, gzip: true, timeout: 120000 }, function (err, res) {
    if (err) return onEnd(err);
    if (res.statusCode >= 400) {
      res.resume();
      return onEnd(new Error('HTTP ' + res.statusCode));
    }
    const decoder = new StringDecoder('utf8');
    let gunzip = null;
    let first = true;
    let bytes = 0;
    let ended = false;
    function end(e) {
      if (ended) return;
      ended = true;
      if (!e) {
        const rest = decoder.end();
        if (rest) onChunk(rest, bytes);
      }
      onEnd(e || null);
    }
    res.on('data', function (chunk) {
      bytes += chunk.length;
      if (first) {
        first = false;
        if (chunk.length >= 2 && chunk[0] === 0x1f && chunk[1] === 0x8b) {
          gunzip = zlib.createGunzip();
          gunzip.on('data', function (d) { onChunk(decoder.write(d), bytes); });
          gunzip.on('end', function () { end(null); });
          gunzip.on('error', function (e) { end(e); });
        } else if (chunk.length >= 6 && chunk[0] === 0xfd && chunk[1] === 0x37) {
          res.destroy();
          return end(new Error('XZ-compressed EPG is not supported, use .xml or .xml.gz'));
        }
      }
      if (gunzip) gunzip.write(chunk);
      else onChunk(decoder.write(chunk), bytes);
    });
    res.on('end', function () {
      if (gunzip) gunzip.end();
      else end(null);
    });
    res.on('error', function (e) { end(e); });
  });
}

// ---------------------------------------------------------------- EPG
const epg = {
  store: new EpgStore(),
  state: 'idle',
  key: '',
  error: '',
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
  const urls = (body.urls || []).filter(function (u) { return !!u; });
  const key = String(body.key || urls.join('|'));
  const maxAge = (body.maxAgeHours || 12) * 3600000;
  if (!body.force && epg.key === key && (epg.state === 'loading' || (epg.state === 'ready' && Date.now() - epg.updated < maxAge))) {
    return epgStatus();
  }
  const loadId = ++epg.loadId;
  const store = new EpgStore();
  const from = Date.now() - (body.pastHours || 6) * 3600000;
  const to = Date.now() + (body.futureHours || 48) * 3600000;
  const keys = body.keys || [];
  epg.key = key;
  epg.state = 'loading';
  epg.error = '';
  epg.bytes = 0;
  if (!urls.length) {
    epg.state = 'error';
    epg.error = 'No EPG source';
    return epgStatus();
  }
  const errors = [];
  let i = 0;
  function next() {
    if (loadId !== epg.loadId) return; // a newer load has started
    if (i >= urls.length) {
      store.finish();
      epg.store = store;
      epg.updated = Date.now();
      epg.state = store.programmeCount > 0 ? 'ready' : 'error';
      epg.error = store.programmeCount > 0 ? '' : (errors.join('; ') || 'No programmes found for the channels');
      log('EPG ready:', store.programmeCount, 'programmes');
      return;
    }
    const url = urls[i++];
    const parser = store.createParser(keys, from, to);
    log('Loading EPG:', url);
    streamText(url, body.ua, function (text, bytes) {
      if (loadId !== epg.loadId) return;
      epg.bytes = bytes;
      parser.write(text);
    }, function (err) {
      if (err) errors.push(String(err.message || err));
      else parser.end();
      next();
    });
  }
  next();
  return epgStatus();
}

// ---------------------------------------------------------------- Inbox (from the phone)
const inbox = [];

function lanAddresses() {
  const out = [];
  try {
    const ifs = os.networkInterfaces();
    Object.keys(ifs).forEach(function (name) {
      (ifs[name] || []).forEach(function (a) {
        if (a.family === 'IPv4' && !a.internal) out.push(a.address);
      });
    });
  } catch (e) { /* ignore */ }
  return out;
}

// ---------------------------------------------------------------- Helpers
function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Range');
  res.setHeader('Access-Control-Expose-Headers', 'Content-Length, Content-Range, X-Final-Url');
}

function sendJson(res, code, obj) {
  cors(res);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

function readBody(req, limit, cb) {
  const chunks = [];
  let size = 0;
  let failed = false;
  req.on('data', function (c) {
    if (failed) return;
    size += c.length;
    if (size > limit) { failed = true; cb(new Error('Request too large')); return; }
    chunks.push(c);
  });
  req.on('end', function () { if (!failed) cb(null, Buffer.concat(chunks).toString('utf8')); });
  req.on('error', function (e) { if (!failed) { failed = true; cb(e); } });
}

function rewritePlaylist(up, res) {
  const chunks = [];
  let size = 0;
  up.on('data', function (c) {
    size += c.length;
    if (size < 8 * 1024 * 1024) chunks.push(c);
  });
  up.on('end', function () {
    let buf = Buffer.concat(chunks);
    if (buf.length >= 2 && buf[0] === 0x1f && buf[1] === 0x8b) {
      try { buf = zlib.gunzipSync(buf); } catch (e) { /* ignore */ }
    }
    const base = up.finalUrl;
    const text = buf.toString('utf8').split(/\r?\n/).map(function (line) {
      const t = line.trim();
      if (!t) return line;
      if (t.charAt(0) === '#') {
        return line.replace(/URI="([^"]+)"/g, function (m, u) { return 'URI="' + urlLib.resolve(base, u) + '"'; });
      }
      return urlLib.resolve(base, t);
    }).join('\n');
    res.writeHead(200, { 'Content-Type': 'application/vnd.apple.mpegurl', 'Cache-Control': 'no-store', 'X-Final-Url': base });
    res.end(text);
  });
  up.on('error', function () { try { res.end(); } catch (e) { /* ignore */ } });
}

// ---------------------------------------------------------------- Local server (TV only)
function handleLocal(req, res) {
  const u = urlLib.parse(req.url, true);
  const path = u.pathname;

  if (req.method === 'OPTIONS') {
    cors(res);
    res.writeHead(204);
    return res.end();
  }

  if (path === '/ping') {
    const ips = lanAddresses();
    return sendJson(res, 200, {
      ok: true,
      name: 'luma-iptv',
      version: VERSION,
      lan: ips.map(function (ip) { return 'http://' + ip + ':' + LAN_PORT + '/'; }),
      lanOk: lanServerOk
    });
  }

  if (path === '/proxy') {
    const target = u.query.url;
    if (!target) return sendJson(res, 400, { error: 'url is missing' });
    const upstream = fetchUpstream(target, { ua: u.query.ua, gzip: false, range: req.headers.range, timeout: 30000 }, function (err, up) {
      if (err) return sendJson(res, 502, { error: String(err.message || err) });
      cors(res);
      const ctype = String(up.headers['content-type'] || '').toLowerCase();
      if (up.statusCode < 300 && (ctype.indexOf('mpegurl') >= 0 || /\.m3u8(\?|$)/i.test(up.finalUrl))) {
        // HLS playlist: make relative URLs absolute, otherwise they resolve against the proxy's address.
        return rewritePlaylist(up, res);
      }
      const headers = {};
      ['content-type', 'content-length', 'content-range', 'accept-ranges', 'content-encoding', 'last-modified'].forEach(function (h) {
        if (up.headers[h]) headers[h] = up.headers[h];
      });
      headers['X-Final-Url'] = up.finalUrl;
      headers['Cache-Control'] = 'no-store';
      res.writeHead(up.statusCode, headers);
      up.pipe(res);
      up.on('error', function () { try { res.end(); } catch (e) { /* ignore */ } });
    });
    // Abort upstream when the player switches channel (the connection closes).
    // Note: req 'close' is not used – in newer Node it fires right after a GET.
    res.on('close', function () { upstream.abort(); });
    return;
  }

  if (path === '/epg/status') return sendJson(res, 200, epgStatus());

  if (path === '/epg/load' && req.method === 'POST') {
    return readBody(req, 20 * 1024 * 1024, function (err, text) {
      if (err) return sendJson(res, 400, { error: err.message });
      let body;
      try { body = JSON.parse(text); } catch (e) { return sendJson(res, 400, { error: 'Invalid JSON' }); }
      sendJson(res, 200, loadEpg(body));
    });
  }

  if (path === '/epg/get' && req.method === 'POST') {
    return readBody(req, 5 * 1024 * 1024, function (err, text) {
      if (err) return sendJson(res, 400, { error: err.message });
      let body;
      try { body = JSON.parse(text); } catch (e) { return sendJson(res, 400, { error: 'Invalid JSON' }); }
      if (epg.state !== 'ready' && epg.state !== 'loading') return sendJson(res, 200, { state: epg.state, data: {} });
      sendJson(res, 200, { state: epg.state, data: epg.store.query(body.keys || [], body.from || 0, body.to || Infinity) });
    });
  }

  if (path === '/inbox') {
    const since = parseInt(u.query.since || '0', 10) || 0;
    return sendJson(res, 200, { items: inbox.filter(function (it) { return it.id > since; }) });
  }

  sendJson(res, 404, { error: 'Not found' });
}

// ---------------------------------------------------------------- LAN page (phone)
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
}

const FORM_CSS = 'body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#0f1216;color:#e8eaed;margin:0;padding:24px;max-width:560px}' +
  'h1{font-size:22px;margin:0 0 4px}p{color:#9aa0a6;line-height:1.5}label{display:block;margin:16px 0 6px;font-size:14px;color:#bdc1c6}' +
  'input{width:100%;box-sizing:border-box;padding:12px;border-radius:8px;border:1px solid #3c4043;background:#1b1f24;color:#e8eaed;font-size:16px}' +
  '.tabs{display:flex;margin:20px 0 4px}.tabs label{flex:1;margin:0;text-align:center;padding:12px;border:1px solid #3c4043;cursor:pointer;color:#e8eaed}' +
  '.tabs label:first-child{border-radius:8px 0 0 8px}.tabs label:last-child{border-radius:0 8px 8px 0}' +
  'input[type=radio]{display:none}#t-m3u:checked~.tabs label[for=t-m3u],#t-x:checked~.tabs label[for=t-x]{background:#1e88e5;border-color:#1e88e5}' +
  '.x{display:none}#t-x:checked~.x{display:block}#t-x:checked~.m{display:none}' +
  'button{margin-top:24px;width:100%;padding:14px;border:0;border-radius:8px;background:#1e88e5;color:#fff;font-size:17px;font-weight:600}';

// Texts for the phone page, chosen from the phone's language (Accept-Language)
const FORM_TEXT = {
  en: { intro: 'Add a playlist to the TV. The details are only sent to the TV on your home network.', m3u: 'M3U link', name: 'Name', namePh: 'My playlist',
    url: 'M3U URL', server: 'Server', user: 'Username', pass: 'Password', epg: 'EPG URL (optional)', send: 'Send to the TV',
    bad: 'Check the address – it must start with http:// or https://', sent: 'Sent! Look at the TV.' },
  sv: { intro: 'Lägg till en spellista på TV:n. Uppgifterna skickas bara till TV:n i ditt hemnätverk.', m3u: 'M3U-länk', name: 'Namn', namePh: 'Min spellista',
    url: 'M3U-adress', server: 'Server', user: 'Användarnamn', pass: 'Lösenord', epg: 'EPG-adress (valfritt)', send: 'Skicka till TV:n',
    bad: 'Kontrollera adressen – den måste börja med http:// eller https://', sent: 'Skickat! Titta på TV:n.' },
  ar: { intro: 'أضف قائمة تشغيل إلى التلفاز. تُرسل البيانات إلى التلفاز فقط عبر شبكتك المنزلية.', m3u: 'رابط M3U', name: 'الاسم', namePh: 'قائمتي',
    url: 'رابط M3U', server: 'الخادم', user: 'اسم المستخدم', pass: 'كلمة المرور', epg: 'رابط EPG (اختياري)', send: 'إرسال إلى التلفاز',
    bad: 'تحقّق من العنوان، يجب أن يبدأ بـ http:// أو https://', sent: 'تم الإرسال! انظر إلى التلفاز.' }
};

function formLang(req) {
  const al = String(req.headers['accept-language'] || '').toLowerCase();
  const parts = al.split(',');
  for (let i = 0; i < parts.length; i++) {
    const code = parts[i].trim().slice(0, 2);
    if (FORM_TEXT[code]) return code;
  }
  return 'en';
}

function formPage(lang, msgKey) {
  const T = FORM_TEXT[lang] || FORM_TEXT.en;
  const rtl = lang === 'ar';
  return '<!doctype html><html lang="' + lang + '"' + (rtl ? ' dir="rtl"' : '') + '><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Luma IPTV</title><style>' + FORM_CSS + '</style></head><body>' +
    '<h1>Luma IPTV</h1><p>' + esc(T.intro) + '</p>' +
    (msgKey ? '<p style="color:' + (msgKey === 'sent' ? '#81c995' : '#f28b82') + '">' + esc(T[msgKey]) + '</p>' : '') +
    '<form method="post" action="/submit">' +
    '<input type="radio" name="type" value="m3u" id="t-m3u" checked><input type="radio" name="type" value="xtream" id="t-x">' +
    '<div class="tabs"><label for="t-m3u">' + esc(T.m3u) + '</label><label for="t-x">Xtream Codes</label></div>' +
    '<label>' + esc(T.name) + '</label><input name="name" placeholder="' + esc(T.namePh) + '">' +
    '<div class="m"><label>' + esc(T.url) + '</label><input name="url" type="url" dir="ltr" placeholder="http://…/playlist.m3u"></div>' +
    '<div class="x"><label>' + esc(T.server) + '</label><input name="server" type="url" dir="ltr" placeholder="http://server:8080">' +
    '<label>' + esc(T.user) + '</label><input name="user" dir="ltr" autocapitalize="off" autocomplete="off">' +
    '<label>' + esc(T.pass) + '</label><input name="pass" dir="ltr" autocapitalize="off" autocomplete="off"></div>' +
    '<label>' + esc(T.epg) + '</label><input name="epg" type="url" dir="ltr" placeholder="http://…/epg.xml.gz">' +
    '<button type="submit">' + esc(T.send) + '</button></form></body></html>';
}

function handleLan(req, res) {
  const u = urlLib.parse(req.url, true);
  if (u.pathname === '/submit' && req.method === 'POST') {
    return readBody(req, 64 * 1024, function (err, text) {
      if (err) { res.writeHead(400); return res.end(); }
      const f = qs.parse(text);
      const item = {
        id: Date.now() + inbox.length,
        type: f.type === 'xtream' ? 'xtream' : 'm3u',
        name: String(f.name || '').slice(0, 100),
        url: String(f.url || '').trim(),
        server: String(f.server || '').trim(),
        user: String(f.user || '').trim(),
        pass: String(f.pass || '').trim(),
        epg: String(f.epg || '').trim()
      };
      // The TV app adds http:// to an Xtream server without it, so accept that here too
      if (item.type === 'xtream' && item.server && !/^https?:\/\//i.test(item.server)) item.server = 'http://' + item.server;
      const valid = item.type === 'm3u' ? /^https?:\/\//i.test(item.url) : (!!item.server && !!item.user);
      const lang = formLang(req);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      if (!valid) return res.end(formPage(lang, 'bad'));
      inbox.push(item);
      if (inbox.length > 20) inbox.shift();
      res.end(formPage(lang, 'sent'));
    });
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(formPage(formLang(req), ''));
}

// ---------------------------------------------------------------- Start
let lanServerOk = false;

function start() {
  const local = http.createServer(handleLocal);
  local.on('error', function (e) { log('Local server could not start:', e.code || e); });
  local.listen(LOCAL_PORT, '127.0.0.1', function () { log('Proxy listening on', LOCAL_PORT); });

  const lan = http.createServer(handleLan);
  lan.on('error', function (e) { lanServerOk = false; log('LAN server could not start:', e.code || e); });
  lan.listen(LAN_PORT, '0.0.0.0', function () { lanServerOk = true; log('Phone page on port', LAN_PORT); });
}

start();

module.exports = { version: VERSION, handleLocal: handleLocal, handleLan: handleLan };
