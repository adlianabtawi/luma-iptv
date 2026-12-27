// Translates key codes (TV remote + computer keyboard for testing) to names.

const CODES = {
  37: 'left', 38: 'up', 39: 'right', 40: 'down', 13: 'ok',
  10009: 'back', 8: 'back', 27: 'back', 461: 'back',
  427: 'chup', 428: 'chdown', 33: 'chup', 34: 'chdown',
  403: 'red', 404: 'green', 405: 'yellow', 406: 'blue',
  112: 'red', 113: 'green', 114: 'yellow', 115: 'blue', // F1–F4 when testing on a computer
  457: 'info', 73: 'info', // I
  10252: 'playpause', 415: 'play', 19: 'pause', 413: 'stop', 412: 'rewind', 417: 'forward',
  10190: 'prech', 10073: 'chlist', 458: 'guide',
  65376: 'imedone', 65385: 'imecancel'
};

export function keyName(e) {
  const c = e.keyCode;
  if (c >= 48 && c <= 57) return 'digit';
  if (c >= 96 && c <= 105) return 'digit';
  return CODES[c] || null;
}

export function digitOf(e) {
  const c = e.keyCode;
  if (c >= 48 && c <= 57) return c - 48;
  if (c >= 96 && c <= 105) return c - 96;
  return -1;
}

// The keys TizenBrew registers for us are listed in package.json ("keys").
// Keep the list short: if the TV does not recognise a key, the module does not start.
