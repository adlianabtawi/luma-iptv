// Parser för M3U/M3U8-spellistor (IPTV-format med #EXTINF-attribut).

const ATTR_RE = /([a-zA-Z0-9_-]+)="([^"]*)"/g;

function parseAttrs(str) {
  const attrs = {};
  let m;
  ATTR_RE.lastIndex = 0;
  while ((m = ATTR_RE.exec(str))) attrs[m[1].toLowerCase()] = m[2];
  return attrs;
}

// Namnet står efter det sista kommatecknet som inte ligger inom citattecken.
function extinfName(line) {
  let inQuote = false;
  let lastComma = -1;
  for (let i = 0; i < line.length; i++) {
    const c = line.charAt(i);
    if (c === '"') inQuote = !inQuote;
    else if (c === ',' && !inQuote) lastComma = i;
  }
  return lastComma >= 0 ? line.slice(lastComma + 1).trim() : '';
}

export function parseM3U(text) {
  const lines = text.replace(/\r/g, '').split('\n');
  const channels = [];
  let epgUrl = '';
  let cur = null;
  let curGroup = '';
  let userAgent = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (line.indexOf('#EXTM3U') === 0) {
      const a = parseAttrs(line);
      epgUrl = a['url-tvg'] || a['x-tvg-url'] || a['tvg-url'] || epgUrl;
      continue;
    }
    if (line.indexOf('#EXTINF') === 0) {
      const a = parseAttrs(line);
      cur = {
        name: extinfName(line) || a['tvg-name'] || 'Kanal',
        tvgId: a['tvg-id'] || '',
        tvgName: a['tvg-name'] || '',
        logo: a['tvg-logo'] || a['logo'] || '',
        group: a['group-title'] || '',
        chno: parseInt(a['tvg-chno'] || a['channel-number'] || '', 10) || 0,
        catchup: a['catchup'] || a['catchup-type'] || '',
        catchupDays: parseInt(a['catchup-days'] || a['tvg-rec'] || '0', 10) || 0,
        catchupSource: a['catchup-source'] || '',
        ua: ''
      };
      curGroup = '';
      continue;
    }
    if (line.indexOf('#EXTGRP:') === 0) {
      curGroup = line.slice(8).trim();
      continue;
    }
    if (line.indexOf('#EXTVLCOPT:') === 0) {
      const opt = line.slice(11);
      if (opt.toLowerCase().indexOf('http-user-agent=') === 0) userAgent = opt.slice(16).trim();
      continue;
    }
    if (line.charAt(0) === '#') continue;

    // URL-rad
    if (!cur) cur = { name: line.split('/').pop() || 'Kanal', tvgId: '', tvgName: '', logo: '', group: '', chno: 0, catchup: '', catchupDays: 0, catchupSource: '', ua: '' };
    if (!cur.group && curGroup) cur.group = curGroup;
    if (!cur.group) cur.group = 'Övrigt';
    cur.url = line;
    if (userAgent) cur.ua = userAgent;
    channels.push(cur);
    cur = null;
    curGroup = '';
    userAgent = '';
  }
  return { channels, epgUrl };
}
