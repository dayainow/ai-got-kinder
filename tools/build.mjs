import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const file=path=>new URL('../'+path,import.meta.url);
const source=name=>readFileSync(file('src/'+name),'utf8');
const {version}=JSON.parse(readFileSync(file('package.json'),'utf8'));
assert.equal(version,'0.2.0-preview.3','Review the release pins and bilingual setup copy before changing versions');
const filename='AI-Got-Kinder-skill-'+version.split('-')[1]+'.zip';

// Never re-compress the reviewed archive. Pin the two readable files as well
// so a rebuild cannot ship stale downloads after a text-only change.
function reviewed(path, expected){
  const bytes=readFileSync(file('skill/'+path));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),expected,'Unreviewed release bytes: '+path);
  return bytes;
}
const zip=reviewed(filename,'14796fe0de6c9be7cf97ad188decdeef4ce8595643ea23b56b6d9f1b4ac0c2d5');
reviewed('got-kinder/SKILL.md','8f22ac1fb82be29871e08e37d8380bd1511ac2eb84ffb11faa5d79fe15c68a75');
reviewed('got-kinder/references/examples.md','9450e73103276a06fcd997bc6ea4a2f272eed815c8316a0522ac8668e73d3b5d');

const app='(()=>{\n'+['wording-diff.mjs','selection-edit.mjs','pins.mjs','review.mjs','app.js']
  .map(n=>source(n).replace(/^import .*?;\n/gm,'').replace(/^export /gm,'')).join('\n')+'\n})();';
if(/<\/script/i.test(app))throw Error('Unexpected closing tag');
const hash=createHash('sha256').update(app).digest('base64');
let html=source('index.template.html');
for(const [name,value] of Object.entries({ZIP:zip.toString('base64'),FILENAME:filename,VERSION:version,HASH:hash,APP:app})){
  const token='__'+name+'__';
  assert.equal(html.split(token).length,2,'Expected one '+token);
  html=html.replace(token,()=>value);
}
mkdirSync(file('docs'),{recursive:true});
for(const entry of ['OPEN.html','docs/index.html'])writeFileSync(file(entry),html);
