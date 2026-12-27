// Basic building blocks for the views: a screen stack and a virtualised list.
import { t } from '../i18n';
import { el, clear, clamp } from '../util';

const stack = [];

export function layers() { return document.getElementById('layers'); }

export function push(screen) {
  const prev = stack[stack.length - 1];
  if (prev && prev.onCover) prev.onCover();
  stack.push(screen);
  if (screen.el && !screen.el.parentNode) layers().appendChild(screen.el);
  if (screen.onShow) screen.onShow();
  return screen;
}

export function pop(screen) {
  const i = screen ? stack.indexOf(screen) : stack.length - 1;
  if (i < 0) return;
  const s = stack.splice(i, 1)[0];
  if (s.onHide) s.onHide();
  if (s.el && s.el.parentNode) s.el.parentNode.removeChild(s.el);
  const top = stack[stack.length - 1];
  if (top && top.onUncover && i === stack.length) top.onUncover();
}

export function top() { return stack[stack.length - 1]; }
export function has(screen) { return stack.indexOf(screen) >= 0; }

// Removes everything above the given screen
export function popTo(screen) {
  while (stack.length && top() !== screen) pop();
}

export function resetStack() {
  while (stack.length) pop();
}

export function dispatchKey(name, e) {
  for (let i = stack.length - 1; i >= 0; i--) {
    const s = stack[i];
    if (s.onKey && s.onKey(name, e) !== false) return true;
    if (s.modal !== false) return true; // modal screens don't let keys through
  }
  return false;
}

// Virtualised list: draws only the visible rows.
export class VList {
  constructor(opts) {
    this.itemHeight = opts.itemHeight;
    this.height = opts.height;
    this.renderItem = opts.render;
    this.items = [];
    this.focus = 0;
    this.topIdx = 0;
    this.focused = true;
    this.el = el('div', 'vlist');
    this.el.style.left = (opts.left || 0) + 'px';
    this.el.style.top = (opts.top || 0) + 'px';
    this.el.style.width = (opts.width || 600) + 'px';
    this.el.style.height = this.height + 'px';
    this.skip = opts.skip || null; // function(item) -> true if the row cannot be focused
  }

  get rows() { return Math.floor(this.height / this.itemHeight); }

  setItems(items, focus) {
    this.items = items || [];
    this.focus = clamp(focus === undefined ? this.focus : focus, 0, Math.max(0, this.items.length - 1));
    if (this.skip && this.items.length && this.skip(this.items[this.focus])) this.move(1, true);
    this._scroll(true);
    this.render();
  }

  current() { return this.items[this.focus]; }

  move(d, silent) {
    if (!this.items.length) return false;
    let f = this.focus;
    const n = this.items.length;
    for (let tries = 0; tries < n; tries++) {
      f = f + d;
      if (f < 0 || f >= n) {
        if (Math.abs(d) > 1) { f = clamp(f, 0, n - 1); } else return false;
      }
      if (!this.skip || !this.skip(this.items[f])) break;
      if (Math.abs(d) > 1) d = d > 0 ? 1 : -1;
    }
    if (f === this.focus) return false;
    this.focus = f;
    this._scroll(false);
    if (!silent) this.render();
    return true;
  }

  _scroll(center) {
    const rows = this.rows;
    if (center) {
      this.topIdx = clamp(this.focus - Math.floor(rows / 2), 0, Math.max(0, this.items.length - rows));
      return;
    }
    if (this.focus < this.topIdx + 1) this.topIdx = Math.max(0, this.focus - 1);
    if (this.focus > this.topIdx + rows - 2) this.topIdx = Math.min(Math.max(0, this.items.length - rows), this.focus - rows + 2);
  }

  render() {
    clear(this.el);
    const rows = this.rows + 1;
    for (let i = this.topIdx; i < Math.min(this.items.length, this.topIdx + rows); i++) {
      const node = this.renderItem(this.items[i], i, this.focused && i === this.focus);
      node.classList.add('vitem');
      node.style.top = (i - this.topIdx) * this.itemHeight + 'px';
      this.el.appendChild(node);
    }
  }
}

// A simple confirmation dialog. Returns the index of the chosen option (or -1 on Back).
export function dialog(title, text, buttons) {
  return new Promise(function (resolve) {
    const back = el('div', 'dlg-back');
    const box = el('div', 'dlg');
    box.appendChild(el('h2', '', title));
    if (text) box.appendChild(el('p', '', text));
    const btns = el('div', 'btns');
    const nodes = (buttons || [t('OK')]).map(function (b) { const n = el('div', 'btn', b); btns.appendChild(n); return n; });
    box.appendChild(btns);
    back.appendChild(box);
    let f = 0;
    function draw() { nodes.forEach(function (n, i) { n.className = 'btn' + (i === f ? ' focus' : ''); }); }
    draw();
    const scr = {
      el: back,
      onKey: function (k) {
        if (k === 'left') { f = Math.max(0, f - 1); draw(); } else if (k === 'right') { f = Math.min(nodes.length - 1, f + 1); draw(); } else if (k === 'ok') { pop(scr); resolve(f); } else if (k === 'back') { pop(scr); resolve(-1); }
        return true;
      }
    };
    push(scr);
  });
}

// Menu in a dialog (e.g. channel menu). items: [{label, action}]
export function menuDialog(title, items) {
  return new Promise(function (resolve) {
    const back = el('div', 'dlg-back');
    const box = el('div', 'dlg');
    box.appendChild(el('h2', '', title));
    const holder = el('div', 'mlist');
    holder.style.position = 'relative';
    holder.style.height = Math.min(items.length, 7) * 72 + 'px';
    box.appendChild(holder);
    back.appendChild(box);
    const list = new VList({
      itemHeight: 72,
      height: Math.min(items.length, 7) * 72,
      width: 888,
      render: function (it, i, f) {
        const n = el('div', 'mitem' + (f ? ' focus' : '') + (it.danger ? ' danger' : ''));
        n.appendChild(el('div', 'l', it.label));
        return n;
      }
    });
    holder.appendChild(list.el);
    list.setItems(items, 0);
    const scr = {
      el: back,
      onKey: function (k) {
        if (k === 'up') list.move(-1);
        else if (k === 'down') list.move(1);
        else if (k === 'ok') { const it = list.current(); if (it && it.action) it.action(); pop(scr); resolve(it); } else if (k === 'back') { pop(scr); resolve(null); }
        return true;
      }
    };
    push(scr);
  });
}
