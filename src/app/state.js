// Gemensamt tillstånd och logik som alla vyer använder.
import { settings, save, activePlaylist, listFor } from './storage';
import { fetchPlaylist, buildModel, streamUrl } from './playlists';
import { loadEpg } from './epg';
import { fold, toast } from './util';

export const app = {
  def: null, // aktiv spellistdefinition
  model: null, // { channels, groups, byUid, epgUrls }
  player: null,
  playing: null, // kanal som spelas
  prevPlaying: null,
  groupKey: 'all',
  loading: false,
  loadError: '',
  nav: {}, // fylls i av main.js: showGuide, openFullscreen, ...
  listeners: []
};

export function onChange(fn) { app.listeners.push(fn); }
export function changed(what) { for (let i = 0; i < app.listeners.length; i++) app.listeners[i](what); }

// ---------------------------------------------------------------- Grupper
export function specialGroups() {
  const pid = app.def ? app.def.id : '';
  const favs = listFor(settings.favorites, pid);
  const rec = listFor(settings.recent, pid);
  return [
    { key: 'all', name: 'Alla kanaler', count: app.model ? app.model.channels.length : 0 },
    { key: 'fav', name: 'Favoriter', count: favs.length },
    { key: 'recent', name: 'Senast sedda', count: rec.length }
  ];
}

export function visibleGroups() {
  if (!app.model) return [];
  const hidden = listFor(settings.hiddenGroups, app.def.id);
  return app.model.groups.filter(function (g) { return hidden.indexOf(g.name) < 0; });
}

export function groupName(key) {
  const sp = specialGroups();
  for (let i = 0; i < sp.length; i++) if (sp[i].key === key) return sp[i].name;
  return key.indexOf('g:') === 0 ? key.slice(2) : key;
}

export function channelsIn(key) {
  if (!app.model) return [];
  const pid = app.def.id;
  const byUid = app.model.byUid;
  if (key === 'all') {
    const hidden = listFor(settings.hiddenGroups, pid);
    if (!hidden.length) return app.model.channels;
    return app.model.channels.filter(function (c) { return hidden.indexOf(c.group) < 0; });
  }
  if (key === 'fav') return listFor(settings.favorites, pid).map(function (u) { return byUid[u]; }).filter(Boolean);
  if (key === 'recent') return listFor(settings.recent, pid).map(function (u) { return byUid[u]; }).filter(Boolean);
  for (let i = 0; i < app.model.groups.length; i++) {
    if (app.model.groups[i].key === key) return app.model.groups[i].channels;
  }
  return [];
}

export function setGroup(key) {
  app.groupKey = key;
  if (app.def) {
    settings.lastGroup[app.def.id] = key;
    save();
  }
  changed('group');
}

// ---------------------------------------------------------------- Favoriter
export function isFav(c) {
  return !!c && listFor(settings.favorites, app.def.id).indexOf(c.uid) >= 0;
}

export function toggleFav(c) {
  if (!c) return;
  const list = listFor(settings.favorites, app.def.id);
  const i = list.indexOf(c.uid);
  if (i >= 0) { list.splice(i, 1); toast('Borttagen från favoriter: ' + c.name); } else { list.push(c.uid); toast('Tillagd i favoriter: ' + c.name); }
  save();
  changed('fav');
}

export function clearRecent() {
  if (!app.def) return;
  settings.recent[app.def.id] = [];
  save();
  toast('Senast sedda har rensats');
  changed('group');
}

export function hideGroup(name) {
  const list = listFor(settings.hiddenGroups, app.def.id);
  if (list.indexOf(name) < 0) list.push(name);
  save();
  if (app.groupKey === 'g:' + name) app.groupKey = 'all';
  changed('group');
}

// ---------------------------------------------------------------- Uppspelning
export function playChannel(c) {
  if (!c || !app.player) return;
  if (app.playing && app.playing.uid === c.uid && app.player.state !== 'error' && app.player.state !== 'idle') return;
  if (app.playing && app.playing.uid !== c.uid) app.prevPlaying = app.playing;
  app.playing = c;
  app.player.play({ url: streamUrl(app.def, c), ua: c.ua || settings.ua, title: c.name });
  const pid = app.def.id;
  settings.lastChannel[pid] = c.uid;
  const rec = listFor(settings.recent, pid);
  const i = rec.indexOf(c.uid);
  if (i >= 0) rec.splice(i, 1);
  rec.unshift(c.uid);
  if (rec.length > 30) rec.length = 30;
  save();
  changed('playing');
}

export function stopPlayback() {
  if (app.player) app.player.stop();
  app.playing = null;
  changed('playing');
}

// Byt kanal uppåt/nedåt inom aktuell grupp
export function zap(dir) {
  let list = channelsIn(app.groupKey);
  if (!list.length) list = app.model ? app.model.channels : [];
  if (!list.length) return null;
  let i = -1;
  if (app.playing) {
    for (let j = 0; j < list.length; j++) if (list[j].uid === app.playing.uid) { i = j; break; }
  }
  const n = i < 0 ? 0 : (i + dir + list.length) % list.length;
  playChannel(list[n]);
  return list[n];
}

export function findByNumber(num) {
  if (!app.model) return null;
  const chs = app.model.channels;
  for (let i = 0; i < chs.length; i++) if (chs[i].num === num) return chs[i];
  return null;
}

export function search(q) {
  if (!app.model || !q) return [];
  const f = fold(q.trim());
  if (!f) return [];
  const starts = [];
  const contains = [];
  const chs = app.model.channels;
  for (let i = 0; i < chs.length; i++) {
    const n = fold(chs[i].name);
    const p = n.indexOf(f);
    if (p === 0) starts.push(chs[i]); else if (p > 0) contains.push(chs[i]);
    if (starts.length > 200) break;
  }
  return starts.concat(contains).slice(0, 200);
}

// ---------------------------------------------------------------- Spellistor
export async function loadActive(force) {
  const def = activePlaylist();
  app.def = def;
  app.model = null;
  app.loadError = '';
  if (!def) { changed('model'); return false; }
  settings.activeId = def.id;
  app.loading = true;
  changed('loading');
  let raw;
  try {
    raw = await fetchPlaylist(def, force);
  } catch (e) {
    app.loading = false;
    app.loadError = String(e.message || e);
    changed('model');
    return false;
  }
  app.model = buildModel(def, raw);
  app.loading = false;
  const lg = settings.lastGroup[def.id];
  app.groupKey = lg && (lg === 'all' || lg === 'fav' || lg === 'recent' || channelsIn(lg).length) ? lg : 'all';
  if (!channelsIn(app.groupKey).length) app.groupKey = 'all';
  def.updatedAt = raw.fetchedAt;
  save();
  changed('model');
  loadEpg(app.model, false);
  // Uppdatera i bakgrunden om cachen är gammal
  if (raw.stale) {
    fetchPlaylist(def, true).then(function (fresh) {
      if (app.def !== def) return;
      app.model = buildModel(def, fresh);
      def.updatedAt = fresh.fetchedAt;
      save();
      changed('model');
      loadEpg(app.model, false);
    }, function () { /* behåll cachen */ });
  }
  return true;
}

export function lastChannel() {
  if (!app.model || !app.def) return null;
  return app.model.byUid[settings.lastChannel[app.def.id]] || null;
}
