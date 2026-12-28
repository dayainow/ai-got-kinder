// Text-only comparison research. No semantic scoring.
const tokenPattern = /\s+|[\p{L}\p{M}\p{N}]+|[^]/gu;
const matLimit = 65_536;
const maxText = 8_000;

export function compareText(before, after) {
  if (typeof before !== "string" || typeof after !== "string" ||
      before.length > maxText || after.length > maxText) throw new Error("Expected two strings of at most 8,000 code units");
  if (before === after) return { detail:"exact", runs:before ? [{ kind:"same",text:before }] : [] };
  const a=before.match(tokenPattern)??[], b=after.match(tokenPattern)??[];
  const out=[];
  const append=(kind,text)=>{
    if (!text) return;
    const last=out.at(-1);
    if (last?.kind===kind) last.text+=text;
    else out.push({kind,text});
  };
  let first=0;
  while(first<a.length && first<b.length && a[first]===b[first]) first++;
  let aEnd=a.length,bEnd=b.length;
  while(aEnd>first && bEnd>first && a[aEnd-1]===b[bEnd-1]) {aEnd--;bEnd--;}
  append("same",a.slice(0,first).join(""));
  const width=bEnd-first+1, height=aEnd-first+1;
  let detail="tokens";
  if(width*height>matLimit){
    detail="coarse";
    append("removed",a.slice(first,aEnd).join(""));
    append("added",b.slice(first,bEnd).join(""));
  } else {
    const lcs=new Uint16Array(width*height);
    for(let i=height-2;i>=0;i--) for(let j=width-2;j>=0;j--){
      lcs[i*width+j]=a[first+i]===b[first+j]
        ? 1+lcs[(i+1)*width+j+1] : Math.max(lcs[(i+1)*width+j],lcs[i*width+j+1]);
    }
    let i=0,j=0;
    while(i<height-1 || j<width-1){
      if(i<height-1 && j<width-1 && a[first+i]===b[first+j]) {append("same",a[first+i]);i++;j++;}
      else if(i<height-1 && (j>=width-1 || lcs[(i+1)*width+j]>=lcs[i*width+j+1])) append("removed",a[first+i++]);
      else append("added",b[first+j++]);
    }
  }
  append("same",a.slice(aEnd).join(""));
  return {detail,runs:out};
}
