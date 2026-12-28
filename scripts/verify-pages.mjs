// Only the reviewed static export belongs in pages/. Run from the repository root.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const base = 'https://rafa404.github.io/research/';
const read = file => fs.readFileSync(path.join('pages',file));
const text = file => read(file).toString('utf8');
const files = new Set();
function inspect(dir) {
  for (const entry of fs.readdirSync(path.join('pages',dir), {withFileTypes:true})) {
    const file = path.posix.join(dir,entry.name);
    assert(!entry.isSymbolicLink() && (!entry.name.startsWith('.') || entry.name === '.nojekyll'),file);
    if(entry.isDirectory()) {inspect(file); continue;}
    assert(entry.isFile() && /(?:\.(?:html|xml|txt|js|css|svg|webp|png|jpg|woff2|ico|pdf)|\.nojekyll)$/.test(file),file);
    const data=read(file);
    assert((data.length || file.endsWith('.nojekyll')) && data.length<5242880,file);
    if (file.endsWith('.pdf')) {
      assert(/^(?:research\/)?documents\/mm-golam-hafiz-(?:academic-cv|research-experience-certificate)\.pdf$/.test(file),file);
      assert.equal(data.subarray(0,5).toString(),'%PDF-');
    }
    if (/\.(?:html|xml|txt|js|css|svg)$/.test(file)) {
      assert(!/(?:file:\/\/\/|[cd]:\\{1,2}(?:users|portfolio|research)\\|https?:\/\/(?:localhost|127\.0\.0\.1)|BEGIN [A-Z ]*PRIVATE KEY|gh[pousr]_[a-z0-9]{30}|github_pat_[a-z0-9_]{30}|AKIA[A-Z0-9]{16}|\.env\.local|IELTS|EviSelect|Built with PRISM|prism-demo\.pages\.dev)/i.test(data.toString('utf8')),file);
    }
    files.add(file);
  }
}
inspect('');
for(const file of ['index.html','404.html','feed.xml','robots.txt','PRISM-LICENSE.txt','research/favicon.ico','research/apple-touch-icon.png','research/experience/index.html','research/projects/index.html','research/cv/index.html'])assert(files.has(file),file);
assert(text('robots.txt').includes(base+'sitemap.xml'));
const urls=[...text('research/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert(urls.length>=5 && new Set(urls).size===urls.length);
for (const url of urls) {
  assert(url.startsWith(base) && url.endsWith('/'),url);
  const route = new URL(url).pathname.slice(1);
  const html = text(route+'index.html');
  assert(html.includes('rel="canonical" href="'+url+'"') && html.includes('application/ld+json'),url);
  for(const [,value] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
    const u=new URL(value.replaceAll('&amp;','&'),url);
    if (u.origin!==new URL(base).origin || !u.pathname.startsWith('/research/')) continue;
    const file=decodeURIComponent(u.pathname.slice(1))+(u.pathname.endsWith('/')?'index.html':'');
    assert(files.has(file),url+' missing '+file);
  }
}
const cv='documents/mm-golam-hafiz-academic-cv.pdf';
assert(read(cv).equals(read('research/'+cv)));
console.log(files.size,'files,',urls.length,'canonical pages. CV SHA-256',createHash('sha256').update(read(cv)).digest('hex'));
