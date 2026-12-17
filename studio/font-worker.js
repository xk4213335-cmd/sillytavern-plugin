// Fetch the common glyphs once. Original offsets allow additional blocks to
// be filled lazily; all shaping and SVG embedding happens on this device.
let hb,ptr,ready,bytes,codeMap,latest
const loaded=new Set()
async function asset(url){
 const res=await fetch(url,{signal:AbortSignal.timeout(45000)})
 if(!res.ok)throw Error()
 return res
}
async function part(font,index){
 if(loaded.has(index))return
 const res=await asset('glyph-'+font.token+'-'+index+'.bin')
 let buf=await res.arrayBuffer()
 const data=new Uint8Array(buf)
 if(data[0]===31&&data[1]===139)buf=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 let offset=0
 if(index===0){
  offset=0x110000/8
  codeMap=new Uint8Array(buf,0,offset)
 }
 const view=new DataView(buf)
 const dest=new Uint8Array(hb.memory.buffer,ptr,bytes)
 while(offset<buf.byteLength){
  const at=view.getUint32(offset,true),len=view.getUint32(offset+4,true)
  offset+=8
  dest.set(new Uint8Array(buf,offset,len),at)
  offset+=len
 }
 loaded.add(index)
}
async function start(font){
 hb=(await WebAssembly.instantiate(await (await asset('hb.wasm')).arrayBuffer())).instance.exports
 hb._initialize()
 bytes=font.bytes
 ptr=hb.malloc(bytes)
 if(!ptr)throw Error()
 if(font.file){
  new Uint8Array(hb.memory.buffer,ptr,bytes).set(new Uint8Array(await font.file.arrayBuffer()))
 }else await part(font,0)
}
async function populate(font,text){
 if(!codeMap)return
 const required=new Set()
 for(const ch of text){
  const c=ch.codePointAt(0),block=1+(c>>11)
  if((codeMap[c>>3]&(1<<(c&7)))&&!loaded.has(block))required.add(block)
 }
 const blocks=[...required]
 for(let i=0;i<blocks.length;i+=4){
  await Promise.all(blocks.slice(i,i+4).map(b=>part(font,b)))
  postMessage({progress:Math.round(Math.min(1,(i+4)/blocks.length)*100)})
 }
}
function glyphs(text){
 const input=hb.hb_subset_input_create_or_fail()
 if(!input)throw Error()
 const set=hb.hb_subset_input_unicode_set(input)
 for(const c of text)hb.hb_set_add(set,c.codePointAt(0))
 const blob=hb.hb_blob_create(ptr,bytes,1,0,0)
 const face=hb.hb_face_create(blob,0)
 hb.hb_blob_destroy(blob)
 const subset=hb.hb_subset_or_fail(face,input)
 hb.hb_face_destroy(face)
 hb.hb_subset_input_destroy(input)
 if(!subset)throw Error()
 const data=hb.hb_face_reference_blob(subset)
 const offset=hb.hb_blob_get_data(data,0),length=hb.hb_blob_get_length(data)
 const result=hb.memory.buffer.slice(offset,offset+length)
 hb.hb_blob_destroy(data)
 hb.hb_face_destroy(subset)
 if(!length)throw Error()
 return result
}
let chain=Promise.resolve()
onmessage=({data})=>{
 latest=data.seq
 chain=chain.then(async()=>{
  if(latest!==data.seq)return
  ready??=start(data.font)
  await ready
  if(latest!==data.seq)return
  await populate(data.font,data.text)
  if(latest!==data.seq)return
  const buffer=glyphs(data.text)
  postMessage({buffer,seq:data.seq},[buffer])
 }).catch(()=>postMessage({error:true,seq:data.seq}))
}
