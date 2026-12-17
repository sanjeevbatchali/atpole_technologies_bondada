import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../',import.meta.url));
const out = resolve(process.argv[2] || 'public');
const load = name => readFileSync(join(root,name),'utf8');
const base = 'https://sanjeevbatchali.github.io/atpole_technologies_bondada/';
const files = new Set(['sitemap.xml','404.html','assets/design/ibm-plex-mono.txt','assets/design/ibm-plex-sans.txt','assets/design/space-grotesk.txt']);
const pages = readdirSync(root).filter(x => x.endsWith('.html') && x !== '404.html');
const titles = new Set(), descriptions = new Set();
const sitemap = [...load('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(sitemap.length,pages.length);
assert.ok(pages.length>=37,'A prototype route is missing');
const header = load('components/header.html').trim();
const footer = load('components/footer.html').trim();
for (const name of pages) {
  const html = load(name);
  files.add(name);
  const canonical = base + (name === 'index.html' ? '' : name);
  assert.ok(sitemap.includes(canonical) && html.includes('rel="canonical" href="'+canonical+'"'), name);
  const normalized = html.replaceAll('\r\n','\n');
  for (const partial of [header,footer]) assert.ok(normalized.includes(partial.replaceAll('\r\n','\n')), 'Run node components/sync.mjs for '+name);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,name);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const desc = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && desc && !titles.has(title) && !descriptions.has(desc),name);
  titles.add(title); descriptions.add(desc);
  for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  for (const m of html.matchAll(/(?:href|src|srcset|property="og:image" content)="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const ref=part.trim().split(/\s/)[0];
      if (/^(mailto:|tel:)/.test(ref)) continue;
      if(ref.startsWith('#')) {assert.ok(html.includes('id="'+ref.slice(1)+'"'),name+' '+ref);continue;}
      const path=ref.replace(base,'').split(/[?#]/)[0] || 'index.html';
      assert.ok(!path.includes('..') && !path.startsWith('/') && existsSync(join(root,path)),name+' → '+path);
      files.add(path);
    }
  }
}
for(const css of [...files].filter(x=>x.endsWith('.css'))) {
  for(const m of load(css).matchAll(/url\(([^)]+)\)/g)) files.add(join(dirname(css),m[1]));
}
assert.ok(!existsSync(out) || readdirSync(out).length===0,'Use an empty output directory');
for (const file of files) {
  mkdirSync(dirname(join(out,file)),{recursive:true});
  copyFileSync(join(root,file),join(out,file));
}
writeFileSync(join(out,'.nojekyll'),'');
console.log(pages.length+' pages validated and '+files.size+' files staged.');
