import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const r=n=>readFileSync(new URL('../src/'+n,import.meta.url),'utf8');
const app='(()=>{\n'+['wording-diff.mjs','selection-edit.mjs','pins.mjs','review.mjs','app.js'].map(n=>r(n).replace(/^import .*?;\n/gm,'').replace(/^export /gm,'')).join('\n')+'\n})();';
if(/<\/script/i.test(app))throw Error('Unexpected closing tag');
const hash=createHash('sha256').update(app).digest('base64');
writeFileSync(new URL('../OPEN.html',import.meta.url),r('index.template.html').replace('__HASH__',hash).replace('__APP__',()=>app));
