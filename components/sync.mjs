// Synchronise the opt-in page shell. Run "node components/sync.mjs" from the project root.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n','\n').trimEnd();
for (const file of readdirSync('.').filter(name => name.endsWith('.html'))) {
  let html = read(file);
  if (!html.includes('<!-- shared:header -->')) continue;
  for (const name of ['header','footer']) {
    const start = `<!-- shared:${name} -->`, end = `<!-- /shared:${name} -->`;
    const left = html.indexOf(start), right = html.indexOf(end);
    if (left < 0 || right < left) throw new Error(`Missing ${name} markers in ${file}`);
    html = html.slice(0,left+start.length)+'\n'+read(`components/${name}.html`)+'\n'+html.slice(right);
  }
  if (html !== read(file)) writeFileSync(file, html+'\n');
}
