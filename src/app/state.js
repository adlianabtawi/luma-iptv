// Shared state and logic used by all views.
import { t } from './i18n';
import { settings, save, activePlaylist, listFor } from './storage';
import { fetchPlaylist, buildModel, streamUrl } from './playlists';
import { loadEpg } from './epg';
import { fold, toast } from './util';

export const app = {
  def: null, // active playlist definition
  model: null, // { channels, groups, byUid, epgUrls }
  player: null,
  playing: null, // channel being played
  prevPlaying: null,
  groupKey: 'all',
  loading: false,
  loadError: '',
  nav: {}, // filled in by main.js: showGuide, openFullscreen, ...
  listeners: []
};

export function onChange(fn) { app.listeners.push(fn); }
export function changed(what) { invalidate(); for (let i = 0; i < app.listeners.length; i++) app.listeners[i](what); }

// ---------------------------------------------------------------- Groups
export function specialGroups() {
  const pid = app.def ? app.def.id : '';
  const favs = listFor(settings.favorites, pid);
  const rec = listFor(settings.recent, pid);
  const out = [
    { key: 'all', name: t('All channels'), count: app.model ? channelsIn('all').length : 0 },
    { key: 'fav', name: t('Favorites'), count: favs.length }
  ];
  if (recentOn()) out.push({ key: 'recent', name: t('Recently watched'), count: rec.length });
  return out;
}

export function recentOn() { return settings.recentEnabled !== false; }

// Turn Recently watched off or on. Off: the list is cleared and nothing is saved.
export function setRecentEnabled(on) {
  settings.recentEnabled = !!on;
  if (!on) {
    Object.keys(settings.recent).forEach(function (pid) { settings.recent[pid] = []; });
    if (app.groupKey === 'recent') app.groupKey = 'all';
    Object.keys(settings.lastGroup).forEach(function (pid) { if (settings.lastGroup[pid] === 'recent') settings.lastGroup[pid] = 'all'; });
  }
  save();
  changed('group');
}

// ---------------------------------------------------------------- User edits to groups
// settings.groupEdits[pid] = { order: [originalName], rename: {originalName: newName}, hiddenCh: [uid] }
export function edits() {
  const pid = app.def ? app.def.id : '';
  let e = settings.groupEdits[pid];
  if (!e) e = settings.groupEdits[pid] = { order: [], rename: {}, hiddenCh: [] };
  if (!e.order) e.order = [];
  if (!e.rename) e.rename = {};
  if (!e.hiddenCh) e.hiddenCh = [];
  return e;
}

let cache = null; // rebuilt when anything changes
function invalidate() { cache = null; }

function build() {
  if (cache) return cache;
  const e = edits();
  const hiddenG = listFor(settings.hiddenGroups, app.def.id);
  const hiddenCh = {};
  e.hiddenCh.forEach(function (u) { hiddenCh[u] = true; });
  const rank = {};
  e.order.forEach(function (n, i) { rank[n] = i; });
  const groups = app.model.groups.map(function (g, i) {
    return {
      key: g.key,
      orig: g.name,
      name: displayGroup(g.name),
      hidden: hiddenG.indexOf(g.name) >= 0,
      all: g.channels,
      channels: g.channels.filter(function (c) { return !hiddenCh[c.uid]; }),
      _r: rank[g.name] !== undefined ? rank[g.name] : 100000 + i
    };
  });
  groups.sort(function (a, b) { return a._r - b._r; });
  const visible = groups.filter(function (g) { return !g.hidden; });
  let all = [];
  visible.forEach(function (g) { all = all.concat(g.channels); });
  const byKey = {};
  groups.forEach(function (g) { byKey[g.key] = g; });
  cache = { groups: groups, visible: visible, all: all, byKey: byKey, hiddenCh: hiddenCh };
  return cache;
}

// All groups in the user's order, hidden ones too (for editing)
export function allGroups() { return app.model ? build().groups : []; }

export function visibleGroups() { return app.model ? build().visible : []; }

export function isHiddenChannel(c) { return !!c && !!build().hiddenCh[c.uid]; }

export function displayGroup(orig) {
  return (app.def && edits().rename[orig]) || (orig === 'Övrigt' ? t('Other') : orig);
}

export function groupName(key) {
  const sp = specialGroups();
  for (let i = 0; i < sp.length; i++) if (sp[i].key === key) return sp[i].name;
  return key.indexOf('g:') === 0 ? displayGroup(key.slice(2)) : key;
}

export function channelsIn(key) {
  if (!app.model) return [];
  const pid = app.def.id;
  const byUid = app.model.byUid;
  const b = build();
  if (key === 'all') return b.all;
  if (key === 'fav') return listFor(settings.favorites, pid).map(function (u) { return byUid[u]; }).filter(Boolean);
  if (key === 'recent') return !recentOn() ? [] : listFor(settings.recent, pid).map(function (u) { return byUid[u]; }).filter(Boolean);
  const g = b.byKey[key];
  return g ? g.channels : [];
}

export function renameGroup(orig, name) {
  const e = edits();
  name = String(name || '').trim();
  if (!name || name === orig) delete e.rename[orig]; else e.rename[orig] = name;
  save();
  changed('group');
}

// Move a group one step up (-1) or down (+1) in the list
export function moveGroup(orig, dir) {
  const e = edits();
  const names = allGroups().map(function (g) { return g.orig; });
  const i = names.indexOf(orig);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= names.length) return false;
  names[i] = names[j];
  names[j] = orig;
  e.order = names;
  save();
  changed('group');
  return true;
}

export function resetGroupOrder() {
  edits().order = [];
  save();
  changed('group');
}

export function setGroupHidden(orig, hide) {
  const list = listFor(settings.hiddenGroups, app.def.id);
  const i = list.indexOf(orig);
  if (hide && i < 0) list.push(orig);
  if (!hide && i >= 0) list.splice(i, 1);
  save();
  if (hide && app.groupKey === 'g:' + orig) app.groupKey = 'all';
  changed('group');
}

export function setChannelHidden(c, hide) {
  const e = edits();
  const i = e.hiddenCh.indexOf(c.uid);
  if (hide && i < 0) e.hiddenCh.push(c.uid);
  if (!hide && i >= 0) e.hiddenCh.splice(i, 1);
  save();
  changed('group');
}

export function setGroup(key) {
  app.groupKey = key;
  if (app.def) {
    settings.lastGroup[app.def.id] = key;
    save();
  }
  changed('group');
}

// ---------------------------------------------------------------- Favorites
export function isFav(c) {
  return !!c && listFor(settings.favorites, app.def.id).indexOf(c.uid) >= 0;
}

export function toggleFav(c) {
  if (!c) return;
  const list = listFor(settings.favorites, app.def.id);
  const i = list.indexOf(c.uid);
  if (i >= 0) { list.splice(i, 1); toast(t('Removed from favorites: {name}', { name: c.name })); } else { list.push(c.uid); toast(t('Added to favorites: {name}', { name: c.name })); }
  save();
  changed('fav');
}

export function clearRecent() {
  if (!app.def) return;
  settings.recent[app.def.id] = [];
  save();
  toast(t('Recently watched has been cleared'));
  changed('group');
}

export function hideGroup(name) { setGroupHidden(name, true); }

// ---------------------------------------------------------------- Playback
export function playChannel(c) {
  if (!c || !app.player) return;
  if (app.playing && app.playing.uid === c.uid && app.player.state !== 'error' && app.player.state !== 'idle') return;
  if (app.playing && app.playing.uid !== c.uid) app.prevPlaying = app.playing;
  app.playing = c;
  app.player.play({ url: streamUrl(app.def, c), ua: c.ua || settings.ua, title: c.name });
  const pid = app.def.id;
  settings.lastChannel[pid] = c.uid;
  if (recentOn()) {
    const rec = listFor(settings.recent, pid);
    const i = rec.indexOf(c.uid);
    if (i >= 0) rec.splice(i, 1);
    rec.unshift(c.uid);
    if (rec.length > 30) rec.length = 30;
  }
  save();
  changed('playing');
}

export function stopPlayback() {
  if (app.player) app.player.stop();
  app.playing = null;
  changed('playing');
}

// Switch channel up/down within the current group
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
  const hidden = build().hiddenCh;
  for (let i = 0; i < chs.length; i++) {
    if (hidden[chs[i].uid]) continue;
    const n = fold(chs[i].name);
    const p = n.indexOf(f);
    if (p === 0) starts.push(chs[i]); else if (p > 0) contains.push(chs[i]);
    if (starts.length > 200) break;
  }
  return starts.concat(contains).slice(0, 200);
}

// ---------------------------------------------------------------- Playlists
export async function loadActive(force) {
  const def = activePlaylist();
  app.def = def;
  app.model = null;
  invalidate();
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
  invalidate();
  app.loading = false;
  const lg = settings.lastGroup[def.id];
  app.groupKey = lg && (lg === 'all' || lg === 'fav' || (lg === 'recent' && recentOn()) || channelsIn(lg).length) ? lg : 'all';
  if (!channelsIn(app.groupKey).length) app.groupKey = 'all';
  def.updatedAt = raw.fetchedAt;
  save();
  changed('model');
  loadEpg(app.model, false);
  // Refresh in the background if the cache is old
  if (raw.stale) {
    fetchPlaylist(def, true).then(function (fresh) {
      if (app.def !== def) return;
      app.model = buildModel(def, fresh);
      invalidate();
      def.updatedAt = fresh.fetchedAt;
      save();
      changed('model');
      loadEpg(app.model, false);
    }, function () { /* keep the cache */ });
  }
  return true;
}

export function lastChannel() {
  if (!app.model || !app.def) return null;
  return app.model.byUid[settings.lastChannel[app.def.id]] || null;
}
