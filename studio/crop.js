const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const canvas=(w,h)=>{
 const c=document.createElement('canvas')
 c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h))
 return c
}
function encode(c,transparent){
 const url=c.toDataURL(transparent?'image/png':'image/jpeg',.94)
 c.width=c.height=0
 if(url==='data:,')throw Error('Canvas limit')
 return url
}
export async function load(src){
 const img=new Image()
 img.src=src
 try{await img.decode()}catch(err){if(!img.naturalWidth)throw err}
 if(!img.naturalWidth||!img.naturalHeight)throw Error('Invalid image')
 return img
}
export async function readPhoto(file,maxSide=2560){
 const url=URL.createObjectURL(file)
 let image
 try{
  try{image=await load(url)}
  catch{
   const type=new TextDecoder().decode(await file.slice(8,12).arrayBuffer())
   if(!/^(heic|heix|hevc|hevx|mif1|msf1)$/.test(type)&&!(/\.hei[cf]$/i.test(file.name)))throw Error('Unsupported')
   const {heicTo}=await import('./heic.js')
   image=await heicTo({blob:file,type:'bitmap'})
  }
  const w=image.naturalWidth||image.width,h=image.naturalHeight||image.height
  const factor=Math.min(1,maxSide/Math.max(w,h))
  const c=canvas(w*factor,h*factor)
  const ctx=c.getContext('2d')
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(image,0,0,c.width,c.height)
  // Keep transparency, but don't embed multi-megabyte opaque PNGs in custom templates.
  let alpha=false
  if(!/jpeg|hei[cf]/.test(file.type)){
   const bytes=ctx.getImageData(0,0,c.width,c.height).data
   for(let i=3;i<bytes.length;i+=4)if(bytes[i]!==255){alpha=true;break}
  }
  const original=encode(c,alpha)
  return {name:file.name,original,alpha,img:await load(original)}
 }finally{
  URL.revokeObjectURL(url)
  image?.close?.()
 }
}
export function cropEditor({dialog,img,aspect,circle,alpha,position,apply,replace,fail}){
 const view=dialog.querySelector('#cropView'),slider=dialog.querySelector('input')
 view.style.setProperty('--aspect',aspect)
 view.classList.toggle('circle',circle)
 view.append(img);img.draggable=false
 const iw=img.naturalWidth,ih=img.naturalHeight
 // All coordinates are in original image pixels. Screen rotation leaves the crop intact.
 let base=Math.min(iw,ih*aspect)
 let {x=iw/2,y=ih/2,z=1}=position||{}
 let w,h
 function paint(){
  z=clamp(z,1,6)
  w=base/z;h=w/aspect
  x=clamp(x,w/2,iw-w/2);y=clamp(y,h/2,ih-h/2)
  Object.assign(img.style,{width:iw/w*100+'%',height:ih/h*100+'%',left:(.5-x/w)*100+'%',top:(.5-y/h)*100+'%'})
  slider.value=z
  dialog.querySelector('output').textContent=Math.round(z*100)+'%'
 }
 slider.oninput=()=>{z=+slider.value;paint()}
 dialog.querySelector('#reset').onclick=()=>{x=iw/2;y=ih/2;z=1;paint()}
 view.onwheel=e=>{e.preventDefault();z*=Math.exp(-e.deltaY*.002);paint()}
 view.onkeydown=e=>{
  const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
  if(!dir)return
  e.preventDefault();x+=dir[0]*w*.04;y+=dir[1]*h*.04;paint()
 }
 const points=new Map()
 function gesture(){
  const [a,b=a]=points.values()
  return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
 }
 view.onpointerdown=e=>{
  e.preventDefault();view.setPointerCapture(e.pointerId);points.set(e.pointerId,e)
 }
 view.onpointermove=e=>{
  if(!points.has(e.pointerId))return
  const from=gesture()
  points.set(e.pointerId,e)
  const to=gesture(),r=view.getBoundingClientRect()
  if(from.d>0&&to.d>0)z=clamp(z*to.d/from.d,1,6)
  x+=(from.x-r.left-r.width/2)*w/r.width-(to.x-r.left-r.width/2)*base/z/r.width
  y+=(from.y-r.top-r.height/2)*h/r.height-(to.y-r.top-r.height/2)*base/z/aspect/r.height
  paint()
 }
 view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>points.delete(e.pointerId)
 dialog.querySelector('#change').onclick=replace
 dialog.querySelector('#apply').onclick=()=>{
  try{
   const width=Math.min(circle?768:2160,Math.round(w),2160*aspect)
   const c=canvas(width,width/aspect)
   const ctx=c.getContext('2d')
   ctx.imageSmoothingQuality='high'
   ctx.drawImage(img,x-w/2,y-h/2,w,h,0,0,c.width,c.height)
   apply(encode(c,alpha),{x,y,z})
  }catch{fail()}
 }
 paint()
 return next=>{
  aspect=next
  base=Math.min(iw,ih*aspect)
  view.style.setProperty('--aspect',aspect)
  paint()
 }
}

// The same source rectangle drives both the overlay and the exported PNG.
// Recompute against the original whenever the layout or ratio changes.
export function cropRect(item,aspect){
 if(!item?.iw||!item.ih)return null
 const {iw,ih,position:{x,y,z}}=item
 const w=Math.min(iw,ih*aspect)/z,h=w/aspect
 return {left:clamp(x-w/2,0,iw-w),top:clamp(y-h/2,0,ih-h),w,h,iw,ih}
}
