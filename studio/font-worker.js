// Only explicitly imported local TrueType fonts use the subset worker.
let hb,ptr,ready,bytes,latest
async function start(font){
 const res=await fetch('hb.wasm')
 if(!res.ok)throw Error()
 hb=(await WebAssembly.instantiate(await res.arrayBuffer())).instance.exports
 hb._initialize()
 bytes=font.file.size
 ptr=hb.malloc(bytes)
 if(!ptr)throw Error()
 new Uint8Array(hb.memory.buffer,ptr,bytes).set(new Uint8Array(await font.file.arrayBuffer()))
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
  const buffer=glyphs(data.text)
  postMessage({buffer,seq:data.seq},[buffer])
 }).catch(()=>postMessage({error:true,seq:data.seq}))
}
