import {load} from './crop.js'
import {lum} from './colors.js'
export const layered=s=>s.id==='music'||s.id==='glass'
export function backdrop(s,root,url,bg,fg){
 if(!layered(s))return null
 return {url,bg,lightInk:lum(fg)>.4,density:s.shade??42,blur:s.blur??20,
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
 }else{
  const grad=ctx.createLinearGradient(0,0,w,h)
  grad.addColorStop(0,p.lightInk?'#9c8378':'#c7d5ea')
  grad.addColorStop(.47,p.bg)
  grad.addColorStop(1,p.lightInk?'#54463e':'#e2cfd6')
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
 }
 ctx.fillStyle=p.lightInk?'rgba(15,12,18,'+p.density/100+')':'rgba(255,255,255,'+p.density/100+')'
 ctx.fillRect(0,0,w,h)
 if(p.blur&&p.panes.length){
  // Downsampling also works on mobile browsers without canvas filter support.
  const fog=document.createElement('canvas')
  fog.width=Math.ceil(w/(1+p.blur));fog.height=Math.ceil(h/(1+p.blur))
  const down=fog.getContext('2d')
  down.imageSmoothingQuality='high';down.drawImage(canvas,0,0,fog.width,fog.height)
  ctx.save();ctx.scale(1,h/page.height);ctx.beginPath()
  for(const [x,y,pw,ph,r] of p.panes){
   if(ctx.roundRect)ctx.roundRect(x,y,pw,ph,r)
   else ctx.rect(x,y,pw,ph)
  }
  ctx.clip()
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(fog,0,0,w,page.height);ctx.restore()
 }
 return canvas
}
