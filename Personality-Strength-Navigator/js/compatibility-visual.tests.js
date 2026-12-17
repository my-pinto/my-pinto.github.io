import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.match(html,/compatibility-crystal-crest\.png/);
assert.match(html,/crestImage\.src='assets\/compatibility-crystal-crest\.png'/);
assert.ok(fs.existsSync(new URL('../assets/compatibility-crystal-crest.png',import.meta.url)));
console.log('PASS compatibility crystal visual asset connected');
