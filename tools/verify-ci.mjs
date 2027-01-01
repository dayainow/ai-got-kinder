import assert from 'node:assert/strict';
import {cpSync, lstatSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {dirname, join, posix} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const root=fileURLToPath(new URL('../',import.meta.url));
const expected=[
 ".gitattributes",
 ".github/pull_request_template.md",
 ".github/workflows/verify.yml",
 "BUG-REPORT.md",
 "CONTRIBUTING.md",
 "DESIGN-REVIEW.md",
 "LICENSE",
 "MAINTAINERS.md",
 "OPEN.html",
 "README.ko.md",
 "README.md",
 "RELEASE-NOTES.md",
 "SECURITY.md",
 "START.ko.md",
 "START.md",
 "docs/.nojekyll",
 "docs/index.html",
 "media/en-home.png",
 "media/en-mobile-review.png",
 "media/en-mobile.png",
 "media/en-showcase.png",
 "media/ko-home.png",
 "media/ko-mobile-review.png",
 "media/ko-mobile.png",
 "media/ko-showcase.png",
 "package.json",
 "skill/AI-Got-Kinder-skill-preview.3.zip",
 "skill/got-kinder/SKILL.md",
 "skill/got-kinder/references/examples.md",
 "src/app.js",
 "src/index.template.html",
 "src/pins.mjs",
 "src/review.mjs",
 "src/selection-edit.mjs",
 "src/wording-diff.mjs",
 "test/review.test.mjs",
 "tools/build.mjs",
 "tools/pages-smoke.mjs",
 "tools/review-smoke.mjs",
 "tools/verify-ci.mjs"
];
const manifest='SHA256SUMS',all=[...expected,manifest].sort(), seen=[];
const dirs=new Set();
for(const file of all){const items=file.split('/');for(let i=1;i<items.length;i++)dirs.add(items.slice(0,i).join('/'));}
const at=p=>join(root,...p.split('/')),read=p=>readFileSync(at(p)),digest=b=>createHash('sha256').update(b).digest('hex');
function walk(rel=''){
 for(const name of readdirSync(at(rel))){
  const key=rel?rel+'/'+name:name,st=lstatSync(at(key));
  if(key==='.git'&&process.argv.includes('--checkout')&&st.isDirectory()&&!st.isSymbolicLink())continue;
  assert.ok(!st.isSymbolicLink(),'Symlink not permitted: '+key);
  if(st.isDirectory()){assert.ok(dirs.has(key),'Unexpected directory: '+key);walk(key);}
  else{assert.ok(st.isFile()&&all.includes(key),'Unexpected file: '+key);seen.push(key);}
 }
}
walk();assert.deepEqual(seen.sort(),all,'File set differs from fixed preview.3 release candidate allowlist');
const lines=expected.map(p=>digest(read(p))+'  '+p+'\n').join('');
assert.ok(read(manifest).equals(Buffer.from(lines)), 'Manifest must cover the fixed allowlist exactly, once, sorted, with matching hashes');
assert.equal(digest(read('OPEN.html')),'24bc8303e6dfa96ac31a9df02196eff8d2aee9c8199566bca5ea6e403556600e','Not the accepted preview.3 release candidate app');
const embedded=/href="data:application\/zip;base64,([A-Za-z0-9+/=]+)"/.exec(read('OPEN.html').toString());
assert.ok(embedded,'Missing embedded skill download');const blob=Buffer.from(embedded[1],'base64');
assert.ok(blob.equals(read('skill/AI-Got-Kinder-skill-preview.3.zip')));assert.equal(digest(blob),'14796fe0de6c9be7cf97ad188decdeef4ce8595643ea23b56b6d9f1b4ac0c2d5');
assert.equal(read('docs/.nojekyll').length,0);assert.ok(read('docs/index.html').equals(read('OPEN.html')),'Pages mirror differs from reviewed app');
for(const p of expected.filter(n=>n.endsWith('.md'))){
 const md=read(p).toString('utf8');for(const m of md.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)){
  const href=m[1];if(/^https:\/\//.test(href)||href.startsWith('#'))continue;
  assert.ok(!href.includes('..')&&expected.includes(posix.join(posix.dirname(p),href)),p+' missing/invalid link: '+href);
 }
}
for(let n=0;n<2;n++){
 const tmp=mkdtempSync(join(tmpdir(),'kinder-preview-3-build-'));try{
  for(const dir of ['src','skill'])cpSync(at(dir),join(tmp,dir),{recursive:true});
  cpSync(at('package.json'),join(tmp,'package.json'));mkdirSync(join(tmp,'tools'));
  cpSync(at('tools/build.mjs'),join(tmp,'tools','build.mjs'));
  execFileSync(process.execPath,[join(tmp,'tools','build.mjs')],{cwd:tmp});
  for(const entry of ['OPEN.html','docs/index.html']){
   assert.ok(readFileSync(join(tmp,entry)).equals(read(entry)),'Rebuild differs: '+entry);
  }
 }finally{rmSync(tmp,{recursive:true,force:true});}
}
console.log(expected.length+' checksums, fixed tree, relative links, exact preview.3 release candidate/Pages and two independent clean builds passed.');
