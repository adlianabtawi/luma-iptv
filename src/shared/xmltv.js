// Streaming XMLTV parser. Receives text in chunks (write) so that large
// EPG files can be read without holding the whole file in memory.

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

export function decodeXml(s) {
  if (s.indexOf('&') < 0) return s;
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-z]+);/g, function (m, e) {
    if (e.charAt(0) === '#') {
      const code = e.charAt(1) === 'x' || e.charAt(1) === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return isNaN(code) ? m : String.fromCharCode(code);
    }
    return ENT[e] !== undefined ? ENT[e] : m;
  });
}

// "20261203183000 +0100" -> epoch ms
export function parseXmltvTime(s) {
  if (!s) return 0;
  const m = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?\s*([+-]\d{2}):?(\d{2})?/.exec(s.trim());
  if (!m) {
    const m2 = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?/.exec(s.trim());
    if (!m2) return 0;
    return Date.UTC(+m2[1], +m2[2] - 1, +m2[3], +m2[4], +m2[5], +(m2[6] || 0));
  }
  const utc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
  const sign = m[7].charAt(0) === '-' ? -1 : 1;
  const offMin = sign * (Math.abs(parseInt(m[7], 10)) * 60 + parseInt(m[8] || '0', 10));
  return utc - offMin * 60000;
}

function attr(tag, name) {
  const re = new RegExp('\\s' + name + '\\s*=\\s*"([^"]*)"');
  const m = re.exec(tag);
  if (m) return decodeXml(m[1]);
  const re2 = new RegExp('\\s' + name + "\\s*=\\s*'([^']*)'");
  const m2 = re2.exec(tag);
  return m2 ? decodeXml(m2[1]) : '';
}

function childText(xml, name) {
  const open = xml.indexOf('<' + name);
  if (open < 0) return '';
  const gt = xml.indexOf('>', open);
  if (gt < 0) return '';
  if (xml.charAt(gt - 1) === '/') return '';
  const close = xml.indexOf('</' + name + '>', gt);
  if (close < 0) return '';
  let t = xml.slice(gt + 1, close);
  if (t.indexOf('<![CDATA[') >= 0) t = t.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  return decodeXml(t.trim());
}

function allChildText(xml, name) {
  const out = [];
  let pos = 0;
  for (;;) {
    const open = xml.indexOf('<' + name, pos);
    if (open < 0) break;
    const gt = xml.indexOf('>', open);
    const close = xml.indexOf('</' + name + '>', gt);
    if (gt < 0 || close < 0) break;
    out.push(decodeXml(xml.slice(gt + 1, close).trim()));
    pos = close + name.length + 3;
  }
  return out;
}

/**
 * opts.onChannel({id, names, icon})
 * opts.onProgramme({channel, start, stop, title, desc, sub})
 * opts.from / opts.to: tidsfönster i ms (program utanför hoppas över)
 * opts.wantProgramme(channelId) -> bool (valfritt filter)
 */
export class XmltvParser {
  constructor(opts) {
    this.opts = opts || {};
    this.buf = '';
    this.count = 0;
  }

  write(chunk) {
    this.buf += chunk;
    this._drain();
  }

  end() {
    this._drain();
    this.buf = '';
  }

  _drain() {
    let buf = this.buf;
    let pos = 0;
    const opts = this.opts;
    for (;;) {
      const p = buf.indexOf('<programme', pos);
      const c = buf.indexOf('<channel', pos);
      let start;
      let isProg;
      if (p < 0 && c < 0) {
        // Keep only the tail in case a tag is cut off
        const lt = buf.lastIndexOf('<');
        pos = lt >= pos ? lt : buf.length;
        break;
      }
      if (p >= 0 && (c < 0 || p < c)) { start = p; isProg = true; } else { start = c; isProg = false; }
      const endTag = isProg ? '</programme>' : '</channel>';
      const end = buf.indexOf(endTag, start);
      if (end < 0) {
        // Self-closing <channel id="x"/>
        if (!isProg) {
          const gt = buf.indexOf('>', start);
          if (gt > 0 && buf.charAt(gt - 1) === '/') {
            const tag = buf.slice(start, gt + 1);
            if (opts.onChannel) opts.onChannel({ id: attr(tag, 'id'), names: [], icon: '' });
            pos = gt + 1;
            continue;
          }
        }
        pos = start;
        break;
      }
      const xml = buf.slice(start, end + endTag.length);
      pos = end + endTag.length;
      const gt = xml.indexOf('>');
      const tag = xml.slice(0, gt + 1);
      if (isProg) {
        const ch = attr(tag, 'channel');
        if (opts.wantProgramme && !opts.wantProgramme(ch)) continue;
        const startMs = parseXmltvTime(attr(tag, 'start'));
        const stopMs = parseXmltvTime(attr(tag, 'stop')) || startMs + 30 * 60000;
        if (opts.from && stopMs < opts.from) continue;
        if (opts.to && startMs > opts.to) continue;
        this.count++;
        if (opts.onProgramme) {
          opts.onProgramme({
            channel: ch,
            start: startMs,
            stop: stopMs,
            title: childText(xml, 'title'),
            sub: childText(xml, 'sub-title'),
            desc: childText(xml, 'desc')
          });
        }
      } else if (opts.onChannel) {
        const iconM = /<icon[^>]*src\s*=\s*"([^"]*)"/.exec(xml);
        opts.onChannel({ id: attr(tag, 'id'), names: allChildText(xml, 'display-name'), icon: iconM ? decodeXml(iconM[1]) : '' });
      }
    }
    this.buf = buf.slice(pos);
  }
}
