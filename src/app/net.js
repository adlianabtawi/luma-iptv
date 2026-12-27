// Network: finds the Luma service (proxy) and loads data through it or directly.
import { t } from './i18n';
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
    const t = setTimeout(function () { if (!done) { done = true; reject(new Error(t('Timed out'))); } }, ms);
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

// TizenBrew starts the service when the app opens, so it may need a few seconds.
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
    } catch (e) { /* not running yet */ }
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
    if (!net.service) throw new Error(t('Could not reach the server (CORS or network error). The service is not running.'));
    throw e;
  }
  if (!r.ok) {
    let msg = 'HTTP ' + r.status;
    try { const j = await r.json(); if (j && j.error) msg = j.error; } catch (e) { /* ignore */ }
    throw new Error(msg);
  }
  return r.text();
}

export async function fetchJson(url, opts) {
  const t = await fetchText(url, opts);
  try {
    return JSON.parse(t);
  } catch (e) {
    throw new Error(t('The server did not respond with valid JSON'));
  }
}

export async function serviceJson(path, body) {
  const opts = body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {};
  const r = await timeoutFetch(SERVICE + path, opts, 30000);
  return r.json();
}
