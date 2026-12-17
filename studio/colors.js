const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
export const hex=channels=>'#'+channels.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('')
export function mix(a,b,weight){
 const y=rgb(b)
 return hex(rgb(a).map((x,i)=>x+(y[i]-x)*weight))
}
export function lum(color){
 const [r,g,b]=rgb(color).map(v=>v/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 return .2126*r+.7152*g+.0722*b
}
export function readable(ink,paper,target=4.6){
 const bg=lum(paper)+.05
 for(let i=0;i<30;i++){
  const l=lum(ink)+.05
  if(Math.max(l/bg,bg/l)>=target)break
  ink=mix(ink,bg>.23?'#000000':'#ffffff',.13)
 }
 return ink
}
export function colors(tone,dark=false){
 const bg=mix(tone,dark?'#090a0c':'#ffffff',dark?.82:.91)
 const fg=mix(tone,dark?'#ffffff':'#111214',dark?.84:.71)
 return {bg,fg,muted:readable(mix(fg,bg,.38),bg),line:mix(fg,bg,.81),soft:mix(bg,tone,.15),accent:readable(tone,bg)}
}
// Rank visible bins, downweighting low-chroma whites and shadows.
export function extract(data){
 const bins=new Map()
 for(let i=0;i<data.length;i+=4){
  const [r,g,b,a]=data.subarray(i,i+4)
  if(a<80)continue
  const key=(r>>5)*64+(g>>5)*8+(b>>5)
  const bin=bins.get(key)||[0,0,0,0,0]
  const d=Math.max(r,g,b)-Math.min(r,g,b)
  bin[0]+=r;bin[1]+=g;bin[2]+=b;bin[3]++;bin[4]+=.08+d/72
  bins.set(key,bin)
 }
 const out=[]
 for(const v of [...bins.values()].sort((a,b)=>b[4]-a[4])){
  const col=v.slice(0,3).map(x=>x/v[3])
  if(out.every(c=>Math.hypot(...rgb(c).map((x,i)=>x-col[i]))>62))out.push(hex(col))
  if(out.length===5)break
 }
 return out
}
export function swatches(img,crop){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=72
 const ctx=canvas.getContext('2d')
 const box=crop?[crop.left,crop.top,crop.w,crop.h]:[0,0,img.naturalWidth,img.naturalHeight]
 ctx.drawImage(img,...box,0,0,72,72)
 return extract(ctx.getImageData(0,0,72,72).data)
}
