// Offsets are UTF-16 indices in the exact textarea value (browser normalizes newlines).
const breaks = /[\r\n\u0085\u2028\u2029]/u;
export function captureSpan(source,start,end,pins=[]) {
  if(typeof source!=="string"||!Number.isInteger(start)||!Number.isInteger(end)||start<0||start>=end||end>source.length||(start===0&&end===source.length))return null;
  const segment=source.slice(start,end);
  if(segment!==segment.trim()||!segment||breaks.test(segment)||typeof source.isWellFormed!=="function"||!source.isWellFormed()||!segment.isWellFormed())return null;
  // Reject a boundary inside a visible grapheme (including emoji and decomposed Hangul).
  if(typeof globalThis.Intl?.Segmenter!=="function")return null;
  const bounds=new Set([source.length,...Array.from(new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(source),x=>x.index)]);
  if(!bounds.has(start)||!bounds.has(end)||pins.some(p=>p.start<end&&p.end>start))return null;
  return Object.freeze({source,start,end,segment});
}
export function spanStillCurrent(s,field){return s.source===field.value&&s.start===field.selectionStart&&s.end===field.selectionEnd;}
export function joinSpan(s,replacement){
  if(typeof replacement!=="string"||!replacement.trim()||!replacement.isWellFormed()||breaks.test(replacement)||s.source.length-(s.end-s.start)+replacement.length>6000)return null;
  return s.source.slice(0,s.start)+replacement+s.source.slice(s.end);
}
