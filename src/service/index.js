// Luma IPTV – bakgrundstjänst som körs av TizenBrew (Node.js på TV:n).
// 1) Lokal proxy på 127.0.0.1 som lägger till CORS-huvuden (IPTV-servrar saknar ofta det).
// 2) Läser och filtrerar XMLTV-EPG i tjänsten i stället för i webbläsaren (sparar minne).
// 3) En liten webbsida på det lokala nätverket där man kan klistra in spellistor från mobilen.
//
// Skrivs för att fungera på gamla Node-versioner (Tizen 3 har Node 4.4.3).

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
  try { console.log.apply(console, ['[LumaIPTV]'].concat([].slice.call(arguments))); } catch (e) { /* ignorera */ }
}

// ---------------------------------------------------------------- HTTP-klient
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
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return finish(new Error('Ogiltig URL: ' + u));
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
        // Gamla TV-apparater har ofta inaktuella rotcertifikat. Försök igen utan verifiering.
        log('TLS-fel (' + err.code + '), försöker igen utan certifikatkontroll:', parsed.hostname);
        insecure = true;
        go(u);
        return;
      }
      finish(err);
    });
    req.setTimeout(options.timeout || 30000, function () {
      req.abort();
      finish(new Error('Tidsgräns nåddes'));
    });
    req.end();
  }

  go(target);
  return {
    abort: function () {
      done = true;
      if (currentReq) try { currentReq.abort(); } catch (e) { /* ignorera */ }
    }
  };
}

// Hämtar en URL och skickar texten bitvis (packar upp gzip automatiskt).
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
          return end(new Error('XZ-komprimerad EPG stöds inte, använd .xml eller .xml.gz'));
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
    epg.error = 'Ingen EPG-källa';
    return epgStatus();
  }
  const errors = [];
  let i = 0;
  function next() {
    if (loadId !== epg.loadId) return; // en nyare laddning har startat
    if (i >= urls.length) {
      store.finish();
      epg.store = store;
      epg.updated = Date.now();
      epg.state = store.programmeCount > 0 ? 'ready' : 'error';
      epg.error = store.programmeCount > 0 ? '' : (errors.join('; ') || 'Inga program hittades för kanalerna');
      log('EPG klar:', store.programmeCount, 'program');
      return;
    }
    const url = urls[i++];
    const parser = store.createParser(keys, from, to);
    log('Hämtar EPG:', url);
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

// ---------------------------------------------------------------- Inkorg (från mobilen)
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
  } catch (e) { /* ignorera */ }
  return out;
}

// ---------------------------------------------------------------- Hjälpfunktioner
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
    if (size > limit) { failed = true; cb(new Error('För stor förfrågan')); return; }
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
      try { buf = zlib.gunzipSync(buf); } catch (e) { /* ignorera */ }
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
  up.on('error', function () { try { res.end(); } catch (e) { /* ignorera */ } });
}

// ---------------------------------------------------------------- Lokal server (endast TV:n)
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
    if (!target) return sendJson(res, 400, { error: 'url saknas' });
    const upstream = fetchUpstream(target, { ua: u.query.ua, gzip: false, range: req.headers.range, timeout: 30000 }, function (err, up) {
      if (err) return sendJson(res, 502, { error: String(err.message || err) });
      cors(res);
      const ctype = String(up.headers['content-type'] || '').toLowerCase();
      if (up.statusCode < 300 && (ctype.indexOf('mpegurl') >= 0 || /\.m3u8(\?|$)/i.test(up.finalUrl))) {
        // HLS-spellista: gör relativa adresser absoluta, annars tolkas de mot proxyns adress.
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
      up.on('error', function () { try { res.end(); } catch (e) { /* ignorera */ } });
    });
    // Avbryt uppströms när spelaren byter kanal (anslutningen stängs).
    // OBS: req 'close' används inte – i nyare Node avfyras den direkt efter en GET.
    res.on('close', function () { upstream.abort(); });
    return;
  }

  if (path === '/epg/status') return sendJson(res, 200, epgStatus());

  if (path === '/epg/load' && req.method === 'POST') {
    return readBody(req, 20 * 1024 * 1024, function (err, text) {
      if (err) return sendJson(res, 400, { error: err.message });
      let body;
      try { body = JSON.parse(text); } catch (e) { return sendJson(res, 400, { error: 'Ogiltig JSON' }); }
      sendJson(res, 200, loadEpg(body));
    });
  }

  if (path === '/epg/get' && req.method === 'POST') {
    return readBody(req, 5 * 1024 * 1024, function (err, text) {
      if (err) return sendJson(res, 400, { error: err.message });
      let body;
      try { body = JSON.parse(text); } catch (e) { return sendJson(res, 400, { error: 'Ogiltig JSON' }); }
      if (epg.state !== 'ready' && epg.state !== 'loading') return sendJson(res, 200, { state: epg.state, data: {} });
      sendJson(res, 200, { state: epg.state, data: epg.store.query(body.keys || [], body.from || 0, body.to || Infinity) });
    });
  }

  if (path === '/inbox') {
    const since = parseInt(u.query.since || '0', 10) || 0;
    return sendJson(res, 200, { items: inbox.filter(function (it) { return it.id > since; }) });
  }

  sendJson(res, 404, { error: 'Finns inte' });
}

// ---------------------------------------------------------------- LAN-sida (mobilen)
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

function formPage(msg) {
  return '<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Luma IPTV</title><style>' + FORM_CSS + '</style></head><body>' +
    '<h1>Luma IPTV</h1><p>Lägg till en spellista på TV:n. Uppgifterna skickas bara till TV:n i ditt hemnätverk.</p>' +
    (msg ? '<p style="color:#81c995">' + esc(msg) + '</p>' : '') +
    '<form method="post" action="/submit">' +
    '<input type="radio" name="type" value="m3u" id="t-m3u" checked><input type="radio" name="type" value="xtream" id="t-x">' +
    '<div class="tabs"><label for="t-m3u">M3U-länk</label><label for="t-x">Xtream Codes</label></div>' +
    '<label>Namn</label><input name="name" placeholder="Min spellista">' +
    '<div class="m"><label>M3U-adress</label><input name="url" type="url" placeholder="http://…/playlist.m3u"></div>' +
    '<div class="x"><label>Server</label><input name="server" type="url" placeholder="http://server:8080">' +
    '<label>Användarnamn</label><input name="user" autocapitalize="off" autocomplete="off">' +
    '<label>Lösenord</label><input name="pass" autocapitalize="off" autocomplete="off"></div>' +
    '<label>EPG-adress (valfritt)</label><input name="epg" type="url" placeholder="http://…/epg.xml.gz">' +
    '<button type="submit">Skicka till TV:n</button></form></body></html>';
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
      const valid = item.type === 'm3u' ? /^https?:\/\//i.test(item.url) : (/^https?:\/\//i.test(item.server) && item.user);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      if (!valid) return res.end(formPage('Kontrollera adressen – den måste börja med http:// eller https://'));
      inbox.push(item);
      if (inbox.length > 20) inbox.shift();
      res.end(formPage('Skickat! Titta på TV:n.'));
    });
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(formPage(''));
}

// ---------------------------------------------------------------- Start
let lanServerOk = false;

function start() {
  const local = http.createServer(handleLocal);
  local.on('error', function (e) { log('Lokal server kunde inte starta:', e.code || e); });
  local.listen(LOCAL_PORT, '127.0.0.1', function () { log('Proxy lyssnar på', LOCAL_PORT); });

  const lan = http.createServer(handleLan);
  lan.on('error', function (e) { lanServerOk = false; log('LAN-server kunde inte starta:', e.code || e); });
  lan.listen(LAN_PORT, '0.0.0.0', function () { lanServerOk = true; log('LAN-sida på port', LAN_PORT); });
}

start();

module.exports = { version: VERSION, handleLocal: handleLocal, handleLan: handleLan };
