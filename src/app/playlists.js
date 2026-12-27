// Loads playlists (M3U or Xtream Codes) and builds the channel model.
import { t } from './i18n';
import { parseM3U } from '../shared/m3u';
import { fetchText, fetchJson } from './net';
import { cacheGet, cachePut, settings } from './storage';
import { hashStr } from './util';

const MAX_AGE = 24 * 3600000;

function trimSlash(s) { return String(s || '').replace(/\/+$/, ''); }

export function xtreamBase(def) {
  let s = trimSlash(def.server.trim());
  if (!/^https?:\/\//i.test(s)) s = 'http://' + s;
  return s;
}

function xtreamApi(def) {
  return xtreamBase(def) + '/player_api.php?username=' + encodeURIComponent(def.user) + '&password=' + encodeURIComponent(def.pass);
}

export function xtreamEpgUrl(def) {
  return xtreamBase(def) + '/xmltv.php?username=' + encodeURIComponent(def.user) + '&password=' + encodeURIComponent(def.pass);
}

async function loadXtream(def) {
  const api = xtreamApi(def);
  const auth = await fetchJson(api);
  if (!auth || !auth.user_info) throw new Error(t('Unexpected response from the Xtream server'));
  if (String(auth.user_info.auth) === '0') throw new Error(t('Wrong username or password'));
  if (auth.user_info.status && auth.user_info.status !== 'Active') throw new Error(t('The account is not active ({status})', { status: auth.user_info.status }));

  const cats = await fetchJson(api + '&action=get_live_categories');
  const streams = await fetchJson(api + '&action=get_live_streams');
  const catName = {};
  const catOrder = {};
  (cats || []).forEach(function (c, i) { catName[c.category_id] = c.category_name; catOrder[c.category_id] = i; });

  const channels = (streams || []).map(function (s) {
    return {
      xid: s.stream_id,
      name: String(s.name || '').trim() || t('Channel {n}', { n: s.stream_id }),
      tvgId: s.epg_channel_id || '',
      tvgName: '',
      logo: s.stream_icon || '',
      group: catName[s.category_id] || 'Övrigt',
      chno: parseInt(s.num, 10) || 0,
      catchup: s.tv_archive ? 'xc' : '',
      catchupDays: parseInt(s.tv_archive_duration, 10) || 0,
      ua: '',
      _cat: catOrder[s.category_id] !== undefined ? catOrder[s.category_id] : 9999
    };
  });
  // Sort by category order, keep the server's order within each category
  channels.forEach(function (c, i) { c._i = i; });
  channels.sort(function (a, b) { return a._cat - b._cat || a._i - b._i; });
  let exp = 0;
  if (auth.user_info.exp_date) exp = parseInt(auth.user_info.exp_date, 10) * 1000;
  return { channels: channels, epgUrl: xtreamEpgUrl(def), expires: exp };
}

async function loadM3U(def) {
  const text = await fetchText(def.url, { timeout: 120000 });
  if (text.indexOf('#EXTINF') < 0 && text.indexOf('#EXTM3U') < 0) throw new Error(t('The file does not look like an M3U playlist'));
  return parseM3U(text);
}

// Returns raw data (from the cache if it is fresh enough)
export async function fetchPlaylist(def, force) {
  const key = 'pl:' + def.id;
  if (!force) {
    const cached = await cacheGet(key);
    if (cached && cached.channels && cached.channels.length) {
      cached.fromCache = true;
      cached.stale = Date.now() - cached.fetchedAt > MAX_AGE;
      return cached;
    }
  }
  const data = def.type === 'xtream' ? await loadXtream(def) : await loadM3U(def);
  if (!data.channels.length) throw new Error(t('The playlist contains no channels'));
  const out = { channels: data.channels, epgUrl: data.epgUrl || '', expires: data.expires || 0, fetchedAt: Date.now() };
  await cachePut(key, out);
  return out;
}

export function streamUrl(def, ch) {
  if (def.type === 'xtream') {
    const fmt = settings.xtreamFormat === 'ts' ? 'ts' : 'm3u8';
    return xtreamBase(def) + '/live/' + encodeURIComponent(def.user) + '/' + encodeURIComponent(def.pass) + '/' + ch.xid + '.' + fmt;
  }
  return ch.url;
}

// Builds the final channel objects + groups
export function buildModel(def, raw) {
  const seen = {};
  const channels = raw.channels.map(function (c, i) {
    let base = def.type === 'xtream' ? 'x' + c.xid : hashStr((c.tvgId || '') + '|' + c.name + '|' + c.group);
    if (seen[base]) base = base + '-' + (seen[base]++); else seen[base] = 1;
    return {
      uid: base,
      idx: i,
      num: c.chno || i + 1,
      name: c.name,
      logo: c.logo,
      group: c.group,
      tvgId: c.tvgId,
      tvgName: c.tvgName,
      url: c.url,
      xid: c.xid,
      ua: c.ua || '',
      catchup: c.catchup,
      catchupDays: c.catchupDays
    };
  });
  const groupMap = {};
  const groups = [];
  channels.forEach(function (c) {
    let g = groupMap[c.group];
    if (!g) {
      g = groupMap[c.group] = { key: 'g:' + c.group, name: c.group, channels: [] };
      groups.push(g);
    }
    g.channels.push(c);
  });
  const byUid = {};
  channels.forEach(function (c) { byUid[c.uid] = c; });
  const epgUrls = [];
  if (def.epg) def.epg.split(/[\s,]+/).forEach(function (u) { if (u) epgUrls.push(u); });
  if (!epgUrls.length && raw.epgUrl) raw.epgUrl.split(',').forEach(function (u) { if (u.trim()) epgUrls.push(u.trim()); });
  return { channels: channels, groups: groups, byUid: byUid, epgUrls: epgUrls, expires: raw.expires || 0, fetchedAt: raw.fetchedAt };
}
