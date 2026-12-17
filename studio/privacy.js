// Work on a disposable copy of the layout. Matching ignores whitespace, including
// inserted paragraph breaks, and can span adjacent styled runs (e.g. wiki links).
const normalize = s => s.replace(/\s+/gu, '').toLowerCase()
export function redact(root, words, mode, dark) {
 const terms = [...new Set(words.map(normalize).filter(Boolean))]
 if (!terms.length) return 0
 const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
 const runs = []
 let text = ''
 while (walker.nextNode()) {
  const node = walker.currentNode
  if (node.parentElement?.closest('style,script,svg')) continue
  const start = text.length
  const offsets = []
  for (let i=0; i<node.length;) {
   const c = String.fromCodePoint(node.data.codePointAt(i))
   const folded = normalize(c)
   if (folded) {
    for(let j=0;j<folded.length;j++) offsets.push([i,i+c.length])
    text += folded
   }
   i += c.length
  }
  if (offsets.length) runs.push({node,start,offsets})
 }
 const covered = new Int32Array(text.length+1)
 let hits = 0
 for(const term of terms) {
  let at = -1
  while ((at=text.indexOf(term,at+1))!==-1) {
   covered[at]++
   covered[at+term.length]--
   hits++
  }
 }
 for(let i=1;i<covered.length;i++) covered[i]+=covered[i-1]
 const shade = dark?'#a9aab1':'#44454e'
 for(const {node,start,offsets} of runs) {
  let last=0
  const parts=[]
  for(let i=0;i<offsets.length;){
   if(!covered[start+i]) { i++;continue }
   const from=offsets[i][0]
   while(i<offsets.length && covered[start+i])i++
   const to=offsets[i-1][1]
   const span=document.createElement('span')
   span.style.cssText='color:transparent!important;-webkit-text-fill-color:transparent!important;text-decoration:none!important;'
   span.textContent=node.data.slice(from,to)
   if(mode==='solid'){
    span.style.cssText+='background:'+shade+'!important;text-shadow:none!important;'
    const inner=document.createElement('span')
    inner.style.cssText='visibility:hidden!important;opacity:0!important'
    inner.textContent=span.textContent
    span.replaceChildren(inner)
   } else {
    span.style.cssText+='text-shadow:0 0 .29em '+shade+',0 0 .36em '+shade+'!important;'
   }
   parts.push(node.data.slice(last,from),span)
   last=to
  }
  if(parts.length) node.replaceWith(...parts,node.data.slice(last))
 }
 return hits
}
