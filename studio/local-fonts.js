import {localID} from './ids.js'
import {fonts} from './fonts.js?v=16'
const prefix='file-'
export async function fontStorage(read,write,scope){
 const store='my-type:'+scope
 let entries=(await read(store))||[]
 const register=entry=>fonts.unshift({...entry,token:entry.id,group:'导入',note:'本机 TTF',bytes:entry.file.size})
 entries.forEach(register)
 return {
  async add(file){
   if(!/\.ttf$/i.test(file.name))throw Error('请选择 .ttf 字体文件')
   if(file.size<12)throw Error('文件不完整，请重新选择字体')
   if(file.size>64*1024*1024)throw Error('字体文件应小于 64 MB')
   const data=await file.arrayBuffer()
   if(new DataView(data).getUint32(0)!==65536)throw Error('请选择标准 TrueType 字体')
   const digest=crypto.subtle?await crypto.subtle.digest('SHA-256',data):null
   const id=digest?prefix+[...new Uint8Array(digest)].slice(0,12).map(n=>n.toString(16).padStart(2,'0')).join(''):prefix+localID()
   if(entries.some(e=>e.id===id))return id
   await new FontFace('PaperlyCheck',data).load().catch(()=>{throw Error('浏览器无法读取该字体')})
   const entry={name:file.name.slice(0,-4),id,file}
   await write(store,[...entries,entry])
   entries.push(entry)
   register(entry)
   return id
  },
  async remove(id){
   const kept=entries.filter(e=>e.id!==id)
   await write(store,kept)
   entries=kept
   const idx=fonts.findIndex(f=>f.id===id)
   if(idx>=0)fonts.splice(idx,1)
  }
 }
}
