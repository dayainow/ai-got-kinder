// UTF-16 selection offsets, matching browser textarea selectionStart/End.
export const MAX_PINS = 6;
export const MAX_PIN_LENGTH = 160;
const word = /[\p{L}\p{M}\p{N}_]/u;
const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined, {granularity:"grapheme"}) : null;

export function validatePins(source, spans) {
  if (spans === undefined) return [];
  if (!Array.isArray(spans) || spans.length > MAX_PINS) throw new Error("Invalid protected phrases.");
  if (!spans.length) return [];
  const boundaries = new Set([...segmenter.segment(source)].map(s=>s.index));
  boundaries.add(source.length);
  const pins = spans.map(span => {
    const {start,end} = span ?? {};
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end <= start ||
        end > source.length || end-start>MAX_PIN_LENGTH || !boundaries.has(start) || !boundaries.has(end) ||
        !source.slice(start,end).trim()) throw new Error("Invalid protected phrases.");
    return {start,end};
  }).sort((a,b)=>a.start-b.start);
  if (pins.some((pin,i)=>i && pin.start<pins[i-1].end)) throw new Error("Invalid protected phrases.");
  return pins;
}

// Callers pass validated, sorted spans. Only Unicode whitespace may be unpinned.
export function pinsCoverText(source, spans = []) {
  if (!spans.length) return false;
  const hasContent = /[^\p{White_Space}]/u;
  let cursor = 0;
  for (const {start,end} of spans) {
    if (hasContent.test(source.slice(cursor,start))) return false;
    cursor = end;
  }
  return !hasContent.test(source.slice(cursor));
}

function signature(text, phrases) {
  const hits=[];
  for (const [id, phrase] of phrases.entries()) {
    let offset=0;
    for (let i; (i=text.indexOf(phrase,offset))>=0; offset=i+1) {
      const before = text.slice(Math.max(i-2,0),i).match(/.$/su)?.[0] ?? "";
      const end=i+phrase.length;
      const after = text.slice(end,end+2).match(/^./su)?.[0] ?? "";
      hits.push({i,id,context:(word.test(before)?"W":"_")+(word.test(after)?"W":"_")});
    }
  }
  return hits.sort((a,b)=>a.i-b.i||a.id-b.id).map(e=>e.id+e.context).join(",");
}

// Compare the literals' full occurrence order, count, and adjacent word-vs-nonword shape.
// This is a string property only; it cannot bind names or phrases to the same meaning.
export function preservesPins(source, draft, spans = []) {
  if (!spans.length) return true;
  // A defensive bound in addition to the provider's existing output limit.
  if (typeof draft !== "string" || draft.length>16000) return false;
  const phrases=[...new Set(spans.map(({start,end})=>source.slice(start,end)))];
  return signature(source,phrases)===signature(draft,phrases);
}


// Expand a non-empty source selection to the visible sentences/lines it touches.
// Segmentation is an editing convenience, not an interpretation of a business rule.
export function expandSentencePin(source, selection, locale = "en") {
  const {start,end}=selection??{};
  if (!Number.isInteger(start)||!Number.isInteger(end)||start<0||end>source.length||end<=start) {
    throw new Error("Invalid protected phrases.");
  }
  const segmenter=new Intl.Segmenter(locale==="ko"?"ko":"en",{granularity:"sentence"});
  const touched=[];
  for (const line of source.matchAll(/[^\r\n]+/gu)) {
    for (const part of segmenter.segment(line[0])) {
      const value=part.segment.trim();
      if(!value)continue;
      const left=line.index+part.index+part.segment.length-part.segment.trimStart().length;
      const right=left+value.length;
      if(start<right&&end>left)touched.push({start:left,end:right});
    }
  }
  if(!touched.length)throw new Error("Invalid protected phrases.");
  return {start:touched[0].start,end:touched.at(-1).end};
}
export function pinCompleteSentences(source, prior, selection, locale) {
  const range=expandSentencePin(source,selection,locale);
  const keep=prior.filter(pin=>!(pin.start>=range.start&&pin.end<=range.end));
  // If the expanded range is too large or partly overlaps another pin, reject
  // the entire change. The caller can keep its previous validated pins.
  return validatePins(source,[...keep,range]);
}


// Bounded, literal context for human comparison; not a meaning check.
export function pinContextPairs(source, draft, spans) {
  if(typeof draft!=="string"||draft.length>16000)return [];
  const unique=(text,literal)=>text.indexOf(literal)>=0&&text.indexOf(literal)===text.lastIndexOf(literal);
  const parts=(text,start,end)=>{
    const left=[...segmenter.segment(text.slice(0,start))].map(s=>s.segment);
    const right=[...segmenter.segment(text.slice(end))].map(s=>s.segment);
    return {before:(left.length>72?"…":"")+left.slice(-72).join(""),
      phrase:text.slice(start,end),after:right.slice(0,72).join("")+(right.length>72?"…":"")};
  };
  return validatePins(source,spans).map(({start,end})=>{
    const phrase=source.slice(start,end);
    if(!unique(source,phrase)||!unique(draft,phrase))return {phrase,ambiguous:true};
    const i=draft.indexOf(phrase);
    return {phrase,original:parts(source,start,end),draft:parts(draft,i,i+phrase.length)};
  });
}
