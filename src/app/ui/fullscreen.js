// Full-screen view with info banner, channel list and number entry.
import { t } from '../i18n';
import { el, clear, hhmm, logoImg } from '../util';
import { app, zap, playChannel, channelsIn, groupName, specialGroups, visibleGroups, toggleFav, isFav, findByNumber, displayGroup, onChange } from '../state';
import { nowNext, onEpgUpdate } from '../epg';
import { settings } from '../storage';
import { VList, has, top, pop } from './core';

export function createFullscreen() {
  const root = el('div', 'full');
  const banner = el('div', 'banner');
  const numEl = el('div', 'numentry');
  const pauseEl = el('div', 'pausebadge', '❚❚  ' + t('Paused'));
  root.appendChild(banner);
  root.appendChild(numEl);
  root.appendChild(pauseEl);

  const f = {
    el: root,
    bannerTimer: null,
    bannerLong: false,
    chlist: null,
    numBuf: '',
    numTimer: null
  };

  // ------------------------------------------------------------ banner
  function renderBanner() {
    clear(banner);
    const c = app.playing;
    if (!c) return;
    const row = el('div', 'b-row');
    row.appendChild(logoImg(c.logo, 'b-logo'));
    const main = el('div', 'b-main');
    const chLine = el('div', 'b-ch ellipsis');
    chLine.appendChild(el('span', 'num', String(c.num)));
    chLine.appendChild(document.createTextNode(c.name + (isFav(c) ? '  ★' : '')));
    main.appendChild(chLine);
    const nn = nowNext(c);
    const now = Date.now();
    if (nn.now) {
      const p = nn.now;
      main.appendChild(el('div', 'b-title ellipsis', p[2]));
      main.appendChild(el('div', 'b-time', hhmm(p[0]) + ' – ' + hhmm(p[1]) + '   ·   ' + t('{n} min left', { n: Math.max(0, Math.round((p[1] - now) / 60000)) })));
      const bar = el('div', 'b-prog');
      const fill = el('div');
      fill.style.width = Math.round(100 * (now - p[0]) / (p[1] - p[0])) + '%';
      bar.appendChild(fill);
      main.appendChild(bar);
      if (f.bannerLong && p[3]) main.appendChild(el('div', 'b-desc', p[3]));
    } else {
      main.appendChild(el('div', 'b-title ellipsis', nn.loaded ? t('No programme information') : displayGroup(c.group)));
    }
    if (nn.next) main.appendChild(el('div', 'b-next ellipsis', t('Next') + '  ' + hhmm(nn.next[0]) + '   ' + nn.next[2]));
    row.appendChild(main);
    row.appendChild(el('div', 'b-clock', hhmm(now)));
    banner.appendChild(row);
  }

  function showBanner(long) {
    f.bannerLong = !!long;
    renderBanner();
    banner.className = 'banner show';
    clearTimeout(f.bannerTimer);
    f.bannerTimer = setTimeout(hideBanner, long ? 10000 : 5000);
  }

  function hideBanner() {
    clearTimeout(f.bannerTimer);
    banner.className = 'banner';
  }

  // ------------------------------------------------------------ channel list
  function groupKeys() {
    const keys = specialGroups().map(function (s) { return s.key; }).concat(visibleGroups().map(function (x) { return x.key; }));
    return keys.filter(function (k) { return k === app.groupKey || channelsIn(k).length > 0; });
  }

  function openList() {
    hideBanner();
    if (f.chlist) return;
    const panel = el('div', 'panel chlist');
    const hdr = el('div', 'hdr ellipsis');
    panel.appendChild(hdr);
    const list = new VList({
      itemHeight: 88,
      height: 1080 - 130,
      top: 120,
      width: 780,
      render: function (c, i, focused) {
        const n = el('div', 'citem' + (focused ? ' focus' : '') + (app.playing && app.playing.uid === c.uid ? ' playing' : ''));
        if (settings.showNumbers) n.appendChild(el('span', 'num', String(c.num)));
        n.appendChild(logoImg(c.logo));
        const txt = el('div', 'txt');
        txt.appendChild(el('div', 'n ellipsis', c.name + (isFav(c) ? '  ★' : '')));
        const nn = nowNext(c);
        if (nn.now) {
          txt.appendChild(el('div', 'p ellipsis', hhmm(nn.now[0]) + '  ' + nn.now[2]));
          const bar = el('div', 'bar');
          const fill = el('div');
          fill.style.width = Math.round(100 * (Date.now() - nn.now[0]) / (nn.now[1] - nn.now[0])) + '%';
          bar.appendChild(fill);
          txt.appendChild(bar);
        }
        n.appendChild(txt);
        return n;
      }
    });
    panel.appendChild(list.el);
    root.appendChild(panel);
    f.chlist = { el: panel, list: list, hdr: hdr, key: app.groupKey };
    fillList(app.groupKey);
  }

  function fillList(key) {
    const L = f.chlist;
    L.key = key;
    const chs = channelsIn(key);
    let idx = 0;
    if (app.playing) for (let i = 0; i < chs.length; i++) if (chs[i].uid === app.playing.uid) { idx = i; break; }
    L.hdr.innerHTML = '';
    L.hdr.appendChild(document.createTextNode(groupName(key) + '  '));
    L.hdr.appendChild(el('span', '', '◀ ▶ ' + t('switch group')));
    L.list.setItems(chs, idx);
  }

  function closeList() {
    if (!f.chlist) return;
    root.removeChild(f.chlist.el);
    f.chlist = null;
  }

  function listKey(k) {
    const L = f.chlist;
    if (k === 'up') L.list.move(-1);
    else if (k === 'down') L.list.move(1);
    else if (k === 'chup') L.list.move(-10);
    else if (k === 'chdown') L.list.move(10);
    else if (k === 'left' || k === 'right') {
      const keys = groupKeys();
      let i = keys.indexOf(L.key);
      i = (i + (k === 'left' ? -1 : 1) + keys.length) % keys.length;
      fillList(keys[i]);
    } else if (k === 'ok') {
      const c = L.list.current();
      if (c) {
        if (L.key !== app.groupKey) app.groupKey = L.key;
        playChannel(c);
        closeList();
        showBanner();
      }
    } else if (k === 'red') {
      const c = L.list.current();
      if (c) { toggleFav(c); L.list.render(); }
    } else if (k === 'back') {
      closeList();
    }
    return true;
  }

  // ------------------------------------------------------------ number entry
  function numberKey(d) {
    f.numBuf = (f.numBuf + d).slice(-4);
    numEl.textContent = f.numBuf;
    numEl.className = 'numentry show';
    clearTimeout(f.numTimer);
    f.numTimer = setTimeout(function () {
      const c = findByNumber(parseInt(f.numBuf, 10));
      f.numBuf = '';
      numEl.className = 'numentry';
      if (c) {
        if (channelsIn(app.groupKey).indexOf(c) < 0) app.groupKey = 'all';
        playChannel(c);
        showBanner();
      }
    }, 1500);
  }

  f.onKey = function (k, e) {
    if (f.chlist) return listKey(k);
    switch (k) {
      case 'up': case 'chup': zap(1); showBanner(); break;
      case 'down': case 'chdown': zap(-1); showBanner(); break;
      case 'ok':
        if (app.player.state === 'error') { app.player.retry(); showBanner(); } else openList();
        break;
      case 'left': openList(); break;
      case 'right': case 'info':
        if (banner.className.indexOf('show') >= 0 && !f.bannerLong) showBanner(true);
        else if (banner.className.indexOf('show') >= 0) hideBanner();
        else showBanner(false);
        break;
      case 'longok': openList(); break;
      case 'red': if (app.playing) { toggleFav(app.playing); showBanner(); } break;
      case 'green': app.nav.openSearch(); break;
      case 'yellow': openList(); break;
      case 'blue': app.nav.openSettings(); break;
      case 'prech':
        if (app.prevPlaying) { playChannel(app.prevPlaying); showBanner(); }
        break;
      case 'digit': numberKey(String(e.keyCode >= 96 ? e.keyCode - 96 : e.keyCode - 48)); break;
      case 'playpause': case 'play': case 'pause':
        app.player.togglePause();
        pauseEl.className = 'pausebadge' + (app.player.video.paused ? ' show' : '');
        break;
      case 'stop': app.nav.stop(); pop(f); break;
      case 'back':
        if (banner.className.indexOf('show') >= 0) hideBanner();
        else pop(f);
        break;
      default: return false;
    }
    return true;
  };

  f.onShow = function () {
    app.nav.setVideoMode('full');
    pauseEl.className = 'pausebadge';
    showBanner();
  };
  f.onUncover = function () { app.nav.setVideoMode('full'); };
  f.onHide = function () { closeList(); hideBanner(); };

  onEpgUpdate(function () {
    if (!has(f)) return;
    if (banner.className.indexOf('show') >= 0) renderBanner();
    if (f.chlist) f.chlist.list.render();
  });
  onChange(function (what) {
    if (!has(f) || top() !== f) return;
    if (what === 'fav' && f.chlist) f.chlist.list.render();
  });
  // Show the banner when an error occurs
  app.player.on(function (state) {
    if (has(f) && top() === f && state === 'error') showBanner();
  });

  return f;
}
