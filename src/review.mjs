import { compareText } from './wording-diff.mjs';
import { captureSpan, joinSpan } from './selection-edit.mjs';
import { preservesPins, pinContextPairs } from './pins.mjs';
export const LIMIT = 6000;
export function reviewPair(source,draft,pins=[],span=null){
  if(typeof source!=='string'||typeof draft!=='string'||source.length>LIMIT||draft.length>LIMIT) return {error:'tooLong'};
  if(!source.trim()||!draft.trim()) return {error:'empty'};
  let candidate=draft;
  if(span){
    if(span.source!==source || !captureSpan(source,span.start,span.end,pins))return {error:'badSpan'};
    candidate=joinSpan(span,draft);
    if(candidate===null)return {error:'badReplacement'};
  }
  const diff=compareText(source,candidate);
  const pinProblem=!preservesPins(source,candidate,pins)?'pinMismatch':
    pinContextPairs(source,candidate,pins).some(x=>x.ambiguous)?'pinAmbiguous':null;
  return {source,candidate,diff,pinProblem};
}
// One approval is bound to one explicitly opened comparison snapshot.
export function reviewGate(){
  let record=null,approved=false;
  return {
    clear(){record=null;approved=false;},
    open(key,result){record=result.error?null:{key,result};approved=false;},
    approve(key,checked){approved=Boolean(checked&&record&&key===record.key&&!record.result.pinProblem);return approved;},
    canCopy(key){return Boolean(approved&&record&&key===record.key&&!record.result.pinProblem);},
    content(key){return this.canCopy(key)?record.result.candidate:null;}
  };
}

// Serialize browser clipboard writes. The OS clipboard is outside our control:
// revocation cannot undo a write already requested or completed.
export function clipboardState(){
  let active=null, lastSuccess=null, uncertain=false;
  return {
    begin(epoch){
      if(active)return null;
      active=Object.freeze({epoch});
      return active;
    },
    get pending(){return active!==null;},
    finish(token,epoch,successful){
      if(!active||active!==token)return 'ignored';
      active=null;
      if(token.epoch!==epoch){uncertain=true;return 'stale';}
      if(successful){lastSuccess=epoch;uncertain=false;return 'copied';}
      return 'fallback';
    },
    notice(epoch){
      if(active)return active.epoch===epoch?'copyPending':'copyPendingChanged';
      if(uncertain||(lastSuccess!==null&&lastSuccess!==epoch))return 'clipboardStale';
      return '';
    }
  };
}
