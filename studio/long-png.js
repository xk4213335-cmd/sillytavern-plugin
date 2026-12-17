// Assemble scanlines from short canvases into a single PNG. No full-height
// canvas is allocated, even for articles beyond the browser's canvas limits.
const crcTable=Uint32Array.from({length:256},(_,n)=>{
 for(let k=0;k<8;k++)n=(n&1)?0xedb88320^(n>>>1):n>>>1
 return n
})
function chunk(type,bytes=new Uint8Array()){
 const buf=new Uint8Array(bytes.length+12)
 const view=new DataView(buf.buffer)
 view.setUint32(0,bytes.length)
 buf.set(new TextEncoder().encode(type),4)
 buf.set(bytes,8)
 let crc=0xffffffff
 for(let i=4;i<buf.length-4;i++)crc=crcTable[(crc^buf[i])&255]^(crc>>>8)
 view.setUint32(buf.length-4,crc^0xffffffff)
 return buf
}
export async function longPNG(width,height,draw){
 const header=new Uint8Array(13)
 const view=new DataView(header.buffer)
 view.setUint32(0,width)
 view.setUint32(4,height)
 header[8]=8
 header[9]=6 // RGBA
 const parts=[new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',header)]
 const deflate=new CompressionStream('deflate')
 const writer=deflate.writable.getWriter()
 const drain=deflate.readable.pipeTo(new WritableStream({
  write(bytes){parts.push(chunk('IDAT',bytes))}
 }))
 try{
  const stride=width*4
  const step=width>2160?1024:2048
  for(let y=0;y<height;y+=step){
   const h=Math.min(step,height-y)
   const canvas=await draw(y,h)
   const pixels=canvas.getContext('2d').getImageData(0,0,width,h).data
   canvas.width=canvas.height=0
   const rows=new Uint8Array((stride+1)*h)
   for(let row=0;row<h;row++){
    rows.set(pixels.subarray(row*stride,(row+1)*stride),row*(stride+1)+1)
   }
   await writer.write(rows)
  }
  await writer.close()
  await drain
 }catch(err){
  await writer.abort(err).catch(()=>{})
  await drain.catch(()=>{})
  throw err
 }
 parts.push(chunk('IEND'))
 return new Blob(parts,{type:'image/png'})
}
