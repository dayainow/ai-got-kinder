import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {reviewPair,reviewGate,clipboardState,LIMIT} from '../src/review.mjs';
import {pinCompleteSentences} from '../src/pins.mjs';
import {captureSpan} from '../src/selection-edit.mjs';
const sample='Please do not call. Ask after 4 PM.';
const sel={start:2,end:6};
const pins=pinCompleteSentences(sample,[],sel,'en');
for(const [n,a,b] of [['empty',' ','Hi'],['empty','Hi','\n'],['tooLong','x'.repeat(LIMIT+1),'Fine'],['tooLong','Fine','x'.repeat(LIMIT+1)]])test('reject '+n+' '+a.length+'/'+b.length,()=>assert.equal(reviewPair(a,b).error,n));
test('pin accepted when literal preserved',()=>assert.equal(reviewPair(sample,'Please do not call. Could you ask after 4 PM?',pins).pinProblem,null));
test('pin mismatch fails',()=>assert.equal(reviewPair(sample,'Please call. Ask after 4 PM.',pins).pinProblem,'pinMismatch'));
test('pin duplicated in candidate fails',()=>assert.equal(reviewPair(sample,sample+' Please do not call.',pins).pinProblem,'pinMismatch'));
test('pin duplicated in both is ambiguous',()=>{const s='Hello. Hello. Another sentence.';const p=pinCompleteSentences(s,[],{start:0,end:1},'en');assert.equal(reviewPair(s,s.replace('Another','The next'),p).pinProblem,'pinAmbiguous');});
test('no false semantic validation when adjacent text contradicts exact pin',()=>{let r=reviewPair(sample,sample+" Actually, call now.",pins);assert.equal(r.pinProblem,null);assert.ok(!('meaningPreserved' in r));});
test('span rebuilds as full, exact original anchors',()=>{const s='오후 4시 이후.  좀 기다려. 🪴';const start=s.indexOf('좀');const span=captureSpan(s,start,start+5);assert.ok(span);const r=reviewPair(s,'기다려 줘',[],span);assert.equal(r.candidate,'오후 4시 이후.  기다려 줘. 🪴');});
test('stale span bound to exact original',()=>{const s=captureSpan(sample,0,6);assert.equal(reviewPair(sample+'!', 'OK', [],s).error,'badSpan');});
test('span overlapping a pin fails',()=>{const s=captureSpan(sample,0,6);assert.equal(reviewPair(sample,'Kindly',pins,s).error,'badSpan');});
test('multiline or oversized joined replacement fails',()=>{const s=captureSpan(sample,0,6);for(const d of ['Kindly\nactually', 'k'.repeat(LIMIT)])assert.equal(reviewPair(sample,d,[],s).error,'badReplacement');});
test('source/draft recoverable from diff runs without markup execution',()=>{const s='<img> &\n A 가';const d=' <script>\nB 👨‍👨‍👧';const r=reviewPair(s,d).diff.runs;assert.equal(r.filter(x=>x.kind!=='added').map(x=>x.text).join(''),s);assert.equal(r.filter(x=>x.kind!=='removed').map(x=>x.text).join(''),d);});
test('large disjoint texts use intact coarse diff',()=>{const s='a '.repeat(1000),d='b-'.repeat(1000);const r=reviewPair(s,d);assert.equal(r.diff.detail,'coarse');assert.equal(r.source,s);assert.equal(r.candidate,d);});
for(const [s,d] of [[sample,sample],['안녕','안녕하세요'],['Hi','Hello']])test('no copy before fresh explicit review for '+d,()=>{const g=reviewGate(),r=reviewPair(s,d);assert.equal(g.content('k'),null);assert.equal(g.approve('k',true),false);g.open('k',r);assert.equal(g.content('k'),null);g.approve('k',true);assert.equal(g.content('k'),d);assert.equal(g.content('changed'),null);g.approve('k',false);assert.equal(g.content('k'),null);g.approve('k',true);g.clear();assert.equal(g.content('k'),null);});
test('new comparison revokes approval even for the same text',()=>{const g=reviewGate(),r=reviewPair(sample,sample);g.open('k',r);g.approve('k',true);g.open('k',r);assert.equal(g.content('k'),null);});
test('pinned mismatch and ambiguity cannot be approved',()=>{const g=reviewGate();for(const why of ['pinMismatch','pinAmbiguous']){g.open('0',{candidate:'x',pinProblem:why});assert.equal(g.approve('0',true),false);assert.equal(g.content('0'),null);}});
test('invalid open revokes a prior approval',()=>{const g=reviewGate();g.open('0',reviewPair('a','b'));g.approve('0',true);g.open('1',reviewPair('',''));assert.equal(g.content('0'),null);assert.equal(g.content('1'),null);});
test('standalone entry is self-contained and shipped script matches CSP',()=>{const h=readFileSync(new URL('../OPEN.html',import.meta.url),'utf8');assert.ok(h.includes("connect-src 'none'"));const j=h.match(/<script>([\s\S]*?)<\/script>/)[1];assert.ok(h.includes("script-src 'sha256-"+createHash('sha256').update(j).digest('base64')+"'"));assert.doesNotMatch(h,/<(?:link|img|iframe|script)[^>]+(?:src|href)\s*=/i);});

test('clipboard requests serialize until stale successful write settles',()=>{
 const c=clipboardState(),old=c.begin(1);assert.equal(c.notice(1),'copyPending');assert.equal(c.notice(2),'copyPendingChanged');assert.equal(c.begin(2),null);assert.equal(c.finish(old,2,true),'stale');assert.equal(c.notice(2),'clipboardStale');assert.equal(c.pending,false);
 const current=c.begin(2);assert.equal(c.finish(current,2,true),'copied');assert.equal(c.notice(2),'');assert.equal(c.notice(3),'clipboardStale');
});
test('late rejection warns without exposing fallback, current rejection does not erase warning',()=>{
 const c=clipboardState(),old=c.begin(1);assert.equal(c.finish(old,2,false),'stale');assert.equal(c.notice(2),'clipboardStale');const current=c.begin(2);assert.equal(c.finish(current,2,false),'fallback');assert.equal(c.notice(2),'clipboardStale');
});
test('duplicate finish cannot settle a newer clipboard write',()=>{
 const c=clipboardState(),old=c.begin(1);assert.equal(c.finish(old,1,true),'copied');const current=c.begin(2);assert.equal(c.finish(old,2,true),'ignored');assert.equal(c.pending,true);assert.equal(c.finish(current,2,true),'copied');assert.equal(c.notice(2),'');
});
test('ordinary clipboard rejection does not imply previous clipboard change',()=>{
 const c=clipboardState();assert.equal(c.finish(c.begin(1),1,false),'fallback');assert.equal(c.notice(1),'');
});
