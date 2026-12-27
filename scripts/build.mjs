// Builds the app (ES5 for old Tizen browsers) and the service (for Node 4 on Tizen 3).
import { build } from 'esbuild';
import { transformAsync } from '@babel/core';
import fs from 'fs';
import path from 'path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'vendor'), { recursive: true });

async function bundle(entry, platform, targets, out) {
  const res = await build({
    entryPoints: [path.join(root, entry)],
    bundle: true,
    write: false,
    format: platform === 'node' ? 'cjs' : 'iife',
    platform,
    target: 'es2017',
    external: platform === 'node' ? ['http', 'https', 'url', 'zlib', 'os', 'querystring', 'string_decoder'] : [],
    define: { __VERSION__: JSON.stringify(pkg.version) },
    legalComments: 'none'
  });
  let code = res.outputFiles[0].text.replace(/__VERSION__/g, pkg.version);
  const out2 = await transformAsync(code, {
    babelrc: false,
    configFile: false,
    sourceType: 'script',
    compact: false,
    comments: false,
    presets: [['@babel/preset-env', { targets, modules: false }]]
  });
  code = out2.code;
  if (platform === 'node') code = "'use strict';\n" + code;
  fs.writeFileSync(path.join(dist, out), code);
  console.log(out, (code.length / 1024).toFixed(0) + ' kB');
}

await bundle('src/app/main.js', 'browser', { chrome: '47' }, 'app.js');
await bundle('src/service/index.js', 'node', { node: '4' }, 'service.js');

for (const f of ['index.html', 'styles.css']) fs.copyFileSync(path.join(root, 'src/app', f), path.join(dist, f));
fs.copyFileSync(path.join(root, 'node_modules/hls.js/dist/hls.min.js'), path.join(dist, 'vendor/hls.min.js'));
fs.copyFileSync(path.join(root, 'node_modules/mpegts.js/dist/mpegts.js'), path.join(dist, 'vendor/mpegts.js'));
console.log('Klart:', dist);
