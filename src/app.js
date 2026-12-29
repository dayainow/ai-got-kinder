'use strict';
const $=id=>document.getElementById(id);
const fields={s:$('source'),d:$('draft')};
let lang='ko',pins=[],span=null,rev=0,actions=0;const gate=reviewGate(),clipboard=clipboardState();
const korean=Object.fromEntries([...document.querySelectorAll('[data-t]')].map(e=>[e.dataset.t,e.textContent]));
const en={skip:'Skip to original',language:'Language',badge:'Offline · Review-first beta candidate',title:'Soften the tone. Check the promise.',intro:'Read your original and proposed edit side by side. You decide whether to use it.',s1:'1. Add your original and draft',guide:'Paste your own edit or a draft from elsewhere. This editor does not generate or send messages.',sampleLabel:'Try an example',life:'Everyday · change of plans',work:'Work · deadline check',example:'Load into empty editor',source:'Original',limit:'Up to 6,000 UTF-16 units per text. Reloading clears the editor.',optional:'Optional: edit just one passage or protect a sentence',selectHint:'Select text in the original. Protecting a sentence blocks app copy if its text changes or its position is ambiguous. It does not protect meaning.',pin:'Protect selected sentence',unpin:'Remove all protections',span:'Edit only selected passage',whole:'Return to full draft',compare:'2. Compare both texts',s2:'2. Review what changed',fullDraft:'Full draft to review',changeTitle:'Text changes · strikethrough = removed, underline = added',check:'Check who does what, deadlines, permissions, refusals, and how strongly each person feels.',attest:'I read both texts and choose to use this draft.',copy:'Copy reviewed draft',unsure:'Not sure · return to editing',close:'Close comparison',manual:'Clipboard unavailable. Select and copy the reviewed text below.',privacy:'No account, saving, or automatic sending. Copied text is subject to your device’s clipboard settings.'};
Object.assign(en,{"skip": "Skip to main content", "language": "한국어 / English", "guideLabel": "How it works", "private": "Experimental preview", "type": "A writing skill for Korean & English", "line1": "Softer words.", "line2": "Clear boundaries.", "intro": "Add the skill to the AI you already use. Polish the reply you hesitate to send, right in your chat.", "getSkill": "Get skill ZIP", "how": "Setup guide", "tryFour": "Compare this example", "sceneLabel": "Written examples · Not live AI", "life": "Friends", "work": "At work", "trade": "Resale", "originalCase": "Before", "refinedCase": "After", "installTitle": "Add it to your AI", "installLead": "In a new Claude web chat, type /got-kinder, select it from the menu, then paste your original. Check the meaning before sending.", "routes": "Installation by tool", "howClaude": "On eligible accounts, go to Plugins → Add → Upload plugin and choose the ZIP. If the option is missing, check your account or workspace’s skill settings.", "howAgent": "Unzip it. Put the got-kinder folder in your project’s .claude/skills/ (Claude Code) or .agents/skills/ (Codex). In a new session, use /got-kinder or $got-kinder respectively. Back up any existing folder of that name first.", "howGPT": "Direct installation in personal ChatGPT is unverified. If skill upload is unavailable, copy the instructions from SKILL.md into a new chat.", "availability": "Downloading the ZIP does not install a skill or send your text to an AI.", "start": "Compare a message of my own", "wlabel": "INPUT", "s1": "Original and draft", "p1": "Write", "p2": "Compare", "p3": "Approve & copy", "sampleLabel": "Practice", "example": "Load example", "compare": "Compare both texts →", "rlabel": "COMPARE", "s2": "Read what changed", "dlabel": "APPROVE", "deltaTitle": "Changed wording", "removedLabel": "Removed", "addedLabel": "Added", "guide": "Paste your own edit or a draft from elsewhere. Nothing is generated or sent by this page.", "privacy": "This demo does not save or send your text. An installed skill runs under your AI provider’s privacy policy."});
Object.assign(en,{"codeSetup": "Unzip and place the got-kinder folder at this project path. In a new session, call /got-kinder.", "codexSetup": "Unzip and place the got-kinder folder at this project path. In a new session, call $got-kinder.", "availability": "Back up an existing skill of the same name. The download alone does not install it or send any text.", "authored": "Written example, not live AI", "introText": "Korean & English writing skill", "originalCase": "What you wrote", "refinedCase": "A gentler draft", "keep": "Before sending", "tryFour": "Compare the wording", "host": "In Claude", "stepInstall": "Download the skill ZIP and add it to Claude.", "stepChoose": "Select this command in a new chat, then paste your message.", "stepRead": "Read the draft alongside your original before sending.", "how": "Setup by tool", "sceneLabel": "Written examples, not live AI output.", "installTitle": "Install the skill", "tested": "In a real trial", "hostResult": "We explicitly called the skill in six Claude web chats. Two reviewers agreed that four drafts were useful and faithful.", "driftExample": "One Korean draft turned a definite plan into an intention. If a decision starts sounding tentative, keep your original wording.", "testLink": "Read the test notes", "own": "Compare your own", "ownIntro": "Already have two versions? Check exactly what changed here.", "start": "Enter two texts"});
const msg={
  ko:{copyPending:'복사 처리 중이에요. 완료될 때까지 클립보드에는 이전 글이 남을 수 있어요. 새 복사와 붙여넣기를 기다려 주세요.',copyPendingChanged:'이전 초안의 복사 요청이 아직 끝나지 않았어요. 클립보드에 이전 글이 들어갈 수 있어요. 완료될 때까지 새 복사와 붙여넣기를 기다려 주세요.',clipboardStale:'클립보드에 이전에 승인한 초안이 남아 있거나 다른 글이 들어 있을 수 있어요. 복사 취소로 기존 클립보드를 지우지는 않았어요. 다시 검토하고 복사한 뒤 붙여넣은 내용을 확인하세요.',draft:'내가 검토할 초안',replacement:'선택한 구절의 대체 문구',empty:'원문과 초안을 모두 입력해 주세요.',tooLong:'원문이나 초안이 6,000자를 넘었어요. 줄여 주세요.',badSpan:'원문 전체가 아닌 한 줄 안의 구절을 선택해 주세요. 고정한 문장과 겹치거나 단어 양끝에 공백이 있으면 사용할 수 없어요.',badReplacement:'대체 문구는 비지 않은 한 줄이어야 하고, 합친 글은 6,000자를 넘을 수 없어요.',pinMismatch:'고정한 문장이 다르거나 횟수·순서·경계가 바뀌었어요. 초안을 고치기 전에는 복사할 수 없어요.',pinAmbiguous:'고정한 문장이 여러 번 나와 어느 위치인지 확인할 수 없어요. 구체적인 문장을 선택하거나 고정을 풀고 다시 검토하세요.',base:'글자 차이만 보여줘요. 뜻이 같은지 자동으로 판정하지 않아요.',same:'두 글의 글자는 같아요. 복사하려면 원문을 확인해 주세요.',coarse:'변경 범위가 커서 큰 덩어리로 표시했어요. 두 글 전체를 읽어 주세요.',select:'원문에서 고정할 문장을 선택하세요. 최대 6개, 각 160자까지 고정할 수 있어요.',occupied:'작성 중인 글은 그대로 두었어요. 예시는 두 입력칸이 비어 있을 때만 열려요.',draftOccupied:'초안이 있어서 구절 모드로 바꾸지 않았어요. 새 구절로 작업하려면 먼저 초안을 따로 보관하고 입력칸을 비우세요.',spanMode:'선택한 구절만 교체해요. 원문은 잠겨 있어요. 선택 구절: ',pinMode:'고정한 문장이 있어 원문 입력을 잠갔어요. 원문을 고치려면 고정을 모두 해제하세요.',changed:'글이나 설정이 바뀌었어요. 다시 대조한 뒤 복사하세요.',copied:'검토한 전체 초안을 복사했어요. 어디에도 전송하지 않았어요.',closed:'대조를 닫고 복사 승인을 해제했어요.',unsure:'복사 승인을 해제했어요. 원문을 참고해 초안을 고치거나 사용하지 마세요.',fallback:'기기에서 자동 복사를 허용하지 않아 직접 복사할 수 있는 칸을 열었어요.',unsupported:'이 브라우저에서는 구절 선택이나 고정을 지원하지 않아요. 전체 초안 대조는 사용할 수 있어요.'},
  en:{copyPending:'Copy in progress. The clipboard may contain earlier text. Wait for completion before copying or pasting again.',copyPendingChanged:'The earlier copy is still pending. An earlier draft may end up on the clipboard. Wait before copying or pasting again.',clipboardStale:'The clipboard may still contain a previously approved draft or other text. Revoking approval does not erase the clipboard. Review and copy again, then check what you paste.',draft:'Draft to review',replacement:'Replacement for selected passage',empty:'Enter both the original and a draft.',tooLong:'Shorten your text to 6,000 UTF-16 units or less.',badSpan:'Select a passage within one line, not the entire original. Avoid overlap with a protected sentence or whitespace at either end.',badReplacement:'Use one nonempty line; the reassembled draft must fit within 6,000 UTF-16 units.',pinMismatch:'A protected sentence differs or its count, order, or word boundary changed. Fix the draft before copying.',pinAmbiguous:'The protected sentence appears more than once. Select a more specific sentence or remove protection and compare again.',base:'These are text differences, not a verdict that the meaning is the same.',same:'The two texts are identical. Read the original before copying.',coarse:'Large change: highlighted as a block. Read the two full texts.',select:'Select a sentence in the original. Up to 6 protected sentences, each up to 160 UTF-16 units.',occupied:'Your work was kept. Examples load only when both fields are empty.',draftOccupied:'Your draft was kept. To work on a passage, save your draft elsewhere and clear the draft field first.',spanMode:'Only the selected passage will be replaced. The original is locked. Passage: ',pinMode:'The original is locked while a sentence is protected. Remove protection to edit it.',changed:'Text or settings changed. Compare again before copying.',copied:'Reviewed full draft copied. Nothing was sent.',closed:'Comparison closed and copy approval cleared.',unsure:'Approval cleared. Revise the draft using the original, or leave it unused.',fallback:'Clipboard access was unavailable. A field for manual copying is now open.',unsupported:'This browser cannot protect or select passages. Full-draft comparison is available.'}
};
const examples={"ko": {"life": ["불러줘서 고마워. 나 그날 약속 있어. 못 가.", "불러줘서 고마워. 나 그날은 약속이 있어서 못 가.", "못 간다는 답은 그대로인가요? 원문에 없던 ‘다음엔 꼭’이라는 약속은 하지 않았어요."], "work": ["파일 전체 말고 표 2만 다시 보내 주세요.", "표 2만 다시 보내 주시겠어요? 파일 전체는 필요 없어요.", "부탁하는 말투로 바꿔도, 다시 보내 달라는 건 표 2뿐이에요."], "trade": ["토요일 오전만 돼요. 오후엔 거래 못 해요.", "토요일은 오전에만 거래할 수 있어요. 오후에는 거래가 안 돼요.", "가능한 시간은 오전뿐. 다른 시간도 된다는 여지를 남기지 않았어요."]}, "en": {"life": ["Thanks for inviting me. I have plans that day. I can’t come.", "Thanks for inviting me. I have plans that day, so I can’t make it.", "Is the answer still no? There’s no new promise to come next time."], "work": ["Don’t send the whole file. Just send table 2 again.", "Could you resend just table 2? I don’t need the whole file.", "The request sounds gentler, but it still covers only table 2."], "trade": ["Only Saturday morning works. I can’t meet in the afternoon.", "Saturday morning is my only option; I can’t meet that afternoon.", "Saturday morning is still the only option; no extra slot is offered."]}};
const sceneCopy={ko:{life:['친구의 초대를 거절할 때','불러줘서 고마워. ','못 가.'],work:['표 하나만 다시 부탁할 때','표 2만 다시 보내 주시겠어요? ','표 2만'],trade:['거래 시간을 정할 때','토요일은 오전에만 거래할 수 있어요. ','오전에만']},en:{life:['Turning down an invitation','Thanks for inviting me. ','I can’t make it.'],work:['Asking for just one table','Could you resend just table 2? ','just table 2'],trade:['Setting a time for pickup','Saturday morning is my only option; ','my only option']}};
function writeDraft(line,split,focus){const root=$('caseDraft');root.replaceChildren();for(const text of [split,line.slice(split.length)]){const s=document.createElement('span');s.className='sentence';const pos=text.indexOf(focus);if(pos===-1)s.textContent=text;else {s.append(text.slice(0,pos));const mark=document.createElement('mark');mark.textContent=focus;s.append(mark,text.slice(pos+focus.length));}root.append(s);}}
let scene="life";
function showScene(next){scene=next;const [o,d,n]=examples[lang][scene];$("caseSource").textContent=o;const [heading,first,focus]=sceneCopy[lang][scene];$("mainTitle").textContent=heading;writeDraft(d,first,focus);$("caseNote").textContent=n;$("sceneNo").textContent="0"+(["life","work","trade"].indexOf(scene)+1)+" / 03";for(const b of document.querySelectorAll("[data-case]"))b.setAttribute("aria-pressed",String(b.dataset.case===scene));$("caseNav").ariaLabel=lang==="ko"?"예시 선택":"Choose an example";}
const m=k=>msg[lang][k];
function tell(k){
 const target=k==='occupied'?$('inputFeedback'):!$('reviewPanel').hidden?$('reviewFeedback'):$('editFeedback');
 if($('status').parentNode!==target)target.append($('status'));
 $('status').textContent=k?m(k):'';
}
if(typeof ResizeObserver==='function')new ResizeObserver(()=>{document.documentElement.style.setProperty('--notice-space',Math.ceil($('clipboardNotice').getBoundingClientRect().height+16)+'px');}).observe($('clipboardNotice'));
function clipboardNotice(){const n=clipboard.notice(actions);const t=n?m(n):'';if($('clipboardNotice').textContent!==t)$('clipboardNotice').textContent=t;}
function key(){return JSON.stringify([rev,lang,fields.s.value,fields.d.value,pins,span?[span.source,span.start,span.end]:null]);}
function hideManual(){$('manualBox').hidden=true;$('manual').value='';}
function invalidate(k){
  rev++;actions++;gate.clear();$('approved').checked=false;$('approved').disabled=true;$('copy').disabled=true;$('reviewPanel').hidden=true;
  for(const id of ['before','after','changes','warning'])$(id).replaceChildren();
  hideManual();tell(k);clipboardNotice();
}
function syncMode(){
  $('draftLabel').textContent=m(span?'replacement':'draft');fields.s.readOnly=Boolean(span||pins.length);
  const hasSegmenter=typeof globalThis.Intl?.Segmenter==='function';const canSpan=hasSegmenter&&typeof ''.isWellFormed==='function';
  $('unpin').disabled=!pins.length;$('whole').disabled=!span;$('pin').disabled=!hasSegmenter||Boolean(span);$('span').disabled=!canSpan||Boolean(span);
  $('pins').replaceChildren(...pins.map(p=>{let li=document.createElement('li');li.textContent=fields.s.value.slice(p.start,p.end);return li;}));
  $('modeNote').textContent=span?m('spanMode')+span.segment:pins.length?m('pinMode'):!canSpan?m('unsupported'):'';
}
function locale(){
  lang=$('lang').value==='en'?'en':'ko';document.documentElement.lang=lang;document.title=lang==='ko'?'AI Got Kinder · 말투 다듬기 스킬':'AI Got Kinder · Writing skill';
  for(const el of document.querySelectorAll('[data-t]'))el.textContent=(lang==='ko'?korean:en)[el.dataset.t];
  fields.s.placeholder=lang==='ko'?'처음 전하려던 문장을 여기에…':'What did you originally mean to say?';
  fields.d.placeholder=lang==='ko'?'보내기 전 확인하고 싶은 문장을 여기에…':'Paste the version you are considering sending…';
  invalidate();syncMode();showScene(scene);
}
$('lang').onchange=locale;
for (const f of [fields.s,fields.d])f.addEventListener('input',()=>{
  const visible=!$('reviewPanel').hidden;
  invalidate(visible?'changed':null);syncMode();
});
$('example').onclick=()=>{
  if(fields.s.value||fields.d.value){tell('occupied');return;}
  const which=$('sample').value;[fields.s.value,fields.d.value]=examples[lang][which];invalidate();syncMode();$('status').textContent=examples[lang][which][2];
};
function openDesk(){ $('optionalDesk').hidden=false;$('start').setAttribute('aria-expanded','true'); }
$('start').onclick=()=>{openDesk();fields.s.focus();};
$('guideInstall').onclick=e=>{e.preventDefault();$('howto').open=true;$('installTitle').focus({preventScroll:true});$('installGuide').scrollIntoView({block:'start'});};
for(const b of document.querySelectorAll('[data-case]'))b.onclick=()=>showScene(b.dataset.case);
$('tryFour').onclick=()=>{openDesk();
 if(fields.s.value||fields.d.value){tell('occupied');(fields.d.value?fields.d:fields.s).focus();return;}
 $('sample').value=scene;$('example').click();$('compare').click();
};
const selection=()=>({start:fields.s.selectionStart,end:fields.s.selectionEnd});
$('pin').onclick=()=>{if(fields.s.value.length>LIMIT){tell('tooLong');return;}try{pins=pinCompleteSentences(fields.s.value,pins,selection(),lang);invalidate();syncMode();}catch{tell('select');}};
$('unpin').onclick=()=>{pins=[];invalidate();syncMode();};
$('span').onclick=()=>{
  if(fields.s.value.length>LIMIT){tell('tooLong');return;}
  if(fields.d.value){tell('draftOccupied');return;}
  const {start,end}=selection();const s=captureSpan(fields.s.value,start,end,pins);if(!s){tell('badSpan');return;}
  span=s;invalidate();syncMode();fields.d.focus();
};
$('whole').onclick=()=>{
  if(!span)return;const t=fields.d.value?joinSpan(span,fields.d.value):'';
  if(t===null){tell('badReplacement');return;}span=null;fields.d.value=t;invalidate();syncMode();fields.d.focus();
};
$('compare').onclick=()=>{
  invalidate();const r=reviewPair(fields.s.value,fields.d.value,pins,span);if(r.error){tell(r.error);return;}
  gate.open(key(),r);$('before').textContent=r.source;$('after').textContent=r.candidate;
  for(const run of r.diff.runs){const el=document.createElement({same:'span',removed:'del',added:'ins'}[run.kind]);el.textContent=run.text;$('changes').append(el);}
  $('warning').textContent=[m(r.pinProblem||'base'),r.diff.detail==='exact'?m('same'):r.diff.detail==='coarse'?m('coarse'):''].filter(Boolean).join(' ');
  $('reviewPanel').hidden=false;$('approved').disabled=Boolean(r.pinProblem);$('reviewTitle').focus();
};
$('approved').onchange=()=>{
  actions++;const approved=gate.approve(key(),!$('reviewPanel').hidden&&$('approved').checked);
  $('approved').checked=approved;$('copy').disabled=!approved||clipboard.pending;hideManual();tell(null);clipboardNotice();
};
$('closeReview').onclick=()=>{invalidate('closed');$('compare').focus();};
$('unsure').onclick=()=>{invalidate('unsure');fields.d.focus();};
$('copy').onclick=async()=>{
  if(clipboard.pending){clipboardNotice();return;}
  const k=key();const text=gate.content(k);
  if(text===null||$('reviewPanel').hidden||!$('approved').checked){invalidate('changed');return;}
  const token=clipboard.begin(actions);
  $('copy').disabled=true;hideManual();tell(null);clipboardNotice();let didCopy=false;
  try{await navigator.clipboard.writeText(text);didCopy=true;}catch{}
  const valid=k===key()&&gate.canCopy(k)&&!$('reviewPanel').hidden&&$('approved').checked;
  const result=clipboard.finish(token,valid?actions:actions+1,didCopy);
  $('copy').disabled=!gate.canCopy(key())||$('reviewPanel').hidden||!$('approved').checked;
  clipboardNotice();
  if(result==='stale'||result==='ignored')return;
  if(result==='copied'){tell('copied');return;}
  $('manual').value=text;$('manualBox').hidden=false;$('manual').focus();$('manual').select();tell('fallback');
};
function clearSession(){fields.s.value='';fields.d.value='';pins=[];span=null;invalidate();syncMode();}
window.addEventListener('pagehide',clearSession);
window.addEventListener('pageshow',e=>{if(e.persisted)clearSession();});
if(/^en(?:-|$)/i.test(navigator.language||''))$('lang').value='en';
locale();
