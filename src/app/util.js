// Små hjälpfunktioner. Skrivet för att fungera i gamla Tizen-webbläsare (Chromium 47+).

export function $(sel, root) { return (root || document).querySelector(sel); }

export function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined && text !== null) e.textContent = text;
  return e;
}

export function clear(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

export function pad2(n) { return n < 10 ? '0' + n : '' + n; }

export function hhmm(ms) {
  const d = new Date(ms);
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}

const DAYS = ['sön', 'mån', 'tis', 'ons', 'tor', 'fre', 'lör'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

export function dayLabel(ms) {
  const d = new Date(ms);
  const today = new Date();
  const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const d0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = Math.round((d0 - t0) / 86400000);
  if (diff === 0) return 'Idag';
  if (diff === 1) return 'Imorgon';
  if (diff === -1) return 'Igår';
  return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
}

export function fullDate(ms) {
  const d = new Date(ms);
  return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
}

export function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function hashStr(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export function fold(s) {
  return String(s || '').toLowerCase()
    .replace(/[åä]/g, 'a').replace(/[ö]/g, 'o').replace(/[éèê]/g, 'e').replace(/[ü]/g, 'u');
}

export function debounce(fn, ms) {
  let t = null;
  return function () {
    const args = arguments;
    const self = this;
    clearTimeout(t);
    t = setTimeout(function () { fn.apply(self, args); }, ms);
  };
}

export function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

export function loadScript(src) {
  return new Promise(function (resolve, reject) {
    const s = document.createElement('script');
    s.src = src;
    s.onload = function () { resolve(); };
    s.onerror = function () { reject(new Error('Kunde inte ladda ' + src)); };
    document.head.appendChild(s);
  });
}

export function logoImg(src, cls) {
  const img = el('img', cls);
  if (src) {
    img.onerror = function () { img.style.visibility = 'hidden'; };
    img.src = src;
  } else {
    img.style.visibility = 'hidden';
  }
  return img;
}

let toastTimer = null;
export function toast(msg, ms) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.className = ''; }, ms || 3000);
}
