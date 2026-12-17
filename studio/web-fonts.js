// Read only the subset filenames, weights and ranges. Never add a third-party
// stylesheet to the editor or send any user text to a font service.
export function stylesheet(font) {
 return font.zeo
  ? 'https://fontsapi.zeoseven.com/'+font.zeo+'/main/result.css'
  : 'https://cdn.jsdelivr.net/npm/@fontsource/shippori-mincho@5.3.1/400.css'
}
export function parseRules(css,base) {
 const table=new Map()
 const rules=Array.from(css.replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/@font-face\s*\{([^{}]+)\}/gi))
 // Last declared face takes precedence when CSS ranges overlap.
 for(const [,rule] of rules.reverse()){
  const path=rule.match(/url\(\s*["']?\.\/((?:files\/)?[\w-]+\.woff2)["']?\s*\)/i)?.[1]
  const range=rule.match(/unicode-range:\s*([^;}]+)/i)?.[1].trim()
  if(!path||!range)throw Error('Unsupported web font rule')
  const weight=rule.match(/font-weight:\s*(\d{1,4}\s+\d{1,4})\s*(?:;|$)/i)?.[1]||'normal'
  const part={url:new URL(path,base).href,range,weight}
  for(const item of range.split(',')){
   const m=/^U\+([a-f\d]{1,6})(?:-([a-f\d]{1,6}))?$/i.exec(item.trim())
   if(!m)throw Error('Invalid Unicode range')
   const first=parseInt(m[1],16),last=parseInt(m[2]||m[1],16)
   if(first>last||last>0x10ffff)throw Error('Invalid code point')
   for(let cp=first;cp<=last;cp++)if(!table.has(cp))table.set(cp,part)
  }
 }
 if(!table.size)throw Error('Empty font stylesheet')
 return table
}

async function fetchFont(url,signal){
 const controller=new AbortController()
 const stop=()=>controller.abort()
 signal.throwIfAborted()
 signal.addEventListener('abort',stop,{once:true})
 const timer=setTimeout(stop,18000)
 try{
  const response=await fetch(url,{signal:controller.signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'})
  if(!response.ok)throw Error('HTTP '+response.status)
  if(url.endsWith('.css'))return await response.text()
  const bytes=await response.arrayBuffer()
  if(new DataView(bytes).getUint32(0)!==0x774f4632)throw Error('Invalid WOFF2')
  return bytes
 }catch(error){
  if(signal.aborted)throw error
  throw Error('Font request failed',{cause:error})
 }finally{
  clearTimeout(timer)
  signal.removeEventListener('abort',stop)
 }
}

function base64(bytes) {
 let binary=''
 const data=new Uint8Array(bytes)
 for(let i=0;i<data.length;i+=16384)binary+=String.fromCharCode(...data.subarray(i,i+16384))
 return btoa(binary)
}
async function loadPart(part,family,doc,signal){
 const bytes=await fetchFont(part.url,signal)
 const options={unicodeRange:part.range,weight:part.weight}
 const main=new FontFace(family,bytes,options)
 const ruler=new doc.defaultView.FontFace(family,bytes,options)
 await Promise.all([main.load(),ruler.load()])
 const css='@font-face{font-family:'+family+';font-weight:'+part.weight+';unicode-range:'+part.range+';src:url(data:font/woff2;base64,'+base64(bytes)+') format("woff2")}'
 return {main,ruler,css}
}

export function webFont(font,doc,family){
 let url=stylesheet(font)
 // Some Chromium builds reject the vhea table of the ZeoSeven #264 build.
 // Try one fragment first and use the same typeface from Fontsource if needed.
 let alternate=font.zeo===264?'https://cdn.jsdelivr.net/npm/@fontsource/zcool-qingke-huangyou@5.3.0/400.css':''
 let table,parts=new Map(),generation=0,active
 function clear(){
  generation++
  active?.abort()
  active=null
  for(const part of parts.values()){
   document.fonts.delete(part.main)
   doc.fonts.delete(part.ruler)
  }
  parts.clear()
 }
 const face={family,doc,chars:null,css:'',clear,prepare}
 async function prepare(text,progress){
  const chars=new Set(text)
  if(active && active.text===text)return active.promise
  active?.abort()
  active=null
  const id=++generation
  const control=new AbortController()
  active=control
  control.text=text
  control.promise=load().finally(()=>{if(id===generation)active=null})
  return control.promise
  async function load(){
   const {signal}=control
   try{
    if(!table)table=parseRules(await fetchFont(url,signal),url)
    const needed=new Set()
    for(const ch of chars){
     const rule=table.get(ch.codePointAt(0))
     if(rule)needed.add(rule)
    }
    const pending=[...needed].filter(rule=>!parts.has(rule))
    const total=pending.length
    let count=0
    async function next(once=false){
     while(pending.length){
      const rule=pending.pop()
      const part=await loadPart(rule,family,doc,signal)
      signal.throwIfAborted()
      parts.set(rule,part)
      progress(Math.round(++count/total*100))
      if(once)return
     }
    }
    if(alternate && total && !parts.size)await next(true)
    await Promise.all(Array.from({length:Math.min(pending.length,6)},()=>next()))
    signal.throwIfAborted()
    // Commit all fragments together so measurement and SVG use the same fonts.
    for(const [rule,part] of parts){
     if(!needed.has(rule)){
      document.fonts.delete(part.main);doc.fonts.delete(part.ruler);parts.delete(rule)
     }else{
      document.fonts.add(part.main)
      doc.fonts.add(part.ruler)
     }
    }
    face.css=[...needed].map(rule=>parts.get(rule).css).join('')
    face.chars=chars
    return face
   }catch(err){
    if(signal.aborted)throw new DOMException('Stopped','AbortError')
    control.abort()
    table=null
    if(alternate && err.name==='SyntaxError'){
     url=alternate
     alternate=''
     clear()
     return prepare(text,progress)
    }
    throw err
   }
  }
 }
 return face
}
