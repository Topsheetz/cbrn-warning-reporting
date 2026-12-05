/* Builds the published site from src/: writes the app version into the page and the offline worker.
   Run with:  node build.js   then commit and push. Every device offers the update the next time it opens the app online. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const SRC = path.join(__dirname, 'src'), OUT = __dirname;
const page = fs.readFileSync(path.join(SRC, 'index.html'));
const d = new Date(), p = n => String(n).padStart(2, '0');
const version = d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + '-' + p(d.getUTCHours()) + p(d.getUTCMinutes()) + 'Z-' + crypto.createHash('sha256').update(page).digest('hex').slice(0, 8);
for (const name of fs.readdirSync(SRC)) {
  const from = path.join(SRC, name), to = path.join(OUT, name);
  if (/\.(html|js)$/.test(name)) fs.writeFileSync(to, fs.readFileSync(from, 'utf8').split('__APP_VERSION__').join(version));
  else fs.copyFileSync(from, to);
}
fs.writeFileSync(path.join(OUT, 'version.json'), JSON.stringify({ version, published: d.toISOString() }) + '\n');
console.log('Built app version ' + version);
