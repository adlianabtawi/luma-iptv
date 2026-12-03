// Nätverk: hittar Luma-tjänsten (proxy) och hämtar data via den eller direkt.
import { sleep } from './util';

export const SERVICE = 'http://127.0.0.1:18765';

export const net = {
  service: false,
  info: null,
  ua: ''
};

function timeoutFetch(url, opts, ms) {
  return new Promise(function (resolve, reject) {
    let done = false;
    const t = setTimeout(function () { if (!done) { done = true; reject(new Error('Tidsgräns nåddes')); } }, ms);
    fetch(url, opts).then(function (r) {
      if (done) return;
      done = true;
      clearTimeout(t);
      resolve(r);
    }, function (e) {
      if (done) return;
      done = true;
      clearTimeout(t);
      reject(e);
    });
  });
}

// Tjänsten startas av TizenBrew när appen öppnas, så den kan behöva några sekunder.
export async function detectService(maxWaitMs) {
  const until = Date.now() + (maxWaitMs || 0);
  for (;;) {
    try {
      const r = await timeoutFetch(SERVICE + '/ping', {}, 1500);
      const j = await r.json();
      if (j && j.ok) {
        net.service = true;
        net.info = j;
        return true;
      }
    } catch (e) { /* inte igång än */ }
    if (Date.now() >= until) break;
    await sleep(700);
  }
  net.service = false;
  return false;
}

export function proxied(url, ua) {
  if (!net.service) return url;
  let u = SERVICE + '/proxy?url=' + encodeURIComponent(url);
  const agent = ua || net.ua;
  if (agent) u += '&ua=' + encodeURIComponent(agent);
  return u;
}

export async function fetchText(url, opts) {
  opts = opts || {};
  const target = net.service ? proxied(url, opts.ua) : url;
  let r;
  try {
    r = await timeoutFetch(target, {}, opts.timeout || 60000);
  } catch (e) {
    if (!net.service) throw new Error('Kunde inte nå servern (CORS eller nätverksfel). Tjänsten är inte igång.');
    throw e;
  }
  if (!r.ok) {
    let msg = 'HTTP ' + r.status;
    try { const j = await r.json(); if (j && j.error) msg = j.error; } catch (e) { /* ignorera */ }
    throw new Error(msg);
  }
  return r.text();
}

export async function fetchJson(url, opts) {
  const t = await fetchText(url, opts);
  try {
    return JSON.parse(t);
  } catch (e) {
    throw new Error('Servern svarade inte med giltig JSON');
  }
}

export async function serviceJson(path, body) {
  const opts = body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {};
  const r = await timeoutFetch(SERVICE + path, opts, 30000);
  return r.json();
}
