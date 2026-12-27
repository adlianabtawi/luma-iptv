// EPG client. Uses the service on the TV when available, otherwise XMLTV is parsed in the browser.
import { t } from './i18n';
import { net, serviceJson, fetchText } from './net';
import { EpgStore } from '../shared/epgstore';
import { settings } from './storage';
import { hashStr } from './util';

const listeners = [];

export const epg = {
  state: 'idle', // idle | loading | ready | error | none
  error: '',
  info: null,
  cache: {}, // uid -> [[start, stop, title, desc, sub], ...]
  pending: {},
  model: null,
  key: '',
  local: null,
  cacheFrom: 0,
  cacheTo: 0
};

export function onEpgUpdate(fn) { listeners.push(fn); }
function emit() { for (let i = 0; i < listeners.length; i++) listeners[i](); }

function offset() { return (settings.epgOffset || 0) * 3600000; }

function resetCache() {
  epg.cache = {};
  epg.pending = {};
  epg.cacheFrom = Date.now() - 4 * 3600000;
  epg.cacheTo = Date.now() + (settings.epgDays || 2) * 86400000;
}

function keyFor(c) {
  return { k: c.uid, id: c.tvgId || '', name: c.tvgName || c.name };
}

let pollTimer = null;

export async function loadEpg(model, force) {
  epg.model = model;
  resetCache();
  clearTimeout(pollTimer);
  if (!model.epgUrls.length) {
    epg.state = 'none';
    epg.error = t('No EPG source set');
    emit();
    return;
  }
  const key = hashStr(model.epgUrls.join('|') + '#' + model.channels.length + '#' + settings.epgDays);
  epg.key = key;
  epg.state = 'loading';
  epg.error = '';
  emit();

  if (net.service) {
    try {
      const st = await serviceJson('/epg/load', {
        key: key,
        urls: model.epgUrls,
        keys: model.channels.map(function (c) { return { id: c.tvgId || '', name: c.tvgName || c.name }; }),
        pastHours: 6,
        futureHours: (settings.epgDays || 2) * 24 + 2,
        maxAgeHours: 12,
        ua: settings.ua || '',
        force: !!force
      });
      handleStatus(st);
    } catch (e) {
      epg.state = 'error';
      epg.error = String(e.message || e);
      emit();
    }
    return;
  }
  // Without the service: parse in the browser (requires the EPG server to allow CORS)
  try {
    const store = new EpgStore();
    const from = Date.now() - 6 * 3600000;
    const to = Date.now() + (settings.epgDays || 2) * 86400000;
    const keys = model.channels.map(function (c) { return { id: c.tvgId || '', name: c.tvgName || c.name }; });
    for (let i = 0; i < model.epgUrls.length; i++) {
      const text = await fetchText(model.epgUrls[i], { timeout: 180000 });
      const parser = store.createParser(keys, from, to);
      parser.write(text);
      parser.end();
    }
    store.finish();
    epg.local = store;
    epg.state = store.programmeCount ? 'ready' : 'error';
    epg.error = store.programmeCount ? '' : t('No programmes found');
    epg.info = { programmes: store.programmeCount };
  } catch (e) {
    epg.state = 'error';
    epg.error = String(e.message || e);
  }
  emit();
}

function handleStatus(st) {
  epg.info = st;
  if (st.key && st.key !== epg.key) return;
  const prev = epg.state;
  if (st.state === 'ready') {
    epg.state = 'ready';
    epg.error = '';
    if (prev !== 'ready') resetCache();
    emit();
  } else if (st.state === 'error') {
    epg.state = 'error';
    epg.error = st.error || t('Unknown error');
    emit();
  } else {
    epg.state = 'loading';
    if (prev !== 'loading') emit();
    pollTimer = setTimeout(function () {
      serviceJson('/epg/status').then(handleStatus, function () {
        pollTimer = setTimeout(function () { serviceJson('/epg/status').then(handleStatus, function () {}); }, 4000);
      });
    }, 2000);
  }
}

// Loads programmes in batches for the channels visible on screen
let batchTimer = null;
let batch = [];

function flush() {
  batchTimer = null;
  const list = batch;
  batch = [];
  if (!list.length) return;
  if (epg.local) {
    const res = epg.local.query(list.map(keyFor), epg.cacheFrom, epg.cacheTo);
    list.forEach(function (c) { epg.cache[c.uid] = res[c.uid] || []; delete epg.pending[c.uid]; });
    emit();
    return;
  }
  serviceJson('/epg/get', { keys: list.map(keyFor), from: epg.cacheFrom - offset(), to: epg.cacheTo - offset() }).then(function (r) {
    const data = (r && r.data) || {};
    list.forEach(function (c) {
      delete epg.pending[c.uid];
      if (data[c.uid]) epg.cache[c.uid] = data[c.uid];
    });
    emit();
  }, function () {
    list.forEach(function (c) { delete epg.pending[c.uid]; });
  });
}

// Returns the programme list (with time shift), or null if it has not been loaded yet
export function programmes(c) {
  if (!c) return null;
  if (epg.state !== 'ready') return null;
  if (Date.now() > epg.cacheFrom + 6 * 3600000) resetCache(); // keep the window current
  const list = epg.cache[c.uid];
  if (list) {
    const off = offset();
    if (!off) return list;
    return list.map(function (p) { return [p[0] + off, p[1] + off, p[2], p[3], p[4]]; });
  }
  if (!epg.pending[c.uid]) {
    epg.pending[c.uid] = true;
    batch.push(c);
    if (!batchTimer) batchTimer = setTimeout(flush, 30);
  }
  return null;
}

export function nowNext(c, t) {
  const list = programmes(c);
  if (!list) return { now: null, next: null, loaded: false };
  t = t || Date.now();
  for (let i = 0; i < list.length; i++) {
    if (list[i][0] <= t && list[i][1] > t) return { now: list[i], next: list[i + 1] || null, loaded: true };
    if (list[i][0] > t) return { now: null, next: list[i], loaded: true };
  }
  return { now: null, next: null, loaded: true };
}
