// Håller EPG-data i minnet, filtrerat på de kanaler spellistan faktiskt har.
import { XmltvParser } from './xmltv';

export function normName(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\[[^\]]*\]|\([^)]*\)/g, ' ')
    .replace(/\b(hd|fhd|uhd|4k|sd|hevc|h265|backup)\b/g, ' ')
    .replace(/[^a-z0-9åäöæøüéè]+/g, '');
}

export class EpgStore {
  constructor() {
    this.reset();
  }

  reset() {
    this.programmes = {}; // id(lowercase) -> [[start, stop, title, desc, sub], ...]
    this.aliases = {}; // normName(display-name) -> id
    this.channelCount = 0;
    this.programmeCount = 0;
  }

  // keys: lista med {id, name}; används för att bara spara relevanta program.
  createParser(keys, from, to) {
    const wantIds = {};
    const wantNames = {};
    const filter = keys && keys.length > 0;
    if (filter) {
      keys.forEach(function (k) {
        if (k.id) wantIds[k.id.toLowerCase()] = true;
        if (k.name) wantNames[normName(k.name)] = true;
      });
    }
    const self = this;
    return new XmltvParser({
      from: from,
      to: to,
      onChannel: function (ch) {
        if (!ch.id) return;
        const id = ch.id.toLowerCase();
        self.channelCount++;
        for (let i = 0; i < ch.names.length; i++) {
          const n = normName(ch.names[i]);
          if (!n) continue;
          if (!self.aliases[n]) self.aliases[n] = id;
          if (filter && wantNames[n]) wantIds[id] = true;
        }
        const nid = normName(ch.id);
        if (nid && !self.aliases[nid]) self.aliases[nid] = id;
        if (filter && nid && wantNames[nid]) wantIds[id] = true;
      },
      wantProgramme: filter
        ? function (chId) { return !!wantIds[String(chId).toLowerCase()]; }
        : null,
      onProgramme: function (p) {
        const id = String(p.channel).toLowerCase();
        let list = self.programmes[id];
        if (!list) list = self.programmes[id] = [];
        list.push([p.start, p.stop, p.title, (p.desc || '').slice(0, 600), p.sub || '']);
        self.programmeCount++;
      }
    });
  }

  finish() {
    const progs = this.programmes;
    Object.keys(progs).forEach(function (id) {
      progs[id].sort(function (a, b) { return a[0] - b[0]; });
      // Ta bort dubbletter (samma starttid) som uppstår när flera källor används
      const out = [];
      for (let i = 0; i < progs[id].length; i++) {
        const p = progs[id][i];
        if (out.length && out[out.length - 1][0] === p[0]) continue;
        out.push(p);
      }
      progs[id] = out;
    });
  }

  resolve(key) {
    if (key.id) {
      const id = key.id.toLowerCase();
      if (this.programmes[id]) return id;
      const viaAlias = this.aliases[normName(key.id)];
      if (viaAlias && this.programmes[viaAlias]) return viaAlias;
    }
    if (key.name) {
      const a = this.aliases[normName(key.name)];
      if (a && this.programmes[a]) return a;
    }
    return null;
  }

  // keys: [{k, id, name}] -> { k: [[...], ...] }
  query(keys, from, to) {
    const out = {};
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const id = this.resolve(key);
      if (!id) { out[key.k] = []; continue; }
      const list = this.programmes[id];
      const res = [];
      for (let j = 0; j < list.length; j++) {
        const p = list[j];
        if (p[1] < from) continue;
        if (p[0] > to) break;
        res.push(p);
      }
      out[key.k] = res;
    }
    return out;
  }
}
