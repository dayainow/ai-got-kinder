import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const entry=process.argv[2] || path.resolve('OPEN.html');
const chromiumPath=process.env.CHROMIUM_PATH;
const out=process.argv[3] || path.resolve('review-first-qa');
const url=pathToFileURL(path.resolve(entry)).href;
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:chromiumPath});
const evidence={browser:browser.version(),platform:process.platform,entry,results:[],unexpectedRequests:[],pageErrors:[]};
const test=(lang,scenario,actual)=>{let result={lang,scenario,actual};evidence.results.push(result);console.log(lang+' '+scenario+': '+actual);};
async function run(lang){
 const context=await browser.newContext({permissions:['clipboard-read','clipboard-write'],viewport:{width:1280,height:900}});
 try{
 await context.route('**/*',async r=>{const u=r.request().url();if(/^https?:|^wss?:/i.test(u)){evidence.unexpectedRequests.push(u);await r.abort();}else await r.continue();});
 const page=await context.newPage(); page.setDefaultTimeout(4000);
 page.on('pageerror',e=>evidence.pageErrors.push(String(e)));
 await page.goto(url);await page.locator("#start").click();
 const $=id=>page.locator('#'+id);
 const disabled=async id=>await $(id).isDisabled();
 const visible=async id=>await $(id).isVisible();
 const click=async id=>{await $(id).click();};
 const value=async id=>await $(id).inputValue();
 const checkClosed=async()=>{assert.ok(await disabled('copy'),'Copy enabled before valid approval');assert.equal(await $('approved').isChecked(),false,'Approval unexpectedly retained');};
 const setSelection=async(a,b)=>{$('source');await $('source').evaluate((el,[a,b])=>{el.focus();el.setSelectionRange(a,b);el.dispatchEvent(new Event('select',{bubbles:true}));},[a,b]);};
 const txt=async id=>await $(id).textContent();
 await $('lang').selectOption(lang);
 assert.equal(await page.locator('html').getAttribute('lang'),lang);
 await page.screenshot({path:path.join(out,lang+'-initial.png'),fullPage:true});
 await checkClosed(); assert.equal(await visible('reviewPanel'),false);
 if(!(await disabled('compare'))){await click('compare');await checkClosed();}
 test(lang,'empty review rejected','PASS');
 test(lang,'fresh entry', 'PASS');
 const first=lang==='ko'?'금요일 오후 4시 전엔 전화하지 마세요.':'No calls before 4 PM on Friday.';
 const rough=lang==='ko'?'🚲 도착 시각만 알려줘.':'🚲 Tell me the arrival time only.';
 const better=lang==='ko'?'🚲 도착 시각만 알려 줘.':'🚲 Please tell me the arrival time only.';
 const source=first+'\n'+rough;
 const draft=first+'\n'+better;
 await $('source').fill(source);
 await $('draft').fill(draft);
 await checkClosed();
 await click('compare');assert.equal(await visible('reviewPanel'),true);
 assert.equal(await txt('before'),source);assert.equal(await txt('after'),draft);
 await checkClosed(); 
 await page.screenshot({path:path.join(out,lang+'-unapproved.png'),fullPage:true});
 await $('approved').check();assert.equal(await disabled('copy'),false);
 await click('copy');assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),draft);
 const paste=await context.newPage();await paste.goto('about:blank');await paste.setContent('<textarea id="editor" aria-label="Independent paste field"></textarea>');
 await paste.locator('#editor').focus();await paste.keyboard.press('Control+V');
 assert.equal(await paste.locator('#editor').inputValue(),draft);
 await paste.close();await page.bringToFront();
 test(lang,'whole message review + clipboard roundtrip','PASS');
 await click('closeReview');await checkClosed();assert.equal(await visible('reviewPanel'),false);
 await click('compare');await $('approved').check();await $('draft').fill(draft+'!');
 await checkClosed();
 await click('compare');await $('approved').check();await $('source').fill(source+'!');
 await checkClosed();test(lang,'close/source/draft edit revokes previous review','PASS');
 await $('source').fill(source);await $('draft').fill(draft);
 // switch language to other while holding editor input; verify edit survives and review revokes
 await click('compare');await $('approved').check();
 await $('lang').selectOption(lang==='ko'?'en':'ko');
 assert.equal(await value('source'),source);assert.equal(await value('draft'),draft);
 await checkClosed();await $('lang').selectOption(lang);
 test(lang,'language change preserves inputs and cannot transfer stale approval','PASS');
 // Sample cancel, should not replace source or draft. Auto-dismiss any explicit confirm.
 const dismiss=d=>d.dismiss();page.on('dialog',dismiss);
 await click('example');page.off('dialog',dismiss);
 assert.equal(await value('source'),source);assert.equal(await value('draft'),draft);
 test(lang,'example does not silently overwrite occupied editor','PASS');
 // Review uncertainty revokes copy, regardless of whether draft restored or retained.
 await click('compare');await $('approved').check();
 await click('unsure');await checkClosed();
 test(lang,'unsure action revokes copy','PASS');
 // Pinned unchanged sentence cannot disappear.
 await $('source').fill(source);await $('draft').fill(rough);
 await page.locator('#desk details summary').click();
 await setSelection(0,first.length);await click('pin');
 await click('compare');
 await checkClosed();
 const canCheck=!(await disabled('approved')) && await visible('approved');
 if(canCheck){
   // Try approval; copy must remain disabled on literal mismatch.
   await $('approved').check();
   assert.equal(await disabled('copy'),true,'Pinned sentence mismatch still authorizes Copy');
 }
 test(lang,'pin literal mismatch blocks copying','PASS');
 // Pin stays unchanged in selected-span review. Existing draft must not be silently discarded.
 await $('draft').fill('');
 await setSelection(first.length+1,source.length);
 await click('span');
 await $('draft').fill(better);
 await click('compare');
 assert.equal(await visible('reviewPanel'),true);
 assert.equal(await txt('before'),source);assert.equal(await txt('after'),draft);
 await checkClosed();
 await $('approved').check();assert.equal(await disabled('copy'),false);
 await click('copy');assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),draft);
 test(lang,'selected-span exact reconstruction + literal pin kept','PASS');
 assert.ok(await $('source').getAttribute('readonly')!==null);
 const capturedMode=await txt('modeNote');assert.ok(capturedMode.includes(rough));
 await setSelection(0,first.length);assert.equal(await txt('modeNote'),capturedMode);
 await click('copy');assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),draft);
 test(lang,'visible fixed span survives mere selection change without changing reviewed text','PASS');
 await click('whole');await checkClosed();
 test(lang,'mode change invalidates approval','PASS');
 // Duplicate literal pins must remain ambiguous even when exact occurrence count stays constant.
 const dup=first+'\n'+first+'\n'+rough;
 const dupDraft=first+'\n'+first+'\n'+better;
 await click('unpin');await $('source').fill(dup);await $('draft').fill(dupDraft);
 await setSelection(0,first.length);await click('pin');await click('compare');
 assert.equal(await visible('reviewPanel'),true);await checkClosed();
 if(!(await disabled('approved'))) {await $('approved').check();assert.equal(await disabled('copy'),true);}
 test(lang,'duplicate pinned occurrence cannot be authorized when ambiguous','PASS');
 // Reload must clear private text, approvals & clipboard state only managed in memory.
 await page.reload();await click("start");assert.equal(await value('source'),'');assert.equal(await value('draft'),'');await checkClosed();
 await $('lang').selectOption(lang);
 const store=await page.evaluate(()=>({local:localStorage.length,session:sessionStorage.length}));
 assert.deepEqual(store,{local:0,session:0});
 test(lang,'refresh clears unsaved content, no local/session storage','PASS');
 // Accessibility checks: visible textarea, name via aria snapshot.
 const snapshot=await page.locator('body').ariaSnapshot();
 await fs.promises.writeFile(path.join(out,lang+'-aria.txt'),snapshot);
 assert.ok(snapshot.includes('textbox'), 'No accessible textboxes in tree');
 const unnamed=await page.evaluate(()=>Array.from(document.querySelectorAll('button, textarea, input, select')).filter(e=>e.offsetWidth&&e.offsetHeight&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')&&!(e.labels?.length)&&!(e.textContent.trim())).map(e=>e.id||e.tagName));
 assert.deepEqual(unnamed,[],'Visible controls lacking obvious accessible label');
 await page.setViewportSize({width:375,height:812});
 await page.screenshot({path:path.join(out,lang+'-mobile.png'),fullPage:true});
 const oversize=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 assert.equal(oversize,false,'Page has horizontal overflow on 375px viewport');
 test(lang,'accessible-tree textboxes/obvious labels, 375px viewport without overflow','PASS');
 // Fresh model-free sample onboarding in each locale.
 await click('example');
 assert.ok((await value('source')).trim());assert.ok((await value('draft')).trim());await checkClosed();
 await click('compare');assert.equal(await visible('reviewPanel'),true);await checkClosed();
 assert.equal(await txt('before'),await value('source'));assert.equal(await txt('after'),await value('draft'));
 await page.screenshot({path:path.join(out,lang+'-mobile-review.png'),fullPage:true});
 test(lang,'fresh built-in sample needs explicit review before copy','PASS');
 // Inject failing Clipboard API to test recovery path in real browser.
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new DOMException('Denied','NotAllowedError')}}}));
 await $('approved').check();await click('copy');
 assert.equal(await visible('manualBox'),true);assert.equal(await value('manual'),await txt('after'));
 await $('draft').fill((await value('draft'))+'!');
 assert.equal(await visible('manualBox'),false);await checkClosed();
 test(lang,'simulated clipboard denial exposes reviewed exact text only, revoked upon edit','PASS');
 // Same-text review is not exempt.
 await page.reload();await click("start");await $('lang').selectOption(lang);
 await $('source').fill(source);await $('draft').fill(source);await checkClosed();
 await click('compare');await checkClosed();assert.equal(await txt('before'),source);assert.equal(await txt('after'),source);
 await $('approved').check();await click('closeReview');await checkClosed();
 test(lang,'identical source and draft still require visible explicit comparison','PASS');
 // Work example screenshot: compare before approval.
 await page.reload();await click("start");await $('lang').selectOption(lang);await page.setViewportSize({width:1280,height:900});
 await $('sample').selectOption('work');await click('example');await click('compare');await checkClosed();
 await page.screenshot({path:path.join(out,lang+'-showcase.png'),fullPage:true});
 await $('reviewPanel').screenshot({path:path.join(out,lang+'-showcase-review-crop.png')});
 // Failure fallback: closing must hide and clear the manual field.
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new DOMException('Denied','NotAllowedError')}}}));
 await $('approved').check();await click('copy');assert.equal(await visible('manualBox'),true);
 assert.equal(await value('manual'),await txt('after'));
 assert.equal(await $('manual').evaluate(e=>e.selectionStart),0);
 assert.equal(await $('manual').evaluate(e=>e.selectionEnd),(await value('manual')).length);
 await click('closeReview');await checkClosed();assert.equal(await visible('manualBox'),false);assert.equal(await value('manual'),'');
 test(lang,'simulated clipboard denial selects exact full snapshot; close clears fallback','PASS');
 // Deferred clipboard resolution/rejection must not surface obsolete app success or fallback.
 for(const reject of [true,false]){
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>new Promise((resolve,reject)=>{window.__done=resolve;window.__fail=reject;})}})); 
  await click('compare');await $('approved').check();await click('copy');
  assert.equal(await disabled('copy'),true);
  await $('draft').fill((await value('draft'))+'!');
  assert.equal(await visible('reviewPanel'),false);await checkClosed();
  const oldStatus=await txt('status');const waitWarning=await txt('clipboardNotice');assert.ok(waitWarning);
  if(reject) await page.evaluate(()=>window.__fail(new Error('Simulated delayed rejection')));
  else await page.evaluate(()=>window.__done());
  await page.waitForTimeout(40);
  assert.equal(await visible('manualBox'),false);assert.equal(await value('manual'),'');assert.equal(await txt('status'),oldStatus);await checkClosed();assert.ok(await txt('clipboardNotice'));assert.notEqual(await txt('clipboardNotice'),waitWarning);
 }
 test(lang,'simulated late clipboard success/rejection cannot resurrect stale review/status/fallback','PASS');

 // Delay a genuine Clipboard API write, allowing a different draft to be approved
 // while the earlier request is pending. It must not be allowed to overlap.
 await page.reload();await click("start");await $('lang').selectOption(lang);
 await $('source').fill(source);await $('draft').fill(draft);await click('compare');await $('approved').check();
 await page.evaluate(()=>{
  const native=navigator.clipboard;window.__native=native;window.__writes=[];
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
    writeText:text=>{window.__writes.push(text);return new Promise((resolve,reject)=>{
      window.__release=()=>native.writeText(text).then(resolve,reject);
    });},readText:()=>native.readText()
  }});
 });
 await click('copy');assert.equal(await disabled('copy'),true);
 const firstNotice=await txt('clipboardNotice');assert.ok(firstNotice);
 const newer=draft+'!';await $('draft').fill(newer);
 const changedNotice=await txt('clipboardNotice');assert.ok(changedNotice&&changedNotice!==firstNotice);
 await click('compare');await $('approved').check();assert.equal(await disabled('copy'),true);
 // Attempt a keyboard interaction and an explicit handler invocation while pending.
 await $('approved').focus();await page.keyboard.press('Tab');
 await $('copy').evaluate(e=>e.onclick());assert.deepEqual(await page.evaluate(()=>window.__writes),[draft]);
 await page.evaluate(()=>window.__release());await page.waitForFunction(()=>!document.getElementById('copy').disabled);
 assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),draft,'Old real write must not be misrepresented as undone.');
 const stale=await txt('clipboardNotice');assert.ok(stale&&stale!==changedNotice);
 assert.equal(await $('clipboardNotice').getAttribute('role'),'alert');
 assert.equal(await $('approved').isChecked(),true);assert.equal(await value('manual'),'');
 assert.notEqual(await txt('status'),lang==='ko'?'검토한 전체 초안을 복사했어요. 어디에도 전송하지 않았어요.':'Reviewed full draft copied. Nothing was sent.');
 // Switching language must preserve the warning, though it revokes review.
 await $('lang').selectOption(lang==='ko'?'en':'ko');assert.ok(await txt('clipboardNotice'));await checkClosed();
 await $('lang').selectOption(lang);assert.equal(await txt('clipboardNotice'),stale);
 await click('compare');await $('approved').check();assert.equal(await disabled('copy'),false);
 await click('copy');assert.deepEqual(await page.evaluate(()=>window.__writes),[draft,newer]);await page.evaluate(()=>window.__release());
 await page.waitForFunction(()=>!document.getElementById('copy').disabled);
 assert.equal(await txt('clipboardNotice'),'');assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),newer);
 const outTab=await context.newPage();await outTab.goto('about:blank');await outTab.setContent('<textarea id="editor" aria-label="Independent paste field"></textarea>');await outTab.locator('#editor').focus();await outTab.keyboard.press('Control+V');assert.equal(await outTab.locator('#editor').inputValue(),newer);await outTab.close();await page.bringToFront();
 // Revoking current approval does not erase the successful copy.
 await click('closeReview');await checkClosed();assert.equal(await txt('clipboardNotice'),stale);
 assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),newer);
 await page.screenshot({path:path.join(out,lang+'-clipboard-stale.png'),fullPage:true});
 test(lang,'injected delay of genuine clipboard write: old bytes confirmed, serialized new copy, warning persistent and real Ctrl+V exact','PASS');
 await page.screenshot({path:path.join(out,lang+'-reload.png'),fullPage:true});
 }finally{await context.close();}
}
try{
 for(const lang of ['ko','en']){
  try{await run(lang)}catch(err){evidence.results.push({lang,actual:'FAIL',error:err.stack});console.error(err.stack);process.exitCode=1;}
 }
 assert.deepEqual(evidence.unexpectedRequests,[],'Unexpected HTTP/WebSocket request');assert.deepEqual(evidence.pageErrors,[],'Page JS error');
}catch(e){console.error(e.stack);process.exitCode=1;}
finally{await browser.close();fs.writeFileSync(path.join(out,'evidence.json'),JSON.stringify(evidence,null,2)+'\n');}
