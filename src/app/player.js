// Player: tries the TV's built-in playback first and falls back to hls.js/mpegts.js.
import { t } from './i18n';
import { proxied, net } from './net';
import { loadScript } from './util';
import { settings } from './storage';

const IS_TIZEN = /tizen/i.test(navigator.userAgent);
const STALL_MS = 15000;

function kindOf(url) {
  const u = url.split('?')[0].toLowerCase();
  if (/\.m3u8$/.test(u) || /\/m3u8\b/.test(u) || /type=m3u8/.test(url.toLowerCase()) || /output=(hls|m3u8)/i.test(url)) return 'hls';
  if (/\.ts$/.test(u) || /output=ts/i.test(url) || /\.mpegts$/.test(u)) return 'ts';
  if (/\.(mp4|mkv|webm|mov)$/.test(u)) return 'file';
  return 'unknown';
}

let hlsLoaded = null;
let mpegtsLoaded = null;
function needHls() { return hlsLoaded || (hlsLoaded = loadScript('vendor/hls.min.js')); }
function needMpegts() { return mpegtsLoaded || (mpegtsLoaded = loadScript('vendor/mpegts.js')); }

export class Player {
  constructor(video) {
    this.video = video;
    this.lib = null;
    this.token = 0;
    this.listeners = [];
    this.state = 'idle'; // idle | loading | playing | error
    this.message = '';
    this.current = null;
    this.engines = [];
    this.engineIdx = 0;
    this.stallTimer = null;
    this.retries = 0;
    const self = this;
    video.addEventListener('playing', function () { self._playing(); });
    video.addEventListener('timeupdate', function () { if (self.state !== 'playing' && video.currentTime > 0 && !video.paused) self._playing(); });
    video.addEventListener('waiting', function () { if (self.state === 'playing') self._armStall(); });
    video.addEventListener('error', function () { self._fail(t('The video element reported error {code}', { code: video.error ? video.error.code : '' })); });
  }

  on(fn) { this.listeners.push(fn); }
  _emit() { for (let i = 0; i < this.listeners.length; i++) this.listeners[i](this.state, this.message); }

  _engineList(url) {
    const pref = settings.engine;
    const k = kindOf(url);
    if (pref === 'native') return ['native'];
    if (pref === 'hlsjs') return ['hlsjs'];
    if (pref === 'mpegts') return ['mpegts'];
    const canHls = !!this.video.canPlayType('application/vnd.apple.mpegurl');
    if (k === 'hls') return IS_TIZEN || canHls ? ['native', 'hlsjs'] : ['hlsjs', 'native'];
    if (k === 'ts') return IS_TIZEN ? ['native', 'mpegts'] : ['mpegts', 'native'];
    if (k === 'file') return ['native'];
    return IS_TIZEN ? ['native', 'mpegts', 'hlsjs'] : ['hlsjs', 'mpegts', 'native'];
  }

  play(item) {
    // item: { url, ua, title }
    this.stop(true);
    this.current = item;
    this.engines = this._engineList(item.url);
    this.engineIdx = 0;
    this.retries = 0;
    this._start();
  }

  retry() {
    if (!this.current) return;
    const item = this.current;
    this.play(item);
  }

  _start() {
    const token = ++this.token;
    const engine = this.engines[this.engineIdx];
    this.state = 'loading';
    this.message = this.engineIdx > 0 ? t('Retrying…') : t('Connecting…');
    this._emit();
    this._armStall();
    const self = this;
    const url = this.current.url;
    const ua = this.current.ua;
    const video = this.video;

    if (engine === 'native') {
      video.src = url;
      try { video.load(); } catch (e) { /* ignore */ }
      const p = video.play();
      if (p && p.catch) p.catch(function () { /* handled by the error event */ });
      return;
    }
    if (engine === 'hlsjs') {
      needHls().then(function () {
        if (token !== self.token) return;
        const Hls = window.Hls;
        if (!Hls || !Hls.isSupported()) return self._next(t('{lib} is not supported here', { lib: 'hls.js' }));
        const hls = new Hls({
          enableWorker: false,
          lowLatencyMode: false,
          backBufferLength: 30,
          manifestLoadingMaxRetry: 2,
          levelLoadingMaxRetry: 3,
          fragLoadingMaxRetry: 4,
          xhrSetup: net.service ? function (xhr, u) { xhr.open('GET', proxied(u, ua), true); } : undefined
        });
        self.lib = { destroy: function () { hls.destroy(); } };
        hls.on(Hls.Events.ERROR, function (ev, data) {
          if (token !== self.token) return;
          if (data.fatal) {
            if (data.type === Hls.ErrorTypes.MEDIA_ERROR && self.retries < 2) {
              self.retries++;
              hls.recoverMediaError();
            } else {
              self._fail('hls.js: ' + data.details);
            }
          }
        });
        hls.loadSource(url);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, function () {
          const p = video.play();
          if (p && p.catch) p.catch(function () {});
        });
      }, function (e) { self._next(e.message); });
      return;
    }
    if (engine === 'mpegts') {
      needMpegts().then(function () {
        if (token !== self.token) return;
        const m = window.mpegts;
        if (!m || !m.isSupported()) return self._next(t('{lib} is not supported here', { lib: 'mpegts.js' }));
        const pl = m.createPlayer({ type: 'mpegts', isLive: true, url: proxied(url, ua) }, {
          enableWorker: false,
          lazyLoad: false,
          liveBufferLatencyChasing: true,
          liveBufferLatencyMaxLatency: 6,
          liveBufferLatencyMinRemain: 1.5
        });
        self.lib = { destroy: function () { try { pl.pause(); pl.unload(); pl.detachMediaElement(); pl.destroy(); } catch (e) { /* ignore */ } } };
        pl.on(m.Events.ERROR, function (type, detail) {
          if (token !== self.token) return;
          self._fail('mpegts.js: ' + type + ' ' + detail);
        });
        pl.attachMediaElement(video);
        pl.load();
        const p = pl.play();
        if (p && p.catch) p.catch(function () {});
      }, function (e) { self._next(e.message); });
    }
  }

  _armStall() {
    clearTimeout(this.stallTimer);
    const self = this;
    const token = this.token;
    this.stallTimer = setTimeout(function () {
      if (token !== self.token) return;
      if (self.state === 'loading') self._fail(t('No picture after {s} s', { s: STALL_MS / 1000 }));
      else if (self.state === 'playing') self._reconnect();
    }, STALL_MS);
  }

  _playing() {
    if (!this.current) return;
    clearTimeout(this.stallTimer);
    if (this.state !== 'playing') {
      this.state = 'playing';
      this.message = '';
      this.retries = 0;
      this._emit();
    }
  }

  _reconnect() {
    // The stream froze: reload with the same engine
    this._teardown();
    this._start();
  }

  _fail(msg) {
    if (!this.current) return;
    if (this.state === 'playing' && this.retries < 3) {
      this.retries++;
      this._reconnect();
      return;
    }
    this._next(msg);
  }

  _next(msg) {
    if (!this.current) return;
    this._teardown();
    this.engineIdx++;
    if (this.engineIdx < this.engines.length) {
      this._start();
      return;
    }
    clearTimeout(this.stallTimer);
    this.state = 'error';
    this.message = t('The channel could not be played.') + ' ' + (msg || '');
    this._emit();
  }

  _teardown() {
    this.token++;
    if (this.lib) {
      try { this.lib.destroy(); } catch (e) { /* ignore */ }
      this.lib = null;
    }
    const v = this.video;
    try {
      v.pause();
      v.removeAttribute('src');
      v.load();
    } catch (e) { /* ignore */ }
  }

  stop(silent) {
    clearTimeout(this.stallTimer);
    this._teardown();
    this.current = null;
    this.state = 'idle';
    this.message = '';
    if (!silent) this._emit();
  }

  togglePause() {
    const v = this.video;
    if (!this.current) return;
    if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
  }
}
