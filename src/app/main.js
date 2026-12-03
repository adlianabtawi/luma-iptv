// Luma IPTV – startpunkt.
import { $, el, toast } from './util';
import { keyName } from './keys';
import { detectService, net, serviceJson } from './net';
import { settings, save } from './storage';
import { Player } from './player';
import { app, loadActive, lastChannel, playChannel, stopPlayback, onChange } from './state';
import { loadEpg, epg } from './epg';
import { push, pop, top, has, popTo, resetStack, dispatchKey, dialog } from './ui/core';
import { createGuide } from './ui/guide';
import { createFullscreen } from './ui/fullscreen';
import { openSettings, openSearch, welcomeScreen, addPlaylist } from './ui/screens';

let guide = null;
let full = null;
let welcome = null;

// ------------------------------------------------------------ Skalning till skärmen
function fit() {
  const stage = $('#stage');
  const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  const x = (window.innerWidth - 1920 * s) / 2;
  const y = (window.innerHeight - 1080 * s) / 2;
  const t = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
  stage.style.webkitTransform = t;
  stage.style.transform = t;
}

// ------------------------------------------------------------ Video
function setVideoMode(mode) {
  $('#stage').className = 'vmode-' + mode;
}

function updateVStatus(state, msg) {
  const vs = $('#vstatus');
  vs.className = state === 'loading' ? 'loading' : state === 'error' ? 'error' : '';
  $('.msg', vs).textContent = msg || '';
}

// ------------------------------------------------------------ Navigering
function loadingScreen(text) {
  const root = el('div', 'loading-screen');
  root.appendChild(el('div', 'spinner'));
  root.appendChild(el('div', 't', text));
  return { el: root, onKey: function (k) { if (k === 'back') app.nav.exit(); return true; }, onShow: function () { setVideoMode('hidden'); } };
}

async function reload(force) {
  resetStack();
  stopPlayback();
  guide = null;
  const ld = push(loadingScreen(force ? 'Uppdaterar spellistan…' : 'Laddar spellistan…'));
  const ok = await loadActive(force);
  pop(ld);
  if (!ok) {
    welcome = welcomeScreen();
    push(welcome);
    return;
  }
  welcome = null;
  guide = createGuide();
  push(guide);
  const last = lastChannel() || (app.model.channels[0] || null);
  if (last && settings.autoplay !== 'off') {
    playChannel(last);
    if (settings.autoplay === 'fullscreen') openFullscreen();
  }
}

function openFullscreen() {
  if (!full) full = createFullscreen();
  if (has(full)) { popTo(full); return; }
  if (guide) popTo(guide);
  push(full);
}

function exit() {
  dialog('Avsluta Luma IPTV?', '', ['Avsluta', 'Avbryt']).then(function (i) {
    if (i !== 0) return;
    stopPlayback();
    try { window.tizen.application.getCurrentApplication().exit(); return; } catch (e) { /* inte tillgängligt i TizenBrew */ }
    if (window.history.length > 1) window.history.back();
    else toast('Tryck på EXIT eller HOME på fjärrkontrollen');
  });
}

app.nav = {
  setVideoMode: setVideoMode,
  openFullscreen: openFullscreen,
  openSettings: openSettings,
  openSearch: openSearch,
  reload: reload,
  exit: exit,
  stop: function () { stopPlayback(); }
};

// ------------------------------------------------------------ Tangenter (med långt tryck på OK)
let okDown = false;
let okTimer = null;
let okLong = false;

function onKeyDown(e) {
  const name = keyName(e);
  const active = document.activeElement;
  if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {
    // Inmatningsfältet tar hand om tangenterna själv
    return;
  }
  if (!name) return;
  e.preventDefault();
  if (name === 'ok') {
    if (okDown) return; // automatisk upprepning
    okDown = true;
    okLong = false;
    clearTimeout(okTimer);
    okTimer = setTimeout(function () {
      okLong = true;
      dispatchKey('longok', e);
    }, 650);
    return;
  }
  dispatchKey(name, e);
}

function onKeyUp(e) {
  if (keyName(e) !== 'ok') return;
  const active = document.activeElement;
  if (active && active.tagName === 'INPUT') { okDown = false; clearTimeout(okTimer); return; }
  e.preventDefault();
  clearTimeout(okTimer);
  if (okDown && !okLong) dispatchKey('ok', e);
  okDown = false;
}

// ------------------------------------------------------------ Spellistor från mobilen
let inboxBusy = false;
function pollInbox() {
  if (!net.service || inboxBusy) return;
  inboxBusy = true;
  serviceJson('/inbox?since=' + (settings.inboxSeen || 0)).then(function (r) {
    inboxBusy = false;
    const items = (r && r.items) || [];
    if (!items.length) return;
    let last = null;
    items.forEach(function (it) {
      settings.inboxSeen = Math.max(settings.inboxSeen || 0, it.id);
      last = addPlaylist(it, true);
    });
    save();
    toast('Spellista mottagen från mobilen: ' + last.name, 4000);
    reload(true);
  }, function () { inboxBusy = false; });
}

// Om tjänsten inte hann starta vid uppstart: leta vidare i bakgrunden
function watchService() {
  setInterval(function () {
    if (net.service) return;
    detectService(0).then(function (ok) {
      if (!ok) return;
      if (welcome && has(welcome)) welcome.refresh();
      if (app.model && (epg.state === 'error' || epg.state === 'idle')) loadEpg(app.model, false);
    });
  }, 5000);
}

// ------------------------------------------------------------ Start
async function boot() {
  fit();
  window.addEventListener('resize', fit);
  document.addEventListener('keydown', onKeyDown, true);
  document.addEventListener('keyup', onKeyUp, true);

  app.player = new Player($('#video'));
  app.player.on(updateVStatus);
  net.ua = settings.ua || '';

  const ld = push(loadingScreen('Startar…'));
  await detectService(settings.playlists.length ? 6000 : 4000);
  pop(ld);
  watchService();
  setInterval(pollInbox, 3000);

  if (!settings.playlists.length) {
    welcome = welcomeScreen();
    push(welcome);
    return;
  }
  reload(false);
}

onChange(function () { /* plats för framtida globala reaktioner */ });

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
