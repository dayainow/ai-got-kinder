// Optional maintainer check. Synthetic text only. Uses a private loopback HTTP server.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),bytes=readFileSync(new URL('../docs/index.html',import.meta.url));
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
  const c=await browser.newContext({locale:lang==='ko'?'ko-KR':'en-US',permissions:['clipboard-read','clipboard-write']});
  const req=[],err=[];c.on('request',r=>req.push([r.method(),r.url(),r.resourceType()]));const p=await c.newPage();
  p.on('pageerror',e=>err.push(String(e)));p.on('websocket',()=>err.push('unexpected websocket'));
  const l=id=>p.locator('#'+id),r=await p.goto(url);assert.equal(r.status(),200);assert.ok((await r.body()).equals(bytes));assert.equal(await l('lang').inputValue(),lang);
  const downloadEvent=p.waitForEvent('download');await l('getSkill').click();const download=await downloadEvent;
  assert.equal(download.suggestedFilename(),'AI-Got-Kinder-skill-preview.2.zip');const dlpath=await download.path();assert.equal(createHash('sha256').update(readFileSync(dlpath)).digest('hex'),'7607a3eaa6c30bad897aba64cbcef5f65bec4693399fdc488d6072c2cdc36cca');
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
  result.push({lang,exactReviewedPaste:true,revocation:true,startOver:true,storageEmpty:true,documentGets:2,noApplicationRequests:true});await c.close();
 }
 assert.ok(logs.every(([m,u])=>m==='GET'&&(u===prefix||u==='/favicon.ico')));assert.equal(logs.filter(([m,u])=>u===prefix).length,4);
 console.log(JSON.stringify({browser:browser.version(),result,serverRequests:logs,scope:'Loopback HTTP only; no hosted HTTPS, native app or model test.'},null,2));
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
