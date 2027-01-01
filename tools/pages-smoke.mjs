// Optional maintainer check. Fictional text only; offline file and private loopback HTTP.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),bytes=readFileSync(new URL('../docs/index.html',import.meta.url));
const archiveName='AI-Got-Kinder-skill-preview.3.zip';
const archive=readFileSync(new URL('../skill/'+archiveName,import.meta.url));
assert.equal(createHash('sha256').update(archive).digest('hex'),'14796fe0de6c9be7cf97ad188decdeef4ce8595643ea23b56b6d9f1b4ac0c2d5');
async function checkDownload(page){
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#getSkill').click()]);
 assert.equal(download.suggestedFilename(),archiveName);
 assert.ok(readFileSync(await download.path()).equals(archive),'Downloaded ZIP differs from the reviewed skill');
 assert.equal(await page.locator('[data-t="testLink"]').getAttribute('href'),'https://github.com/dayainow/ai-got-kinder/blob/v0.2.0-preview.3/RELEASE-NOTES.md');
 const evidence=await page.locator('[data-t="hostResult"]').textContent();
 assert.ok(evidence.includes('preview.3')&&evidence.includes('36')&&evidence.includes('10')&&evidence.includes('/got-kinder')&&evidence.includes('Claude'));
}
const logs=[],prefix='/ai-got-kinder/';
const server=createServer((req,res)=>{
 logs.push([req.method,req.url]);
 if(req.method==='GET'&&req.url===prefix){res.writeHead(200,{'content-type':'text/html;charset=utf-8','cache-control':'no-store'});res.end(bytes);}
 else {res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port+prefix;let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});const result=[];
 for(const lang of ['ko','en']){
  const locale=lang==='ko'?'ko-KR':'en-US';
  const offline=await browser.newContext({locale,offline:true});
  const filePage=await offline.newPage(),fileRequests=[];
  filePage.on('request',request=>fileRequests.push(request.url()));
  const fileURL=new URL('../OPEN.html',import.meta.url).href;
  await filePage.goto(fileURL);
  assert.equal(await filePage.locator('#lang').inputValue(),lang);
  await checkDownload(filePage);
  assert.deepEqual(fileRequests,[fileURL]);
  await offline.close();

  const c=await browser.newContext({locale,permissions:['clipboard-read','clipboard-write']});
  const req=[],err=[];c.on('request',r=>req.push([r.method(),r.url(),r.resourceType()]));const p=await c.newPage();
  p.on('pageerror',e=>err.push(String(e)));p.on('websocket',()=>err.push('unexpected websocket'));
  const l=id=>p.locator('#'+id),r=await p.goto(url);assert.equal(r.status(),200);assert.ok((await r.body()).equals(bytes));assert.equal(await l('lang').inputValue(),lang);
  await checkDownload(p);
  assert.equal(await l('optionalDesk').isVisible(),false);
  await l('guideInstall').focus();await p.keyboard.press('Enter');
  assert.equal(await p.evaluate(()=>document.activeElement.id),'installTitle');
  assert.equal(await l('howto').evaluate(e=>e.open),true);
  await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement===document.querySelector('#howto summary')),true);

  for(const scene of ['trade','work','life']){const b=p.locator('[data-case="'+scene+'"]');await b.focus();await p.keyboard.press('Enter');assert.equal(await b.getAttribute('aria-pressed'),'true');}
  await l('tryFour').click();assert.equal(await l('copy').isDisabled(),true);assert.equal(await l('before').textContent(),await l('source').inputValue());const source=await l('source').inputValue(),old=await l('draft').inputValue();
  assert.notEqual(source,old);await l('unsure').click();assert.equal(await l('draft').inputValue(),old);
  const draft=source;
  await l('draft').fill(draft);await l('compare').click();assert.equal(await l('copy').isDisabled(),true);assert.equal(await l('after').textContent(),draft);
  await l('approved').check();await l('copy').click();await p.waitForFunction(()=>document.getElementById('status').textContent.includes(document.documentElement.lang==='ko'?'복사했어요':'copied'));
  const other=await c.newPage();await other.setContent('<textarea aria-label="Paste target"></textarea>');await other.locator('textarea').focus();await other.keyboard.press('Control+V');assert.equal(await other.locator('textarea').inputValue(),draft);await other.close();
  await p.bringToFront();await l('draft').fill(draft+'!');assert.equal(await l('copy').isDisabled(),true);
  assert.deepEqual(await p.evaluate(async()=>[localStorage.length,sessionStorage.length,(await indexedDB.databases()).length,(await caches.keys()).length,(await navigator.serviceWorker.getRegistrations()).length]),[0,0,0,0,0]);assert.deepEqual(await c.cookies(),[]);
  await p.reload();assert.equal(await l('draft').inputValue(),'');assert.equal(await l('source').inputValue(),'');
  assert.deepEqual(req,[['GET',url,'document'],['GET',url,'document']]);assert.deepEqual(err,[]);
  result.push({lang,exactZIPFileAndLoopback:true,exactReviewedPaste:true,revocation:true,startOver:true,storageEmpty:true,documentGets:2,noApplicationRequests:true});await c.close();
 }
 assert.ok(logs.every(([m,u])=>m==='GET'&&(u===prefix||u==='/favicon.ico')));assert.equal(logs.filter(([m,u])=>u===prefix).length,4);
 console.log(JSON.stringify({browser:browser.version(),result,serverRequests:logs,scope:'Offline ZIP and loopback HTTP; no hosted HTTPS, native app or model test.'},null,2));
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
