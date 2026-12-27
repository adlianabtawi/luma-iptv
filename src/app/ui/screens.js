// Menus, forms, search and the welcome screen.
import { t, LANGUAGES, getLang, setLang } from '../i18n';
import { el, clear, logoImg, hhmm, fullDate, uid, toast } from '../util';
import { VList, push, pop, top, dialog, menuDialog } from './core';
import { app, search, playChannel, loadActive, channelsIn, displayGroup, clearRecent, recentOn, setRecentEnabled, onChange, allGroups, renameGroup, moveGroup, resetGroupOrder, setGroupHidden, setChannelHidden, isHiddenChannel } from '../state';
import { settings, save, listFor, cacheDel } from '../storage';
import { epg, loadEpg, nowNext } from '../epg';
import { net } from '../net';
import qrcode from 'qrcode-generator';

// ------------------------------------------------------------ Menu (settings etc.)
// items(): [{type:'head', label} | {label, value(), arrows, action(dir), help, danger}]
export function menuScreen(title, itemsFn, crumb) {
  const root = el('div', 'screen');
  if (crumb) root.appendChild(el('div', 'crumb', crumb));
  root.appendChild(el('h1', '', title));
  const help = el('div', 'mhelp');
  root.appendChild(help);
  const list = new VList({
    itemHeight: 80,
    height: 800,
    top: 170,
    left: 100,
    width: 1060,
    skip: function (it) { return it.type === 'head'; },
    render: function (it, i, f) {
      const n = el('div', 'mitem' + (it.type === 'head' ? ' head' : '') + (f ? ' focus' : '') + (it.danger ? ' danger' : ''));
      n.appendChild(el('div', 'l ellipsis', it.label));
      if (it.value) {
        const v = el('div', 'v ellipsis' + (it.arrows ? ' arrows' : ''));
        v.appendChild(el('span', 'vt', String(it.value())));
        n.appendChild(v);
      }
      return n;
    }
  });
  root.appendChild(list.el);

  const scr = {
    el: root,
    refresh: function (keepFocus) {
      const items = itemsFn();
      list.setItems(items, keepFocus === false ? 0 : list.focus);
      const cur = list.current();
      help.textContent = (cur && cur.help) || '';
    },
    onKey: function (k) {
      const cur = list.current();
      if (k === 'up') list.move(-1);
      else if (k === 'down') list.move(1);
      else if (k === 'chup') list.move(-8);
      else if (k === 'chdown') list.move(8);
      else if ((k === 'left' || k === 'right') && cur && cur.arrows) { cur.action(k === 'left' ? -1 : 1); scr.refresh(); } else if (k === 'ok' && cur && cur.action) { cur.action(cur.arrows ? 1 : 0); if (scr.alive) scr.refresh(); } else if (k === 'back') pop(scr);
      const c2 = list.current();
      help.textContent = (c2 && c2.help) || '';
      return true;
    },
    onShow: function () { scr.alive = true; app.nav.setVideoMode('hidden'); scr.refresh(false); },
    // refresh values that change after a confirmation dialog
    onUncover: function () { app.nav.setVideoMode('hidden'); scr.refresh(); },
    onHide: function () { scr.alive = false; }
  };
  onChange(function () { if (scr.alive && top() === scr) scr.refresh(); });
  return scr;
}

function cycle(arr, cur, dir) {
  let i = arr.indexOf(cur);
  if (i < 0) i = 0;
  return arr[(i + dir + arr.length) % arr.length];
}

// ------------------------------------------------------------ Form
// fields: [{key, label, type:'text'|'choice', options:[[value,label]], show(values)->bool, placeholder}]
export function formScreen(title, fields, values, onSave, crumb) {
  const root = el('div', 'screen');
  if (crumb) root.appendChild(el('div', 'crumb', crumb));
  root.appendChild(el('h1', '', title));
  const body = el('div');
  body.style.position = 'absolute';
  body.style.left = '100px';
  body.style.top = '170px';
  body.style.width = '1100px';
  root.appendChild(body);
  const help = el('div', 'mhelp');
  root.appendChild(help);

  let focus = 0;
  let rows = [];
  let editing = null;

  function visible() {
    return fields.filter(function (f) { return !f.show || f.show(values); });
  }

  function build() {
    clear(body);
    rows = [];
    visible().forEach(function (f) {
      const r = el('div', 'frow');
      r.appendChild(el('label', '', f.label));
      if (f.type === 'choice') {
        const opts = el('div', 'opts');
        f.options.forEach(function (o) { opts.appendChild(el('span', values[f.key] === o[0] ? 'on' : '', o[1])); });
        r.appendChild(opts);
      } else {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.setAttribute('dir', 'auto');
        inp.value = values[f.key] || '';
        inp.placeholder = f.placeholder || '';
        inp.setAttribute('autocomplete', 'off');
        inp.setAttribute('autocapitalize', 'off');
        inp.setAttribute('spellcheck', 'false');
        inp.addEventListener('blur', function () { values[f.key] = inp.value.trim(); stopEdit(); });
        inp.addEventListener('keydown', function (e) {
          if (e.keyCode === 13 || e.keyCode === 65376) { e.preventDefault(); e.stopPropagation(); inp.blur(); }
          else if (e.keyCode === 65385 || e.keyCode === 10009 || e.keyCode === 27) { e.preventDefault(); e.stopPropagation(); inp.blur(); }
          else if (e.keyCode === 38 || e.keyCode === 40) { e.preventDefault(); e.stopPropagation(); inp.blur(); move(e.keyCode === 38 ? -1 : 1); }
        });
        r.appendChild(inp);
        r.input = inp;
      }
      r.field = f;
      body.appendChild(r);
      rows.push(r);
    });
    const btns = el('div');
    const save = el('div', 'fbtn', t('Save'));
    const cancel = el('div', 'fbtn', t('Cancel'));
    btns.appendChild(save);
    btns.appendChild(cancel);
    body.appendChild(btns);
    rows.push(save);
    rows.push(cancel);
    save.isSave = true;
    cancel.isCancel = true;
    focus = Math.min(focus, rows.length - 1);
    draw();
  }

  function draw() {
    rows.forEach(function (r, i) {
      const base = r.field ? 'frow' : 'fbtn';
      r.className = base + (i === focus ? ' focus' : '') + (r === editing ? ' editing' : '');
    });
    const r = rows[focus];
    help.textContent = r && r.field ? (r.field.help || (r.field.type === 'text' ? t('Press OK to type.') : t('Choose with left/right.'))) : '';
  }

  function stopEdit() {
    editing = null;
    draw();
  }

  function move(d) {
    let f = focus + d;
    // Move between the buttons with left/right, up/down moves between rows
    if (d > 0 && rows[focus] && rows[focus].isSave) f = focus + 2;
    if (d < 0 && rows[focus] && rows[focus].isCancel) f = focus - 2;
    focus = Math.max(0, Math.min(rows.length - 1, f));
    draw();
  }

  const scr = {
    el: root,
    onKey: function (k) {
      if (editing) return true; // the input field handles the keys
      const r = rows[focus];
      if (k === 'up') move(-1);
      else if (k === 'down') move(1);
      else if (k === 'left' || k === 'right') {
        if (r.field && r.field.type === 'choice') {
          const vals = r.field.options.map(function (o) { return o[0]; });
          values[r.field.key] = cycle(vals, values[r.field.key], k === 'left' ? -1 : 1);
          build();
        } else if (r.isSave && k === 'right') { focus++; draw(); } else if (r.isCancel && k === 'left') { focus--; draw(); }
      } else if (k === 'ok') {
        if (r.isSave) {
          const err = onSave(values);
          if (err) toast(err, 4000); else pop(scr);
        } else if (r.isCancel) pop(scr);
        else if (r.field.type === 'choice') {
          const vals = r.field.options.map(function (o) { return o[0]; });
          values[r.field.key] = cycle(vals, values[r.field.key], 1);
          build();
        } else {
          editing = r;
          draw();
          r.input.focus();
          try { r.input.setSelectionRange(r.input.value.length, r.input.value.length); } catch (e) { /* ignore */ }
        }
      } else if (k === 'back') pop(scr);
      return true;
    },
    onShow: function () { app.nav.setVideoMode('hidden'); build(); },
    onUncover: function () { app.nav.setVideoMode('hidden'); }
  };
  return scr;
}

// ------------------------------------------------------------ Playlists
const PL_FIELDS = [
  { key: 'type', label: t('Type'), type: 'choice', options: [['m3u', t('M3U link')], ['xtream', 'Xtream Codes']] },
  { key: 'name', label: t('Name'), type: 'text', placeholder: t('My playlist') },
  { key: 'url', label: t('M3U URL'), type: 'text', placeholder: 'http://…/playlist.m3u', show: function (v) { return v.type === 'm3u'; } },
  { key: 'server', label: 'Server', type: 'text', placeholder: 'http://server.com:8080', show: function (v) { return v.type === 'xtream'; } },
  { key: 'user', label: t('Username'), type: 'text', show: function (v) { return v.type === 'xtream'; } },
  { key: 'pass', label: t('Password'), type: 'text', show: function (v) { return v.type === 'xtream'; } },
  { key: 'epg', label: t('EPG URL (optional)'), type: 'text', placeholder: t('Leave empty to use the playlist’s own'), help: t('XMLTV URL (.xml or .xml.gz). Separate several URLs with commas. Leave empty to use the URL in the playlist or the Xtream server’s EPG.') }
];

function validate(v) {
  if (v.type === 'm3u') {
    if (!/^https?:\/\//i.test(v.url || '')) return t('The M3U URL must start with http:// or https://');
  } else {
    if (!v.server) return t('Enter the server address');
    if (!v.user) return t('Enter the username');
  }
  return '';
}

export function addPlaylist(data, activate) {
  // Same playlist sent twice? Update the existing one instead of adding a duplicate.
  for (let i = 0; i < settings.playlists.length; i++) {
    const p = settings.playlists[i];
    const same = data.type === 'xtream'
      ? p.type === 'xtream' && p.server === (data.server || '') && p.user === (data.user || '')
      : p.type === 'm3u' && p.url === (data.url || '');
    if (same) {
      if (data.name) p.name = data.name;
      if (data.pass) p.pass = data.pass;
      if (data.epg) p.epg = data.epg;
      if (activate) settings.activeId = p.id;
      save();
      cacheDel('pl:' + p.id);
      return p;
    }
  }
  const def = {
    id: uid(),
    type: data.type === 'xtream' ? 'xtream' : 'm3u',
    name: data.name || (data.type === 'xtream' ? 'Xtream' : t('Playlist')) + ' ' + (settings.playlists.length + 1),
    url: data.url || '',
    server: data.server || '',
    user: data.user || '',
    pass: data.pass || '',
    epg: data.epg || '',
    updatedAt: 0
  };
  settings.playlists.push(def);
  if (activate || settings.playlists.length === 1) settings.activeId = def.id;
  save();
  return def;
}

export function openPlaylistForm(def, type) {
  const values = def ? JSON.parse(JSON.stringify(def)) : { type: type || 'm3u', name: '', url: '', server: '', user: '', pass: '', epg: '' };
  push(formScreen(def ? t('Edit playlist') : t('Add playlist'), PL_FIELDS, values, function (v) {
    const err = validate(v);
    if (err) return err;
    if (def) {
      ['type', 'name', 'url', 'server', 'user', 'pass', 'epg'].forEach(function (k) { def[k] = v[k] || ''; });
      save();
      cacheDel('pl:' + def.id);
      if (settings.activeId === def.id) app.nav.reload(true);
    } else {
      addPlaylist(v, true);
      app.nav.reload(true);
    }
    return '';
  }, t('Settings')));
}

function playlistMenu(def) {
  const active = settings.activeId === def.id;
  menuDialog(def.name, [
    !active && { label: t('Use this playlist'), action: function () { settings.activeId = def.id; save(); app.nav.reload(false); } },
    { label: t('Refresh now'), action: function () { if (!active) { settings.activeId = def.id; save(); } app.nav.reload(true); } },
    { label: t('Edit'), action: function () { openPlaylistForm(def); } },
    { label: t('Delete'), danger: true, action: function () {
      dialog(t('Delete {name}?', { name: def.name }), t('Favorites and history for this playlist are deleted too.'), [t('Delete'), t('Cancel')]).then(function (i) {
        if (i !== 0) return;
        settings.playlists = settings.playlists.filter(function (p) { return p.id !== def.id; });
        delete settings.favorites[def.id];
        delete settings.recent[def.id];
        delete settings.lastChannel[def.id];
        delete settings.hiddenGroups[def.id];
        delete settings.groupEdits[def.id];
        cacheDel('pl:' + def.id);
        if (active) settings.activeId = settings.playlists.length ? settings.playlists[0].id : '';
        save();
        if (active) app.nav.reload(false);
      });
    } }
  ].filter(Boolean));
}

// ------------------------------------------------------------ Mobilen / QR
export function lanUrl() {
  return net.info && net.info.lanOk && net.info.lan && net.info.lan[0] ? net.info.lan[0] : '';
}

export function qrSvg(text) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  return qr.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
}

export function phoneBox() {
  const box = el('div', 'qrbox');
  const url = lanUrl();
  box.appendChild(el('h3', '', t('Add from your phone')));
  if (url) {
    box.appendChild(el('p', '', t('Scan the code with your phone (on the same Wi-Fi as the TV) and paste your playlist there.')));
    const q = el('div', 'qr');
    q.innerHTML = qrSvg(url);
    box.appendChild(q);
    box.appendChild(el('div', 'url', url));
  } else {
    box.className = 'qrbox off';
    box.appendChild(el('p', '', net.service ? t('The phone page could not be started on the TV. Use the remote instead.') : t('The Luma service on the TV is not running, so the phone page is not available. Restart the app from TizenBrew.')));
  }
  return box;
}

function phoneDialog() {
  const back = el('div', 'dlg-back');
  const box = phoneBox();
  box.style.left = '630px';
  box.style.top = '150px';
  back.appendChild(box);
  const scr = { el: back, onKey: function (k) { if (k === 'back' || k === 'ok') pop(scr); return true; } };
  push(scr);
}

// ------------------------------------------------------------ Settings
const ENGINES = [['auto', t('Automatic')], ['native', t('TV built-in')], ['hlsjs', 'HLS.js'], ['mpegts', 'mpegts.js']];
const AUTOPLAY = [['preview', t('Preview')], ['fullscreen', t('Full screen')], ['off', t('None')]];
function labelOf(arr, v) { for (let i = 0; i < arr.length; i++) if (arr[i][0] === v) return arr[i][1]; return arr[0][1]; }

function textSetting(title, key, help, after) {
  const values = {};
  values[key] = settings[key] || '';
  push(formScreen(title, [{ key: key, label: title, type: 'text', help: help }], values, function (v) {
    settings[key] = v[key] || '';
    save();
    if (after) after();
    return '';
  }, t('Settings')));
}

function epgStatusText() {
  if (epg.state === 'loading') return t('Loading…') + (epg.info && epg.info.bytes ? ' (' + Math.round(epg.info.bytes / 1048576) + ' MB)' : '');
  if (epg.state === 'ready') return (epg.info && epg.info.programmes ? t('{n} programmes', { n: epg.info.programmes }) : t('Ready'));
  if (epg.state === 'error') return t('Error: {error}', { error: epg.error });
  if (epg.state === 'none') return t('No source');
  return '–';
}

// ------------------------------------------------------------ Redigera groups
function findGroup(orig) {
  const gs = allGroups();
  for (let i = 0; i < gs.length; i++) if (gs[i].orig === orig) return gs[i];
  return null;
}

export function renameGroupForm(orig) {
  const g = findGroup(orig);
  if (!g) return;
  const values = { name: g.name };
  push(formScreen(t('Rename group'), [{ key: 'name', label: t('New name'), type: 'text', placeholder: orig,
    help: t('Original name: {name}. Leave empty to go back to the original name.', { name: orig }) }], values, function (v) {
    renameGroup(orig, v.name);
    toast(t('The group is now called {name}', { name: v.name || orig }));
    return '';
  }, t('Edit groups')));
}

// Channels in a group: show or remove (hide) each one
export function channelEditor(orig) {
  push(menuScreen(t('Channels in {group}', { group: (findGroup(orig) || {}).name || orig }), function () {
    const g = findGroup(orig);
    if (!g) return [];
    const items = [{ type: 'head', label: t('{n} of {total} channels shown', { n: g.channels.length, total: g.all.length }) }];
    g.all.forEach(function (c) {
      items.push({
        label: (settings.showNumbers ? c.num + '   ' : '') + c.name,
        value: function () { return isHiddenChannel(c) ? t('Removed') : t('Shown'); },
        help: t('OK to remove the channel from the group or put it back.'),
        action: function () { setChannelHidden(c, !isHiddenChannel(c)); }
      });
    });
    return items;
  }, t('Edit groups')));
}

export function groupMenu(orig, onMove) {
  const g = findGroup(orig);
  if (!g) return;
  const items = [
    { label: t('Rename'), action: function () { renameGroupForm(orig); } },
    { label: t('Remove or restore channels'), action: function () { channelEditor(orig); } },
    onMove && { label: t('Move group'), action: onMove },
    { label: g.hidden ? t('Show group again') : t('Hide group'), danger: !g.hidden, action: function () { setGroupHidden(orig, !g.hidden); } }
  ];
  if (g.name !== orig) items.splice(1, 0, { label: t('Restore original name ({name})', { name: orig }), action: function () { renameGroup(orig, ''); } });
  return menuDialog(g.name, items.filter(Boolean));
}

// List of all groups. OK = menu; in move mode up/down moves the group.
export function openGroupEditor(startOrig, startMoving) {
  const root = el('div', 'screen');
  root.appendChild(el('div', 'crumb', t('Settings')));
  root.appendChild(el('h1', '', t('Edit groups')));
  const help = el('div', 'mhelp');
  root.appendChild(help);
  let moving = startMoving ? startOrig : null;
  const list = new VList({
    itemHeight: 80,
    height: 800,
    top: 170,
    left: 100,
    width: 1060,
    skip: function (it) { return it.type === 'head'; },
    render: function (it, i, f) {
      const n = el('div', 'mitem' + (it.type === 'head' ? ' head' : '') + (f ? ' focus' : '') + (moving && it.orig === moving ? ' moving' : ''));
      if (it.type === 'head') { n.appendChild(el('div', 'l', it.label)); return n; }
      if (it.reset) { n.appendChild(el('div', 'l', it.label)); return n; }
      n.appendChild(el('div', 'l ellipsis', (moving === it.orig ? '⇅  ' : '') + it.g.name + (it.g.name !== it.orig ? '   (' + it.orig + ')' : '')));
      const hiddenCount = it.g.all.length - it.g.channels.length;
      n.appendChild(el('div', 'v', it.g.hidden ? t('Hidden') : t('{n} channels', { n: it.g.channels.length }) + (hiddenCount ? ' · ' + t('{n} removed', { n: hiddenCount }) : '')));
      return n;
    }
  });
  root.appendChild(list.el);

  function items() {
    const out = [{ type: 'head', label: t('Groups') }];
    allGroups().forEach(function (g) { out.push({ orig: g.orig, g: g }); });
    out.push({ type: 'head', label: t('Other') });
    out.push({ reset: true, label: t('Restore original order') });
    return out;
  }

  function refresh(focusOrig) {
    const its = items();
    let f = list.focus;
    if (focusOrig) for (let i = 0; i < its.length; i++) if (its[i].orig === focusOrig) f = i;
    list.setItems(its, f);
    help.textContent = moving
      ? t('Move the group with up/down. Press OK or Back when you are done.')
      : t('OK to rename, remove channels, move or hide the group. The order and names apply to the guide and the channel list.');
  }

  const scr = {
    el: root,
    onKey: function (k) {
      const cur = list.current();
      if (moving) {
        if (k === 'up' || k === 'down') { if (moveGroup(moving, k === 'up' ? -1 : 1)) refresh(moving); } else if (k === 'ok' || k === 'back') { const m = moving; moving = null; refresh(m); toast(t('The order has been saved')); }
        return true;
      }
      if (k === 'up') list.move(-1);
      else if (k === 'down') list.move(1);
      else if (k === 'chup') list.move(-8);
      else if (k === 'chdown') list.move(8);
      else if (k === 'ok' && cur) {
        if (cur.reset) {
          dialog(t('Restore the order?'), t('The groups are sorted as in the playlist. Names and removed channels are kept.'), [t('Restore'), t('Cancel')]).then(function (i) { if (i === 0) { resetGroupOrder(); refresh(); } });
        } else if (cur.orig) {
          const orig = cur.orig;
          groupMenu(orig, function () { moving = orig; refresh(orig); });
        }
      } else if (k === 'back') pop(scr);
      return true;
    },
    onShow: function () { app.nav.setVideoMode('hidden'); refresh(startOrig); },
    onUncover: function () { app.nav.setVideoMode('hidden'); refresh(); }
  };
  push(scr);
}

export function openSettings() {
  push(menuScreen(t('Settings'), function () {
    const items = [{ type: 'head', label: t('Playlists') }];
    settings.playlists.forEach(function (def) {
      const active = settings.activeId === def.id;
      items.push({
        label: (active ? '● ' : '○ ') + def.name,
        value: function () {
          let s = def.type === 'xtream' ? 'Xtream' : 'M3U';
          if (active && app.model) s += ' · ' + t('{n} channels', { n: app.model.channels.length });
          if (def.updatedAt) s += ' · ' + fullDate(def.updatedAt) + ' ' + hhmm(def.updatedAt);
          return s;
        },
        help: active ? t('The playlist in use. OK to refresh, edit or delete.') : t('OK to switch to this playlist.'),
        action: function () { playlistMenu(def); }
      });
    });
    items.push({ label: '+ ' + t('Add playlist'), action: function () { openPlaylistForm(null); }, help: t('M3U link or Xtream Codes account.') });
    items.push({ label: '+ ' + t('Add from your phone'), action: phoneDialog, help: t('Shows a QR code. Fill in the details on your phone instead of with the remote.') });

    items.push({ type: 'head', label: t('TV guide (EPG)') });
    items.push({ label: t('Status'), value: epgStatusText, help: t('OK to reload the TV guide now.'), action: function () { if (app.model) { loadEpg(app.model, true); toast(t('Reloading the TV guide')); } } });
    items.push({ label: t('Time shift'), arrows: true, value: function () { return (settings.epgOffset > 0 ? '+' : '') + settings.epgOffset + ' h'; },
      help: t('If the programme times are wrong, you can shift them here.'),
      action: function (d) { settings.epgOffset = Math.max(-12, Math.min(12, settings.epgOffset + (d || 1))); save(); epg.cache = {}; } });
    items.push({ label: t('Days ahead'), arrows: true, value: function () { return settings.epgDays === 1 ? t('1 day') : t('{n} days', { n: settings.epgDays }); },
      help: t('More days use more memory on the TV. Start with 2.'),
      action: function (d) { settings.epgDays = Math.max(1, Math.min(7, settings.epgDays + (d || 1))); save(); } });

    items.push({ type: 'head', label: t('Playback') });
    items.push({ label: t('Player engine'), arrows: true, value: function () { return labelOf(ENGINES, settings.engine); },
      help: t('Automatic tries the TV’s built-in player first and switches to HLS.js or mpegts.js if the channel does not start.'),
      action: function (d) { settings.engine = cycle(ENGINES.map(function (e) { return e[0]; }), settings.engine, d || 1); save(); } });
    items.push({ label: t('Xtream format'), arrows: true, value: function () { return settings.xtreamFormat === 'ts' ? 'MPEG-TS (.ts)' : 'HLS (.m3u8)'; },
      help: t('HLS works best with the TV’s built-in player. Try MPEG-TS if your provider does not support HLS.'),
      action: function () { settings.xtreamFormat = settings.xtreamFormat === 'ts' ? 'm3u8' : 'ts'; save(); } });
    items.push({ label: t('On start'), arrows: true, value: function () { return labelOf(AUTOPLAY, settings.autoplay); },
      help: t('What happens with the last watched channel when the app starts.'),
      action: function (d) { settings.autoplay = cycle(AUTOPLAY.map(function (e) { return e[0]; }), settings.autoplay, d || 1); save(); } });
    items.push({ label: 'User-Agent', value: function () { return settings.ua || t('Default'); },
      help: t('Some providers require a specific User-Agent. Used when streams and playlists are loaded through the service.'),
      action: function () { textSetting('User-Agent', 'ua', t('Leave empty for the default.'), function () { net.ua = settings.ua; }); } });

    items.push({ type: 'head', label: t('Appearance') });
    items.push({ label: t('Language'), arrows: true, value: function () { return labelOf(LANGUAGES, getLang()); },
      help: t('The language of the app. The app restarts when you change it.'),
      action: function (d) { settings.lang = cycle(LANGUAGES.map(function (l) { return l[0]; }), getLang(), d || 1); save(); location.reload(); } });
    items.push({ label: t('Show channel numbers'), arrows: true, value: function () { return settings.showNumbers ? t('On') : t('Off'); }, action: function () { settings.showNumbers = !settings.showNumbers; save(); } });
    items.push({ label: t('Recently watched'), arrows: true, value: function () { return recentOn() ? t('On') : t('Off'); },
      help: t('Off: the app does not save which channels you watch, the list is cleared and the Recently watched group is not shown.'),
      action: function () {
        if (recentOn()) {
          dialog(t('Turn off Recently watched?'), t('The list is cleared and no channels are saved until you turn it on again.'), [t('Turn off'), t('Cancel')]).then(function (i) { if (i === 0) setRecentEnabled(false); });
        } else setRecentEnabled(true);
      } });
    if (app.model && recentOn()) items.push({ label: t('Clear recently watched'), value: function () { return t('{n} channels', { n: listFor(settings.recent, app.def.id).length }); },
      help: t('Empties the Recently watched list for this playlist. Favorites are not affected.'),
      action: function () { dialog(t('Clear recently watched?'), t('Favorites are not affected.'), [t('Clear'), t('Cancel')]).then(function (i) { if (i === 0) clearRecent(); }); } });
    if (app.model) items.push({ label: t('Edit groups'), value: function () { return t('{n} groups', { n: allGroups().length }); }, action: function () { openGroupEditor(); },
      help: t('Rename groups, change their order, hide groups and remove channels from a group.') });

    items.push({ type: 'head', label: t('About') });
    items.push({ label: 'Luma IPTV', value: function () { return 'version __VERSION__'; }, help: t('Free IPTV player for TizenBrew. The app contains no channels – you use your own playlist.') });
    items.push({ label: t('Service on the TV'), value: function () { return net.service ? t('Running (v{v})', { v: net.info && net.info.version }) : t('Not running'); },
      help: t('The service loads playlists and EPG for the app and makes the phone page possible. If it is not running: restart the app from TizenBrew.') });
    if (lanUrl()) items.push({ label: t('Phone page'), value: function () { return lanUrl(); } });
    return items;
  }));
}

// ------------------------------------------------------------ Search
export function openSearch() {
  const root = el('div', 'screen search');
  root.appendChild(el('h1', '', t('Search channel')));
  const sbox = el('div', 'sbox focus');
  const input = document.createElement('input');
  input.type = 'text';
  input.setAttribute('dir', 'auto');
  input.placeholder = t('Type a channel name…');
  input.setAttribute('autocomplete', 'off');
  sbox.appendChild(input);
  root.appendChild(sbox);
  const count = el('div', 'count');
  root.appendChild(count);
  const list = new VList({
    itemHeight: 88,
    height: 700,
    top: 320,
    left: 100,
    width: 1720,
    render: function (c, i, f) {
      const n = el('div', 'citem' + (f ? ' focus' : ''));
      n.appendChild(el('span', 'num', String(c.num)));
      n.appendChild(logoImg(c.logo));
      const txt = el('div', 'txt');
      txt.appendChild(el('div', 'n ellipsis', c.name));
      const nn = nowNext(c);
      txt.appendChild(el('div', 'p ellipsis', (nn.now ? hhmm(nn.now[0]) + '  ' + nn.now[2] + '   ·   ' : '') + displayGroup(c.group)));
      n.appendChild(txt);
      return n;
    }
  });
  list.focused = false;
  root.appendChild(list.el);
  let inInput = true;

  function update() {
    const res = search(input.value);
    list.setItems(res, 0);
    count.textContent = input.value ? t('{n} results', { n: res.length + (res.length >= 200 ? '+' : '') }) : '';
  }
  input.addEventListener('input', update);
  input.addEventListener('keydown', function (e) {
    if (e.keyCode === 13 || e.keyCode === 65376 || e.keyCode === 40) {
      e.preventDefault();
      e.stopPropagation();
      if (list.items.length) { input.blur(); toList(); }
    } else if (e.keyCode === 10009 || e.keyCode === 27 || e.keyCode === 65385) {
      e.preventDefault();
      e.stopPropagation();
      input.blur();
      if (!list.items.length) pop(scr);
    }
  });

  function toList() {
    inInput = false;
    sbox.className = 'sbox';
    list.focused = true;
    list.render();
  }
  function toInput() {
    inInput = true;
    sbox.className = 'sbox focus';
    list.focused = false;
    list.render();
    input.focus();
  }

  const scr = {
    el: root,
    onKey: function (k) {
      if (inInput) {
        if (k === 'ok') input.focus();
        else if (k === 'down' && list.items.length) toList();
        else if (k === 'back') pop(scr);
        return true;
      }
      if (k === 'up') { if (!list.move(-1)) toInput(); } else if (k === 'down') list.move(1);
      else if (k === 'chup') list.move(-7);
      else if (k === 'chdown') list.move(7);
      else if (k === 'ok') {
        const c = list.current();
        if (c) {
          if (channelsIn(app.groupKey).indexOf(c) < 0) app.groupKey = 'all';
          pop(scr);
          playChannel(c);
          app.nav.openFullscreen();
        }
      } else if (k === 'back') toInput();
      return true;
    },
    onShow: function () { app.nav.setVideoMode('hidden'); setTimeout(function () { input.focus(); }, 50); }
  };
  push(scr);
}

// ------------------------------------------------------------ Welcome screen
export function welcomeScreen() {
  const root = el('div', 'screen welcome');
  const brand = el('div', 'brand');
  brand.innerHTML = 'Luma <span>IPTV</span>';
  root.appendChild(brand);
  root.appendChild(el('div', 'sub', t('Free IPTV player for your Samsung TV. Add your own playlist to get started – the app contains no channels.')));
  const err = el('div', 'err');
  root.appendChild(err);
  let boxEl = phoneBox();
  root.appendChild(boxEl);

  const list = new VList({
    itemHeight: 84,
    height: 420,
    top: 520,
    left: 100,
    width: 820,
    render: function (it, i, f) {
      const n = el('div', 'mitem' + (f ? ' focus' : ''));
      n.appendChild(el('div', 'l', it.label));
      return n;
    }
  });
  root.appendChild(list.el);

  const scr = {
    el: root,
    refresh: function () {
      const items = [];
      const def = app.def;
      if (app.loadError && def) {
        err.textContent = t('The playlist “{name}” could not be loaded: {error}', { name: def.name, error: app.loadError });
        items.push({ label: t('Try again'), action: function () { app.nav.reload(true); } });
        items.push({ label: t('Edit the playlist'), action: function () { openPlaylistForm(def); } });
      } else {
        err.textContent = '';
      }
      items.push({ label: t('Add M3U link'), action: function () { openPlaylistForm(null, 'm3u'); } });
      items.push({ label: t('Add Xtream Codes'), action: function () { openPlaylistForm(null, 'xtream'); } });
      if (settings.playlists.length) items.push({ label: t('Settings'), action: openSettings });
      list.setItems(items, 0);
      const nb = phoneBox();
      root.replaceChild(nb, boxEl);
      boxEl = nb;
    },
    onKey: function (k) {
      if (k === 'up') list.move(-1);
      else if (k === 'down') list.move(1);
      else if (k === 'ok') { const it = list.current(); if (it) it.action(); } else if (k === 'back') app.nav.exit();
      return true;
    },
    onShow: function () { app.nav.setVideoMode('hidden'); scr.refresh(); },
    onUncover: function () { app.nav.setVideoMode('hidden'); scr.refresh(); }
  };
  return scr;
}
