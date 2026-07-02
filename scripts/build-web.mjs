// Bundles the invite-parsing pipeline (+ chrono-node) into a single browser IIFE
// that the offline Android WebView loads from assets. No server, no network.
//
//   node scripts/build-web.mjs
//
// Output: android/app/src/main/assets/www/parser.bundle.js  (global: InviteKit)

import { build } from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outfile = path.join(root, 'android/app/src/main/assets/www/parser.bundle.js');

// Redirect every `config.js` import (Node: dotenv + node:path) to the browser shim.
const browserConfig = path.join(root, 'src/web/config.browser.js');
const configAlias = {
  name: 'config-alias',
  setup(b) {
    b.onResolve({ filter: /(^|\/)config\.js$/ }, (args) => {
      if (args.importer.includes(path.join('src', 'web'))) return null;
      return { path: browserConfig };
    });
  },
};

await build({
  entryPoints: [path.join(root, 'src/web/entry.js')],
  bundle: true,
  format: 'iife',
  target: ['es2019'],
  platform: 'browser',
  legalComments: 'none',
  outfile,
  plugins: [configAlias],
  define: { 'process.env.NODE_ENV': '"production"' },
});

console.log('Built', path.relative(root, outfile));
