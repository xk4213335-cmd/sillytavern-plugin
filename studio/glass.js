import {load} from './crop.js'
import {lum} from './colors.js'
export const layered=s=>['music','glass','contextmenu','airdrop'].includes(s.id)
export function backdrop(s,root,url,bg,fg){
 if(!layered(s))return null
 return {id:s.id,url,bg,lightInk:lum(fg)>.4,density:s.shade??42,blur:s.blur??20,
  panes:[...root.querySelectorAll('[data-frost]')].map(el=>{
   const {left,top,width,height}=el.getBoundingClientRect()
   return [left,top,width,height,Number(el.dataset.frost)]
  })}
}
let lastURL,loading
function background(url){
 if(url!==lastURL){lastURL=url;loading=url?load(url):null}
 return loading
}
export async function paintGlass(page){
 const p=page.glass
 if(!p)return null
 const canvas=document.createElement('canvas')
 const w=canvas.width=1080,h=canvas.height=Math.min(page.height,4200)
 const ctx=canvas.getContext('2d')
 const image=await background(p.url)
 if(image){
  const iw=image.naturalWidth,ih=image.naturalHeight
  const ratio=Math.max(w/iw,h/ih),dw=ratio*iw,dh=ratio*ih
  ctx.fillStyle=p.bg;ctx.fillRect(0,0,w,h)
  ctx.drawImage(image,(w-dw)/2,(h-dh)/2,dw,dh)
 }else if(p.id==='contextmenu'){
  ctx.fillStyle=p.lightInk?'#17171a':p.bg
  ctx.fillRect(0,0,w,h)
  ctx.fillStyle=p.lightInk?'#ffffff3b':'#00000051'
  for(let y=-74,i=0;y<h;y+=220,i++){
   ctx.fillRect(96,y,395+i*153%491,51)
   ctx.fillRect(96,y+105,220+i*267%480,29)
   ctx.fillRect(0,y+169,w,3)
  }
 }else if(p.id==='airdrop'){
  ctx.fillStyle=p.lightInk?'#212121':p.bg;ctx.fillRect(0,0,w,h)
  for(const [x,y,color] of [[.08,.18,'#828282'],[.8,.75,'#696969'],[.06,.96,'#fafafa']]){
   const gradient=ctx.createRadialGradient(x*w,y*h,0,x*w,y*h,w*.88)
   gradient.addColorStop(0,color);gradient.addColorStop(1,color+'00')
   ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h)
  }
 }else{
  const grad=ctx.createLinearGradient(0,0,w,h)
  grad.addColorStop(0,p.lightInk?'#9c8378':'#c7d5ea')
  grad.addColorStop(.47,p.bg)
  grad.addColorStop(1,p.lightInk?'#54463e':'#e2cfd6')
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
 }
 ctx.fillStyle=p.lightInk?(p.id==='airdrop'?'rgba(12,12,12,':'rgba(15,12,18,')+p.density/100+')':'rgba(255,255,255,'+p.density/100+')'
 ctx.fillRect(0,0,w,h)
 const full=['contextmenu','airdrop'].includes(p.id)
 if(p.blur&&(full||p.panes.length)){
  // Downsampling also works on mobile browsers without canvas filter support.
  const fog=document.createElement('canvas')
  const reduction=1+p.blur*(full?2:1)
  fog.width=Math.ceil(w/reduction);fog.height=Math.ceil(h/reduction)
  const down=fog.getContext('2d')
  down.imageSmoothingQuality='high';down.drawImage(canvas,0,0,fog.width,fog.height)
  ctx.save();ctx.scale(1,h/page.height);ctx.beginPath()
  for(const [x,y,pw,ph,r] of p.panes){
   if(ctx.roundRect)ctx.roundRect(x,y,pw,ph,r)
   else ctx.rect(x,y,pw,ph)
  }
  if(!full)ctx.clip()
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(fog,0,0,w,page.height);ctx.restore()
 }
 return canvas
}
