// Main view: programme details + preview at the top, EPG grid below (like TiviMate).
import { t } from '../i18n';
import { el, clear, hhmm, dayLabel, logoImg, clamp, toast } from '../util';
import { app, channelsIn, groupName, specialGroups, visibleGroups, setGroup, playChannel, isFav, toggleFav, hideGroup, clearRecent, setChannelHidden, displayGroup, onChange, findByNumber } from '../state';
import { programmes, onEpgUpdate, epg } from '../epg';
import { settings } from '../storage';
import { VList, push, pop, has, top, menuDialog } from './core';
import { groupMenu, openGroupEditor } from './screens';

const ROWS = 7;
const ROW_H = 74;
const WIN = 120 * 60000; // two hours are visible at a time
const TL_W = 1480;
const PPM = TL_W / WIN; // pixels per ms
const HALF = 30 * 60000;

function floorHalf(t) { return Math.floor(t / HALF) * HALF; }

export function createGuide() {
  const root = el('div', 'guide');
  root.appendChild(el('div', 'g-preview-frame'));
  const clock = el('div', 'g-clock');
  const epgState = el('div', 'g-epgstate');
  const info = el('div', 'g-info');
  const timebar = el('div', 'g-timebar');
  const rowsEl = el('div', 'g-rows');
  const emptyEl = el('div', 'g-empty');
  const hints = el('div', 'hints');
  [['k-ok', t('OK'), t('Play · OK again = full screen')], ['k-red', '', t('Favorite')], ['k-green', '', t('Search')],
    ['k-yellow', '', t('Groups')], ['k-blue', '', t('Settings')], ['k-ok', t('Hold OK'), t('Channel menu')]].forEach(function (h) {
    const sp = el('span');
    sp.appendChild(el('i', h[0], h[1]));
    sp.appendChild(document.createTextNode(h[2]));
    hints.appendChild(sp);
  });
  [clock, epgState, info, timebar, rowsEl, emptyEl, hints].forEach(function (n) { root.appendChild(n); });

  const g = {
    el: root,
    row: 0,
    topRow: 0,
    focusTime: Date.now(),
    winStart: floorHalf(Date.now()),
    list: [],
    groupsPanel: null,
    numBuf: '',
    numTimer: null
  };

  function channels() { return g.list; }

  function focusedChannel() { return g.list[g.row] || null; }

  function progAt(list, t) {
    if (!list) return null;
    for (let i = 0; i < list.length; i++) if (list[i][0] <= t && list[i][1] > t) return list[i];
    return null;
  }

  function resetTime() {
    const now = Date.now();
    g.focusTime = now;
    g.winStart = floorHalf(now);
  }

  function ensureRowVisible() {
    if (g.row < g.topRow) g.topRow = g.row;
    if (g.row >= g.topRow + ROWS) g.topRow = g.row - ROWS + 1;
    g.topRow = clamp(g.topRow, 0, Math.max(0, g.list.length - ROWS));
  }

  function ensureTimeVisible() {
    const now = Date.now();
    const minStart = floorHalf(now) - HALF; // you can look half an hour back
    while (g.focusTime >= g.winStart + WIN - 15 * 60000) g.winStart += HALF;
    while (g.focusTime < g.winStart && g.winStart > minStart) g.winStart -= HALF;
    if (g.winStart < minStart) g.winStart = minStart;
  }

  // Focus the playing channel (or the saved position)
  function syncList(keepUid) {
    g.list = channelsIn(app.groupKey);
    let idx = -1;
    const uid = keepUid || (app.playing && app.playing.uid);
    if (uid) for (let i = 0; i < g.list.length; i++) if (g.list[i].uid === uid) { idx = i; break; }
    g.row = idx >= 0 ? idx : clamp(g.row, 0, Math.max(0, g.list.length - 1));
    g.topRow = g.row - Math.floor(ROWS / 2);
    ensureRowVisible();
  }

  // ------------------------------------------------------------ rendering
  function renderClock() {
    const now = Date.now();
    clock.innerHTML = '';
    clock.appendChild(el('b', '', hhmm(now)));
    clock.appendChild(document.createTextNode(dayLabel(now)));
    let s = '';
    if (epg.state === 'loading') s = t('Loading TV guide…');
    else if (epg.state === 'error') s = t('TV guide: {error}', { error: epg.error });
    else if (epg.state === 'none') s = t('No TV guide (add an EPG URL in settings)');
    epgState.textContent = s;
  }

  function renderInfo() {
    clear(info);
    const c = focusedChannel();
    if (!c) return;
    const chan = el('div', 'g-chan');
    chan.appendChild(logoImg(c.logo));
    if (settings.showNumbers) chan.appendChild(el('span', 'num', String(c.num)));
    chan.appendChild(el('span', 'name ellipsis', c.name));
    info.appendChild(chan);
    const list = programmes(c);
    const p = progAt(list, g.focusTime);
    const now = Date.now();
    if (p) {
      info.appendChild(el('div', 'g-title ellipsis', p[2] || t('Untitled')));
      const meta = el('div', 'g-meta');
      const live = p[0] <= now && p[1] > now;
      if (live) meta.appendChild(el('span', 'live', t('NOW')));
      meta.appendChild(document.createTextNode(hhmm(p[0]) + ' – ' + hhmm(p[1]) + '   ·   ' + t('{n} min', { n: Math.round((p[1] - p[0]) / 60000) }) + '   ·   ' + dayLabel(p[0]) + (p[4] ? '   ·   ' + p[4] : '')));
      info.appendChild(meta);
      if (live) {
        const bar = el('div', 'g-prog');
        const fill = el('div');
        fill.style.width = Math.round(100 * (now - p[0]) / (p[1] - p[0])) + '%';
        bar.appendChild(fill);
        info.appendChild(bar);
      }
      if (p[3]) info.appendChild(el('div', 'g-desc', p[3]));
    } else {
      info.appendChild(el('div', 'g-title ellipsis', c.name));
      info.appendChild(el('div', 'g-meta', list ? t('No programme information') : (epg.state === 'ready' || epg.state === 'loading' ? t('Loading programme information…') : displayGroup(c.group))));
    }
  }

  function renderTimebar() {
    clear(timebar);
    const gn = el('div', 'g-groupname ellipsis', groupName(app.groupKey) + '  (' + g.list.length + ')');
    timebar.appendChild(gn);
    for (let t = g.winStart; t < g.winStart + WIN; t += HALF) {
      const tick = el('div', 'g-tick', hhmm(t));
      tick.style.left = 400 + Math.round((t - g.winStart) * PPM) + 'px';
      timebar.appendChild(tick);
    }
    timebar.appendChild(el('div', 'g-day', dayLabel(g.winStart)));
  }

  function renderRows() {
    clear(rowsEl);
    const now = Date.now();
    const winEnd = g.winStart + WIN;
    for (let r = g.topRow; r < Math.min(g.list.length, g.topRow + ROWS); r++) {
      const c = g.list[r];
      const focusRow = r === g.row;
      const row = el('div', 'g-row' + (focusRow ? ' focus' : ''));
      row.style.top = (r - g.topRow) * ROW_H + 'px';
      const ch = el('div', 'g-ch');
      if (settings.showNumbers) ch.appendChild(el('span', 'num', String(c.num)));
      ch.appendChild(logoImg(c.logo));
      ch.appendChild(el('span', 'name ellipsis', c.name));
      if (isFav(c)) ch.appendChild(el('span', 'fav', '★'));
      if (app.playing && app.playing.uid === c.uid) ch.appendChild(el('span', 'eq'));
      row.appendChild(ch);
      const progs = el('div', 'g-progs');
      const list = programmes(c);
      let anyFocus = false;
      if (list && list.length) {
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          if (p[1] <= g.winStart || p[0] >= winEnd) continue;
          const x0 = Math.max(0, (p[0] - g.winStart) * PPM);
          const x1 = Math.min(TL_W, (p[1] - g.winStart) * PPM);
          if (x1 - x0 < 2) continue;
          const isFocus = focusRow && p[0] <= g.focusTime && p[1] > g.focusTime;
          if (isFocus) anyFocus = true;
          const cls = 'g-p' + (isFocus ? ' focus' : '') + (p[0] <= now && p[1] > now ? ' now' : '') + (p[1] <= now ? ' past' : '');
          const b = el('div', cls);
          b.style.left = Math.round(x0) + 2 + 'px';
          b.style.width = Math.max(0, Math.round(x1 - x0) - 4) + 'px';
          if (x1 - x0 > 40) {
            b.appendChild(el('div', 't ellipsis', p[2]));
            if (x1 - x0 > 150) b.appendChild(el('div', 's ellipsis', hhmm(p[0]) + ' – ' + hhmm(p[1])));
          }
          progs.appendChild(b);
        }
      }
      if (!list || !list.length || (focusRow && !anyFocus && !progAt(list, g.focusTime))) {
        // Empty block when programme information is missing (or in gaps)
        if (!list || !list.length) {
          const b = el('div', 'g-p empty' + (focusRow ? ' focus' : ''));
          b.style.left = '2px';
          b.style.width = TL_W - 4 + 'px';
          b.appendChild(el('div', 't ellipsis', list ? c.name : (epg.state === 'loading' || epg.state === 'ready' ? '…' : c.name)));
          progs.appendChild(b);
        }
      }
      row.appendChild(progs);
      rowsEl.appendChild(row);
    }
    if (now >= g.winStart && now < winEnd) {
      const line = el('div', 'g-nowline');
      line.style.left = 400 + Math.round((now - g.winStart) * PPM) + 'px';
      rowsEl.appendChild(line);
    }
    if (!g.list.length) {
      emptyEl.style.display = 'block';
      emptyEl.textContent = app.groupKey === 'fav' ? t('No favorites yet. Select a channel and press the red button.') :
        app.groupKey === 'recent' ? t('You have not watched any channels yet.') : t('This group is empty.');
    } else {
      emptyEl.style.display = 'none';
    }
  }

  function render() {
    renderClock();
    renderInfo();
    renderTimebar();
    renderRows();
    if (g.groupsPanel) g.groupsPanel.list.render();
  }
  g.render = render;

  // ------------------------------------------------------------ groups
  function openGroups() {
    if (g.groupsPanel) return;
    const panel = el('div', 'panel');
    panel.style.width = '560px';
    panel.appendChild(el('h2', '', t('Groups')));
    const special = specialGroups();
    special[special.length - 1].sep = true;
    const items = special.concat(visibleGroups().map(function (x) { return { key: x.key, name: x.name, count: x.channels.length }; }));
    const list = new VList({
      itemHeight: 68,
      height: 1080 - 130,
      top: 120,
      width: 560,
      render: function (it, i, f) {
        const n = el('div', 'gitem' + (f ? ' focus' : '') + (it.key === app.groupKey ? ' active' : '') + (it.sep ? ' sep' : ''));
        n.appendChild(el('span', 'n ellipsis', it.name));
        n.appendChild(el('span', 'c', String(it.key === 'fav' || it.key === 'recent' ? channelsIn(it.key).length : it.count)));
        return n;
      }
    });
    panel.appendChild(list.el);
    let idx = 0;
    for (let i = 0; i < items.length; i++) if (items[i].key === app.groupKey) idx = i;
    list.setItems(items, idx);
    root.appendChild(panel);
    g.groupsPanel = { el: panel, list: list };
  }

  function closeGroups() {
    if (!g.groupsPanel) return;
    root.removeChild(g.groupsPanel.el);
    g.groupsPanel = null;
  }

  function groupsKey(k) {
    const list = g.groupsPanel.list;
    if (k === 'up') list.move(-1);
    else if (k === 'down') list.move(1);
    else if (k === 'chup') list.move(-ROWS);
    else if (k === 'chdown') list.move(ROWS);
    else if (k === 'ok') {
      const it = list.current();
      closeGroups();
      setGroup(it.key);
      syncList();
      resetTime();
      render();
    } else if (k === 'longok' || k === 'red') {
      const it = list.current();
      if (it.key === 'recent') {
        menuDialog(t('Recently watched'), [{ label: t('Clear the list'), danger: true, action: function () { clearRecent(); closeGroups(); syncList(); openGroups(); render(); } }]);
      } else if (it.key.indexOf('g:') === 0) {
        const orig = it.key.slice(2);
        closeGroups();
        groupMenu(orig, function () { openGroupEditor(orig, true); });
      }
    } else if (k === 'back' || k === 'right' || k === 'yellow') {
      closeGroups();
      render();
    }
    return true;
  }

  // ------------------------------------------------------------ channel menu
  function channelMenu(c) {
    if (!c) return;
    const gname = displayGroup(c.group);
    menuDialog(c.name, [
      { label: t('Play in full screen'), action: function () { playChannel(c); app.nav.openFullscreen(); } },
      { label: isFav(c) ? t('Remove from favorites') : t('Add to favorites'), action: function () { toggleFav(c); } },
      { label: t('Remove from group “{group}”', { group: gname }), danger: true, action: function () {
        setChannelHidden(c, true);
        syncList();
        render();
        toast(t('The channel was removed. Put it back under Settings → Edit groups.'), 5000);
      } },
      app.groupKey !== 'g:' + c.group && { label: t('Go to group “{group}”', { group: gname }), action: function () { setGroup('g:' + c.group); syncList(c.uid); render(); } },
      { label: t('Edit group “{group}”…', { group: gname }), action: function () { groupMenu(c.group, function () { openGroupEditor(c.group, true); }); } }
    ].filter(Boolean));
  }

  // ------------------------------------------------------------ keys
  function moveRow(d) {
    if (!g.list.length) return;
    const n = g.list.length;
    if (Math.abs(d) === 1) g.row = (g.row + d + n) % n;
    else g.row = clamp(g.row + d, 0, n - 1);
    ensureRowVisible();
    render();
  }

  function moveTime(d) {
    const c = focusedChannel();
    if (!c) return false;
    const list = programmes(c);
    const now = Date.now();
    const cur = progAt(list, g.focusTime);
    if (d < 0) {
      if (!list || !list.length || !cur || cur[0] <= now) {
        // on the current programme: open the groups (like TiviMate)
        if (g.focusTime > now + 60000 && list && list.length) { resetTime(); render(); return true; }
        openGroups();
        return true;
      }
      let prev = null;
      for (let i = 0; i < list.length; i++) if (list[i][1] <= cur[0]) prev = list[i];
      if (!prev) return true;
      g.focusTime = Math.max(prev[0], now);
    } else {
      if (!list || !list.length) return true;
      let next = null;
      const ref = cur ? cur[1] : g.focusTime;
      for (let i = 0; i < list.length; i++) if (list[i][0] >= ref) { next = list[i]; break; }
      if (!next) return true;
      g.focusTime = next[0] + 1;
    }
    ensureTimeVisible();
    render();
    return true;
  }

  function numberKey(d) {
    g.numBuf = (g.numBuf + d).slice(-4);
    clearTimeout(g.numTimer);
    epgState.textContent = t('Channel: {n}', { n: g.numBuf });
    g.numTimer = setTimeout(function () {
      const num = parseInt(g.numBuf, 10);
      g.numBuf = '';
      let found = -1;
      for (let i = 0; i < g.list.length; i++) if (g.list[i].num === num) { found = i; break; }
      if (found < 0) {
        const c = findByNumber(num);
        if (c) { setGroup('all'); syncList(c.uid); }
      } else {
        g.row = found;
        ensureRowVisible();
      }
      render();
    }, 1300);
  }

  g.onKey = function (k, e) {
    if (g.groupsPanel) return groupsKey(k);
    const c = focusedChannel();
    switch (k) {
      case 'up': moveRow(-1); break;
      case 'down': moveRow(1); break;
      case 'chup': moveRow(-ROWS); break;
      case 'chdown': moveRow(ROWS); break;
      case 'left': moveTime(-1); break;
      case 'right': moveTime(1); break;
      case 'ok':
        if (!c) { openGroups(); break; }
        if (app.playing && app.playing.uid === c.uid && app.player.state !== 'error') app.nav.openFullscreen();
        else playChannel(c);
        break;
      case 'longok': channelMenu(c); break;
      case 'red': if (c) toggleFav(c); break;
      case 'green': app.nav.openSearch(); break;
      case 'yellow': openGroups(); break;
      case 'blue': app.nav.openSettings(); break;
      case 'digit': numberKey(String(e.keyCode >= 96 ? e.keyCode - 96 : e.keyCode - 48)); break;
      case 'playpause': case 'play': case 'pause': app.player.togglePause(); break;
      case 'stop': app.nav.stop(); break;
      case 'back':
        if (Math.abs(g.focusTime - Date.now()) > 60000) { resetTime(); render(); } else app.nav.exit();
        break;
      default: return false;
    }
    return true;
  };

  g.onShow = function () { app.nav.setVideoMode('preview'); syncList(); resetTime(); render(); };
  g.onUncover = function () { app.nav.setVideoMode('preview'); syncList(focusedChannel() && focusedChannel().uid); render(); };
  g.onCover = function () { /* let the preview keep playing */ };

  // Re-render when data changes
  let pending = false;
  function soon() {
    if (pending) return;
    pending = true;
    setTimeout(function () { pending = false; if (has(g)) render(); }, 60);
  }
  onEpgUpdate(soon);
  onChange(function (what) {
    if (!has(g)) return;
    if (what === 'model' || what === 'group') syncList(focusedChannel() && focusedChannel().uid);
    soon();
  });
  setInterval(function () {
    if (!has(g)) return;
    const now = Date.now();
    if (g.focusTime < now) g.focusTime = now;
    if (g.winStart < floorHalf(now) - HALF) g.winStart = floorHalf(now);
    if (top() === g) render(); else renderClock();
  }, 30000);

  return g;
}
