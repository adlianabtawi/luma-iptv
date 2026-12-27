// Settings in localStorage, channel cache in IndexedDB.
// All TizenBrew apps share the same origin (127.0.0.1:8081), so the keys are prefixed.

const KEY = 'luma-iptv.settings';

const DEFAULTS = {
  playlists: [],
  activeId: '',
  lastChannel: {},
  lastGroup: {},
  favorites: {},
  recent: {},
  hiddenGroups: {},
  groupEdits: {},
  epgOffset: 0,
  epgDays: 2,
  engine: 'auto',
  xtreamFormat: 'm3u8',
  ua: '',
  autoplay: 'preview', // 'preview' | 'fullscreen' | 'off'
  lang: 'en',
  showNumbers: true,
  recentEnabled: true,
  inboxSeen: 0
};

export const settings = load();

function load() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { s = {}; }
  const out = {};
  Object.keys(DEFAULTS).forEach(function (k) {
    out[k] = s[k] !== undefined ? s[k] : JSON.parse(JSON.stringify(DEFAULTS[k]));
  });
  return out;
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* full */ }
}

export function activePlaylist() {
  for (let i = 0; i < settings.playlists.length; i++) {
    if (settings.playlists[i].id === settings.activeId) return settings.playlists[i];
  }
  return settings.playlists[0] || null;
}

export function listFor(map, pid) {
  if (!map[pid]) map[pid] = [];
  return map[pid];
}

// ---------------------------------------------------------------- IndexedDB
const DB_NAME = 'luma-iptv';
let dbPromise = null;

function db() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise(function (resolve, reject) {
    if (!window.indexedDB) return reject(new Error('IndexedDB saknas'));
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = function () { req.result.createObjectStore('cache'); };
    req.onsuccess = function () { resolve(req.result); };
    req.onerror = function () { reject(req.error); };
  });
  return dbPromise;
}

export function cacheGet(key) {
  return db().then(function (d) {
    return new Promise(function (resolve) {
      const tx = d.transaction('cache', 'readonly');
      const r = tx.objectStore('cache').get(key);
      r.onsuccess = function () { resolve(r.result || null); };
      r.onerror = function () { resolve(null); };
    });
  }).catch(function () { return null; });
}

export function cachePut(key, value) {
  return db().then(function (d) {
    return new Promise(function (resolve) {
      const tx = d.transaction('cache', 'readwrite');
      tx.objectStore('cache').put(value, key);
      tx.oncomplete = function () { resolve(true); };
      tx.onerror = function () { resolve(false); };
    });
  }).catch(function () { return false; });
}

export function cacheDel(key) {
  return db().then(function (d) {
    return new Promise(function (resolve) {
      const tx = d.transaction('cache', 'readwrite');
      tx.objectStore('cache').delete(key);
      tx.oncomplete = function () { resolve(true); };
      tx.onerror = function () { resolve(false); };
    });
  }).catch(function () { return false; });
}
