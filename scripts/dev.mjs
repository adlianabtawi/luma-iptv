// Local test environment: serves the app like TizenBrew does (127.0.0.1:8081), starts the service,
// and a test server (127.0.0.1:9000) with a playlist, EPG, Xtream API and test streams – without CORS.
import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const fixtures = process.env.FIXTURES || path.resolve(root, '../fixtures');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.m3u8': 'application/vnd.apple.mpegurl', '.ts': 'video/mp2t', '.svg': 'image/svg+xml', '.png': 'image/png' };

function serveFile(res, file) {
  fs.readFile(file, function (err, data) {
    if (err) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}

// --- the app, served the way TizenBrew serves it
http.createServer(function (req, res) {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/dist/index.html';
  serveFile(res, path.join(root, p));
}).listen(8081, '127.0.0.1');

// --- the service (the same file TizenBrew runs)
require(path.join(root, 'dist/service.js'));

// --- test data
const GROUPS = ['Sverige', 'Sport', 'Nyheter', 'Film', 'Barn', 'Musik'];
const STREAMS = ['hls/ch1/index.m3u8', 'hls/ch2/index.m3u8', 'hls/ch3/index.m3u8', 'ch4.ts'];
const N = 60;
const TITLES = ['Morgonnytt', 'Rapport', 'Sportspegeln', 'Dokumentär: Havet', 'Filmklubben', 'Musikquiz', 'Väder', 'Kvällsöppet', 'Barnmorgon', 'Matlagning med Anna', 'Fotboll: Allsvenskan', 'Hockey: SHL', 'Aktuellt', 'Långfilm: Fjällen', 'Konsert'];

function chName(i) { return GROUPS[i % GROUPS.length] + ' ' + (Math.floor(i / GROUPS.length) + 1) + (i % 7 === 0 ? ' HD' : ''); }

function playlist(base) {
  let s = '#EXTM3U url-tvg="' + base + '/epg.xml.gz"\n';
  for (let i = 0; i < N; i++) {
    const g = GROUPS[i % GROUPS.length];
    const id = 'kanal' + i + '.se';
    s += '#EXTINF:-1 tvg-id="' + (i % 9 === 8 ? '' : id) + '" tvg-name="' + chName(i) + '" tvg-logo="' + base + '/logo/' + i + '.svg" group-title="' + g + '",' + chName(i) + '\n';
    s += base + '/' + STREAMS[i % STREAMS.length] + '\n';
  }
  return s;
}

function xmltvTime(ms) {
  const d = new Date(ms);
  const p = function (n) { return (n < 10 ? '0' : '') + n; };
  return d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + p(d.getUTCHours()) + p(d.getUTCMinutes()) + '00 +0000';
}

function epgXml() {
  let s = '<?xml version="1.0" encoding="UTF-8"?>\n<tv generator-info-name="test">\n';
  for (let i = 0; i < N; i++) s += '  <channel id="kanal' + i + '.se"><display-name>' + chName(i) + '</display-name></channel>\n';
  const start = Math.floor(Date.now() / 1800000) * 1800000 - 6 * 3600000;
  for (let i = 0; i < N; i++) {
    let t = start + (i % 4) * 600000;
    let k = i;
    while (t < start + 60 * 3600000) {
      const len = [30, 45, 60, 90, 25, 120][k % 6] * 60000;
      s += '  <programme start="' + xmltvTime(t) + '" stop="' + xmltvTime(t + len) + '" channel="kanal' + i + '.se"><title lang="sv">' + TITLES[k % TITLES.length] + '</title>' +
        '<desc lang="sv">Beskrivning av ' + TITLES[k % TITLES.length] + ' &amp; mer. Ett testprogram som visar hur långa texter ser ut i programguiden på TV:n.</desc></programme>\n';
      t += len;
      k++;
    }
  }
  return s + '</tv>\n';
}

function logo(i) {
  const hue = (i * 47) % 360;
  return '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100"><rect width="160" height="100" rx="14" fill="hsl(' + hue + ',60%,45%)"/>' +
    '<text x="80" y="64" font-size="44" font-family="Arial" font-weight="bold" fill="#fff" text-anchor="middle">' + (i + 1) + '</text></svg>';
}

http.createServer(function (req, res) {
  const u = new URL(req.url, 'http://127.0.0.1:9000');
  const base = 'http://127.0.0.1:9000';
  const p = u.pathname;
  if (p === '/playlist.m3u') { res.writeHead(200, { 'Content-Type': 'audio/x-mpegurl' }); return res.end(playlist(base)); }
  if (p === '/epg.xml.gz') { res.writeHead(200, { 'Content-Type': 'application/gzip' }); return res.end(zlib.gzipSync(epgXml())); }
  if (p === '/epg.xml') { res.writeHead(200, { 'Content-Type': 'text/xml' }); return res.end(epgXml()); }
  if (p.indexOf('/logo/') === 0) { res.writeHead(200, { 'Content-Type': 'image/svg+xml' }); return res.end(logo(parseInt(p.slice(6), 10))); }
  if (p === '/redirect.m3u') { res.writeHead(302, { Location: '/playlist.m3u' }); return res.end(); }
  // Xtream Codes mock
  if (p === '/player_api.php') {
    if (u.searchParams.get('username') !== 'test' || u.searchParams.get('password') !== 'test') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ user_info: { auth: 0 } }));
    }
    const action = u.searchParams.get('action');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    if (!action) return res.end(JSON.stringify({ user_info: { auth: 1, status: 'Active', exp_date: String(Math.floor(Date.now() / 1000) + 86400 * 90) }, server_info: {} }));
    if (action === 'get_live_categories') return res.end(JSON.stringify(GROUPS.map(function (g, i) { return { category_id: String(i + 1), category_name: g }; })));
    if (action === 'get_live_streams') {
      const arr = [];
      for (let i = 0; i < N; i++) arr.push({ num: i + 1, name: chName(i), stream_id: 1000 + i, stream_icon: base + '/logo/' + i + '.svg', epg_channel_id: 'kanal' + i + '.se', category_id: String((i % GROUPS.length) + 1) });
      return res.end(JSON.stringify(arr));
    }
    return res.end('[]');
  }
  if (p === '/xmltv.php') { res.writeHead(200, { 'Content-Type': 'text/xml' }); return res.end(epgXml()); }
  const live = /^\/live\/test\/test\/(\d+)\.(m3u8|ts)$/.exec(p);
  if (live) {
    const i = parseInt(live[1], 10) - 1000;
    const s = STREAMS[i % 3];
    if (live[2] === 'm3u8') { res.writeHead(302, { Location: '/' + s }); return res.end(); }
    return serveFile(res, path.join(fixtures, 'ch4.ts'));
  }
  serveFile(res, path.join(fixtures, p));
}).listen(9000, '127.0.0.1');

console.log('App: http://127.0.0.1:8081/   Testdata: http://127.0.0.1:9000/playlist.m3u');
