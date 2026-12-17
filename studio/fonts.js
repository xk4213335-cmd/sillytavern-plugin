import {catalog} from './font-catalog.js?v=18'
import {webFont} from './web-fonts.js?v=18'
export const fonts=[...catalog.map(f=>({...f,token:f.id,online:true})),...[
 ['sans-serif','系统黑体'],['serif','系统衬线'],['monospace','等宽字体']
].map(([id,name])=>({id,name,group:'系统',note:'跟随设备'}))]
export const findFont=id=>fonts.find(f=>f.id===id)||fonts.find(f=>f.id==='sans-serif')

const faces=new Map()
let worker,job,source,seq=0
export function release(){stopWorker();retain(new Map())}
export function retain(ids){
 if(source&&!ids.has(source))stopWorker()
 for(const [id,face] of faces)if(!ids.has(id)){
  if(face.clear)face.clear()
  else{document.fonts.delete(face.main);face.doc.fonts.delete(face.ruler)}
  faces.delete(id)
 }
}
export function stopWorker(){
 worker?.terminate()
 worker=source=undefined
 if(job)job.reject(new DOMException('Stopped','AbortError'))
 job=undefined
}
function dataURL(buffer){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onload=()=>resolve(reader.result)
  reader.onerror=reject
  reader.readAsDataURL(new Blob([buffer],{type:'font/ttf'}))
 })
}
function connect(font){
 stopWorker()
 source=font.id
 worker=new Worker('font-worker.js?v=18')
 worker.onerror=()=>job?.reject(Error())
 worker.onmessage=async({data})=>{
  const pending=job
  if(!pending)return
  if(data.error){if(data.seq===pending.seq)pending.reject(Error());return}
  if(data.progress)return pending.progress(data.progress)
  if(data.seq!==pending.seq)return
  try{
   const {doc,chars}=pending
   const family='PaperlyFont'+data.seq
   const main=new FontFace(family,data.buffer)
   const ruler=new doc.defaultView.FontFace(family,data.buffer)
   const [url]=await Promise.all([dataURL(data.buffer),main.load(),ruler.load()])
   if(pending!==job)return
   const loaded=faces.get(font.id)
   if(loaded){
    document.fonts.delete(loaded.main)
    doc.fonts.delete(loaded.ruler)
   }
   document.fonts.add(main)
   doc.fonts.add(ruler)
   const next={id:font.id,main,ruler,doc,chars,family,css:'@font-face{font-family:'+family+';src:url('+url+') format("truetype")}'}
   job=undefined
   faces.set(font.id,next);pending.resolve(next)
  }catch(e){pending.reject(e)}
 }
}
export function available(id,text){
 const loaded=faces.get(id)
 if(!loaded?.chars)return
 for(const c of text)if(!loaded.chars.has(c))return
 return loaded
}
export function prepare(font,text,doc,progress){
 const active=available(font.id,text)
 if(active)return Promise.resolve(active)
 if(font.online){
  if(!faces.has(font.id))faces.set(font.id,webFont(font,doc,'PaperlyWeb'+(++seq)))
  return faces.get(font.id).prepare(text,progress)
 }
 if(source!==font.id)connect(font)
 const loaded=faces.get(font.id)
 const chars=new Set((loaded?.id===font.id&&loaded.chars.size<1800?[...loaded.chars].join(''):'')+text+' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz，。！？“”「」…—、（）\n')
 if(job)job.reject(new DOMException('Stopped','AbortError'))
 return new Promise((resolve,reject)=>{
  job={seq:++seq,chars,doc,resolve,reject,progress}
  worker.postMessage({seq,font,text:Array.from(chars).join('')})
 })
}
