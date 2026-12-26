// Menyer, formulär, sök och välkomstskärm.
import { el, clear, logoImg, hhmm, fullDate, uid, toast } from '../util';
import { VList, push, pop, top, dialog, menuDialog } from './core';
import { app, search, playChannel, loadActive, channelsIn, clearRecent, recentOn, setRecentEnabled, onChange, allGroups, renameGroup, moveGroup, resetGroupOrder, setGroupHidden, setChannelHidden, isHiddenChannel } from '../state';
import { settings, save, listFor, cacheDel } from '../storage';
import { epg, loadEpg, nowNext } from '../epg';
import { net } from '../net';
import qrcode from 'qrcode-generator';

// ------------------------------------------------------------ Meny (inställningar m.m.)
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
      if (it.value) n.appendChild(el('div', 'v ellipsis' + (it.arrows ? ' arrows' : ''), String(it.value())));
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
    // uppdatera värden som ändras efter en bekräftelsedialog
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

// ------------------------------------------------------------ Formulär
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
    const save = el('div', 'fbtn', 'Spara');
    const cancel = el('div', 'fbtn', 'Avbryt');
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
    help.textContent = r && r.field ? (r.field.help || (r.field.type === 'text' ? 'Tryck OK för att skriva.' : 'Välj med vänster/höger.')) : '';
  }

  function stopEdit() {
    editing = null;
    draw();
  }

  function move(d) {
    let f = focus + d;
    // Hoppa mellan knapparna med vänster/höger, upp/ner går mellan raderna
    if (d > 0 && rows[focus] && rows[focus].isSave) f = focus + 2;
    if (d < 0 && rows[focus] && rows[focus].isCancel) f = focus - 2;
    focus = Math.max(0, Math.min(rows.length - 1, f));
    draw();
  }

  const scr = {
    el: root,
    onKey: function (k) {
      if (editing) return true; // inmatningsfältet hanterar tangenterna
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
          try { r.input.setSelectionRange(r.input.value.length, r.input.value.length); } catch (e) { /* ignorera */ }
        }
      } else if (k === 'back') pop(scr);
      return true;
    },
    onShow: function () { app.nav.setVideoMode('hidden'); build(); },
    onUncover: function () { app.nav.setVideoMode('hidden'); }
  };
  return scr;
}

// ------------------------------------------------------------ Spellistor
const PL_FIELDS = [
  { key: 'type', label: 'Typ', type: 'choice', options: [['m3u', 'M3U-länk'], ['xtream', 'Xtream Codes']] },
  { key: 'name', label: 'Namn', type: 'text', placeholder: 'Min spellista' },
  { key: 'url', label: 'M3U-adress', type: 'text', placeholder: 'http://…/playlist.m3u', show: function (v) { return v.type === 'm3u'; } },
  { key: 'server', label: 'Server', type: 'text', placeholder: 'http://server.com:8080', show: function (v) { return v.type === 'xtream'; } },
  { key: 'user', label: 'Användarnamn', type: 'text', show: function (v) { return v.type === 'xtream'; } },
  { key: 'pass', label: 'Lösenord', type: 'text', show: function (v) { return v.type === 'xtream'; } },
  { key: 'epg', label: 'EPG-adress (valfritt)', type: 'text', placeholder: 'Lämna tomt för att använda spellistans egen', help: 'XMLTV-adress (.xml eller .xml.gz). Flera adresser kan skiljas med kommatecken. Lämna tomt för att använda adressen i spellistan eller Xtream-serverns EPG.' }
];

function validate(v) {
  if (v.type === 'm3u') {
    if (!/^https?:\/\//i.test(v.url || '')) return 'M3U-adressen måste börja med http:// eller https://';
  } else {
    if (!v.server) return 'Ange serveradressen';
    if (!v.user) return 'Ange användarnamn';
  }
  return '';
}

export function addPlaylist(data, activate) {
  // Samma spellista skickad två gånger? Uppdatera den befintliga i stället för att lägga till en dubblett.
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
    name: data.name || (data.type === 'xtream' ? 'Xtream' : 'Spellista') + ' ' + (settings.playlists.length + 1),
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
  push(formScreen(def ? 'Redigera spellista' : 'Lägg till spellista', PL_FIELDS, values, function (v) {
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
  }, 'Inställningar'));
}

function playlistMenu(def) {
  const active = settings.activeId === def.id;
  menuDialog(def.name, [
    !active && { label: 'Använd den här spellistan', action: function () { settings.activeId = def.id; save(); app.nav.reload(false); } },
    { label: 'Uppdatera nu', action: function () { if (!active) { settings.activeId = def.id; save(); } app.nav.reload(true); } },
    { label: 'Redigera', action: function () { openPlaylistForm(def); } },
    { label: 'Ta bort', danger: true, action: function () {
      dialog('Ta bort ' + def.name + '?', 'Favoriter och historik för spellistan tas också bort.', ['Ta bort', 'Avbryt']).then(function (i) {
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
  box.appendChild(el('h3', '', 'Lägg till från mobilen'));
  if (url) {
    box.appendChild(el('p', '', 'Skanna koden med mobilen (samma wifi som TV:n) och klistra in din spellista där.'));
    const q = el('div', 'qr');
    q.innerHTML = qrSvg(url);
    box.appendChild(q);
    box.appendChild(el('div', 'url', url));
  } else {
    box.className = 'qrbox off';
    box.appendChild(el('p', '', net.service ? 'Mobilsidan kunde inte startas på TV:n. Använd fjärrkontrollen i stället.' : 'Luma-tjänsten på TV:n är inte igång, så mobilsidan är inte tillgänglig. Starta om appen från TizenBrew.'));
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

// ------------------------------------------------------------ Inställningar
const ENGINES = [['auto', 'Automatisk'], ['native', 'TV:ns inbyggda'], ['hlsjs', 'HLS.js'], ['mpegts', 'mpegts.js']];
const AUTOPLAY = [['preview', 'Förhandsvisning'], ['fullscreen', 'Helskärm'], ['off', 'Ingen']];
function labelOf(arr, v) { for (let i = 0; i < arr.length; i++) if (arr[i][0] === v) return arr[i][1]; return arr[0][1]; }

function textSetting(title, key, help, after) {
  const values = {};
  values[key] = settings[key] || '';
  push(formScreen(title, [{ key: key, label: title, type: 'text', help: help }], values, function (v) {
    settings[key] = v[key] || '';
    save();
    if (after) after();
    return '';
  }, 'Inställningar'));
}

function epgStatusText() {
  if (epg.state === 'loading') return 'Laddar…' + (epg.info && epg.info.bytes ? ' (' + Math.round(epg.info.bytes / 1048576) + ' MB)' : '');
  if (epg.state === 'ready') return (epg.info && epg.info.programmes ? epg.info.programmes + ' program' : 'Klar');
  if (epg.state === 'error') return 'Fel: ' + epg.error;
  if (epg.state === 'none') return 'Ingen källa';
  return '–';
}

// ------------------------------------------------------------ Redigera grupper
function findGroup(orig) {
  const gs = allGroups();
  for (let i = 0; i < gs.length; i++) if (gs[i].orig === orig) return gs[i];
  return null;
}

export function renameGroupForm(orig) {
  const g = findGroup(orig);
  if (!g) return;
  const values = { name: g.name };
  push(formScreen('Byt namn på grupp', [{ key: 'name', label: 'Nytt namn', type: 'text', placeholder: orig,
    help: 'Originalnamn: ' + orig + '. Lämna tomt för att återgå till originalnamnet.' }], values, function (v) {
    renameGroup(orig, v.name);
    toast('Gruppen heter nu ' + (v.name || orig));
    return '';
  }, 'Redigera grupper'));
}

// Kanaler i en grupp: visa eller ta bort (dölj) var och en
export function channelEditor(orig) {
  push(menuScreen('Kanaler i ' + ((findGroup(orig) || {}).name || orig), function () {
    const g = findGroup(orig);
    if (!g) return [];
    const items = [{ type: 'head', label: g.channels.length + ' av ' + g.all.length + ' kanaler visas' }];
    g.all.forEach(function (c) {
      items.push({
        label: (settings.showNumbers ? c.num + '   ' : '') + c.name,
        value: function () { return isHiddenChannel(c) ? 'Borttagen' : 'Visas'; },
        help: 'OK för att ta bort kanalen från gruppen eller lägga tillbaka den.',
        action: function () { setChannelHidden(c, !isHiddenChannel(c)); }
      });
    });
    return items;
  }, 'Redigera grupper'));
}

export function groupMenu(orig, onMove) {
  const g = findGroup(orig);
  if (!g) return;
  const items = [
    { label: 'Byt namn', action: function () { renameGroupForm(orig); } },
    { label: 'Ta bort eller lägg tillbaka kanaler', action: function () { channelEditor(orig); } },
    onMove && { label: 'Flytta gruppen', action: onMove },
    { label: g.hidden ? 'Visa gruppen igen' : 'Dölj gruppen', danger: !g.hidden, action: function () { setGroupHidden(orig, !g.hidden); } }
  ];
  if (g.name !== orig) items.splice(1, 0, { label: 'Återställ originalnamnet (' + orig + ')', action: function () { renameGroup(orig, ''); } });
  return menuDialog(g.name, items.filter(Boolean));
}

// Lista med alla grupper. OK = meny, i flyttläge flyttar upp/ner gruppen.
export function openGroupEditor(startOrig, startMoving) {
  const root = el('div', 'screen');
  root.appendChild(el('div', 'crumb', 'Inställningar'));
  root.appendChild(el('h1', '', 'Redigera grupper'));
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
      n.appendChild(el('div', 'v', it.g.hidden ? 'Dold' : it.g.channels.length + ' kanaler' + (hiddenCount ? ' · ' + hiddenCount + ' borttagna' : '')));
      return n;
    }
  });
  root.appendChild(list.el);

  function items() {
    const out = [{ type: 'head', label: 'Grupper' }];
    allGroups().forEach(function (g) { out.push({ orig: g.orig, g: g }); });
    out.push({ type: 'head', label: 'Övrigt' });
    out.push({ reset: true, label: 'Återställ ursprunglig ordning' });
    return out;
  }

  function refresh(focusOrig) {
    const its = items();
    let f = list.focus;
    if (focusOrig) for (let i = 0; i < its.length; i++) if (its[i].orig === focusOrig) f = i;
    list.setItems(its, f);
    help.textContent = moving
      ? 'Flytta gruppen med upp/ner. Tryck OK eller Tillbaka när du är klar.'
      : 'OK för att byta namn, ta bort kanaler, flytta eller dölja gruppen. Ordningen och namnen gäller i guiden och kanallistan.';
  }

  const scr = {
    el: root,
    onKey: function (k) {
      const cur = list.current();
      if (moving) {
        if (k === 'up' || k === 'down') { if (moveGroup(moving, k === 'up' ? -1 : 1)) refresh(moving); } else if (k === 'ok' || k === 'back') { const m = moving; moving = null; refresh(m); toast('Ordningen har sparats'); }
        return true;
      }
      if (k === 'up') list.move(-1);
      else if (k === 'down') list.move(1);
      else if (k === 'chup') list.move(-8);
      else if (k === 'chdown') list.move(8);
      else if (k === 'ok' && cur) {
        if (cur.reset) {
          dialog('Återställ ordningen?', 'Grupperna sorteras som i spellistan. Namn och borttagna kanaler behålls.', ['Återställ', 'Avbryt']).then(function (i) { if (i === 0) { resetGroupOrder(); refresh(); } });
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
  push(menuScreen('Inställningar', function () {
    const items = [{ type: 'head', label: 'Spellistor' }];
    settings.playlists.forEach(function (def) {
      const active = settings.activeId === def.id;
      items.push({
        label: (active ? '● ' : '○ ') + def.name,
        value: function () {
          let s = def.type === 'xtream' ? 'Xtream' : 'M3U';
          if (active && app.model) s += ' · ' + app.model.channels.length + ' kanaler';
          if (def.updatedAt) s += ' · ' + fullDate(def.updatedAt) + ' ' + hhmm(def.updatedAt);
          return s;
        },
        help: active ? 'Spellistan som används nu. OK för att uppdatera, redigera eller ta bort.' : 'OK för att byta till den här spellistan.',
        action: function () { playlistMenu(def); }
      });
    });
    items.push({ label: '+ Lägg till spellista', action: function () { openPlaylistForm(null); }, help: 'M3U-länk eller Xtream Codes-konto.' });
    items.push({ label: '+ Lägg till från mobilen', action: phoneDialog, help: 'Visar en QR-kod. Fyll i uppgifterna på mobilen i stället för med fjärrkontrollen.' });

    items.push({ type: 'head', label: 'Programguide (EPG)' });
    items.push({ label: 'Status', value: epgStatusText, help: 'OK för att ladda om programguiden nu.', action: function () { if (app.model) { loadEpg(app.model, true); toast('Programguiden laddas om'); } } });
    items.push({ label: 'Tidsförskjutning', arrows: true, value: function () { return (settings.epgOffset > 0 ? '+' : '') + settings.epgOffset + ' h'; },
      help: 'Om programtiderna inte stämmer med verkligheten kan du flytta dem här.',
      action: function (d) { settings.epgOffset = Math.max(-12, Math.min(12, settings.epgOffset + (d || 1))); save(); epg.cache = {}; } });
    items.push({ label: 'Dagar framåt', arrows: true, value: function () { return settings.epgDays + (settings.epgDays === 1 ? ' dag' : ' dagar'); },
      help: 'Fler dagar tar mer minne på TV:n. Börja med 2.',
      action: function (d) { settings.epgDays = Math.max(1, Math.min(7, settings.epgDays + (d || 1))); save(); } });

    items.push({ type: 'head', label: 'Uppspelning' });
    items.push({ label: 'Spelarmotor', arrows: true, value: function () { return labelOf(ENGINES, settings.engine); },
      help: 'Automatisk provar TV:ns inbyggda spelare först och byter till HLS.js eller mpegts.js om kanalen inte startar.',
      action: function (d) { settings.engine = cycle(ENGINES.map(function (e) { return e[0]; }), settings.engine, d || 1); save(); } });
    items.push({ label: 'Xtream-format', arrows: true, value: function () { return settings.xtreamFormat === 'ts' ? 'MPEG-TS (.ts)' : 'HLS (.m3u8)'; },
      help: 'HLS fungerar bäst med TV:ns inbyggda spelare. Prova MPEG-TS om din leverantör inte stöder HLS.',
      action: function () { settings.xtreamFormat = settings.xtreamFormat === 'ts' ? 'm3u8' : 'ts'; save(); } });
    items.push({ label: 'Vid start', arrows: true, value: function () { return labelOf(AUTOPLAY, settings.autoplay); },
      help: 'Vad som händer med senast sedda kanal när appen startar.',
      action: function (d) { settings.autoplay = cycle(AUTOPLAY.map(function (e) { return e[0]; }), settings.autoplay, d || 1); save(); } });
    items.push({ label: 'User-Agent', value: function () { return settings.ua || 'Standard'; },
      help: 'Vissa leverantörer kräver en viss User-Agent. Används när strömmar och spellistor hämtas via tjänsten.',
      action: function () { textSetting('User-Agent', 'ua', 'Lämna tomt för standard.', function () { net.ua = settings.ua; }); } });

    items.push({ type: 'head', label: 'Utseende' });
    items.push({ label: 'Visa kanalnummer', arrows: true, value: function () { return settings.showNumbers ? 'På' : 'Av'; }, action: function () { settings.showNumbers = !settings.showNumbers; save(); } });
    items.push({ label: 'Senast sedda', arrows: true, value: function () { return recentOn() ? 'På' : 'Av'; },
      help: 'Av: appen sparar inte vilka kanaler du tittar på, listan töms och gruppen Senast sedda visas inte.',
      action: function () {
        if (recentOn()) {
          dialog('Stäng av Senast sedda?', 'Listan töms och inga kanaler sparas förrän du sätter på det igen.', ['Stäng av', 'Avbryt']).then(function (i) { if (i === 0) setRecentEnabled(false); });
        } else setRecentEnabled(true);
      } });
    if (app.model && recentOn()) items.push({ label: 'Rensa senast sedda', value: function () { return listFor(settings.recent, app.def.id).length + ' kanaler'; },
      help: 'Tömmer listan Senast sedda för den här spellistan. Favoriterna påverkas inte.',
      action: function () { dialog('Rensa senast sedda?', 'Favoriterna påverkas inte.', ['Rensa', 'Avbryt']).then(function (i) { if (i === 0) clearRecent(); }); } });
    if (app.model) items.push({ label: 'Redigera grupper', value: function () { return allGroups().length + ' grupper'; }, action: function () { openGroupEditor(); },
      help: 'Byt namn på grupper, ändra ordningen, dölj grupper och ta bort kanaler från en grupp.' });

    items.push({ type: 'head', label: 'Om' });
    items.push({ label: 'Luma IPTV', value: function () { return 'version __VERSION__'; }, help: 'Gratis IPTV-spelare för TizenBrew. Appen innehåller inga kanaler – du använder din egen spellista.' });
    items.push({ label: 'Tjänst på TV:n', value: function () { return net.service ? 'Igång (v' + (net.info && net.info.version) + ')' : 'Inte igång'; },
      help: 'Tjänsten hämtar spellistor och EPG åt appen och gör mobilsidan möjlig. Om den inte är igång: starta om appen från TizenBrew.' });
    if (lanUrl()) items.push({ label: 'Mobilsida', value: function () { return lanUrl(); } });
    return items;
  }));
}

// ------------------------------------------------------------ Sök
export function openSearch() {
  const root = el('div', 'screen search');
  root.appendChild(el('h1', '', 'Sök kanal'));
  const sbox = el('div', 'sbox focus');
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Skriv kanalnamn…';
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
      txt.appendChild(el('div', 'p ellipsis', (nn.now ? hhmm(nn.now[0]) + '  ' + nn.now[2] + '   ·   ' : '') + c.group));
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
    count.textContent = input.value ? res.length + (res.length >= 200 ? '+' : '') + ' träffar' : '';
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

// ------------------------------------------------------------ Välkomstskärm
export function welcomeScreen() {
  const root = el('div', 'screen welcome');
  const brand = el('div', 'brand');
  brand.innerHTML = 'Luma <span>IPTV</span>';
  root.appendChild(brand);
  root.appendChild(el('div', 'sub', 'Gratis IPTV-spelare för din Samsung-TV. Lägg till din egen spellista för att komma igång – appen innehåller inga kanaler.'));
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
        err.textContent = 'Spellistan ”' + def.name + '” kunde inte laddas: ' + app.loadError;
        items.push({ label: 'Försök igen', action: function () { app.nav.reload(true); } });
        items.push({ label: 'Redigera spellistan', action: function () { openPlaylistForm(def); } });
      } else {
        err.textContent = '';
      }
      items.push({ label: 'Lägg till M3U-länk', action: function () { openPlaylistForm(null, 'm3u'); } });
      items.push({ label: 'Lägg till Xtream Codes', action: function () { openPlaylistForm(null, 'xtream'); } });
      if (settings.playlists.length) items.push({ label: 'Inställningar', action: openSettings });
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
