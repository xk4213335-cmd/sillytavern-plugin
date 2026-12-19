// A small repeating print texture shared by the preview and tiled PNG export.
// No text from the document or chat is ever painted on the reverse side.
import {lum} from './colors.js?v=16'
let fibers,reverse,previous
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function tile(w,h){
 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 return canvas.getContext('2d')
}
function stock(){
 const ctx=tile(540,540),noise=random(913)
 const data=ctx.createImageData(540,540)
 const cloud=Array.from({length:3},(_,i)=>{
  const n=[12,45,135][i]
  const values=Array.from({length:n*n},()=>noise()-.5)
  return (x,y)=>{
   const a=x*n/540,b=y*n/540,X=Math.floor(a),Y=Math.floor(b)
   const at=(p,q)=>values[p%n+q%n*n]
   const row=q=>at(X,q)*(1-a+X)+at(X+1,q)*(a-X)
   return row(Y)*(1-b+Y)+row(Y+1)*(b-Y)
  }
 })
 for(let i=0;i<540*540;i++){
  const n=127+(noise()-.5)*99+cloud.reduce((t,fn)=>t+fn(i%540,Math.floor(i/540))*56,0)
  data.data.set([n,n,n,255],i*4)
 }
 ctx.putImageData(data,0,0)
 for(let i=0;i<6800;i++){
  const x=noise()*540,y=noise()*540,l=2+noise()**3*23,dy=(noise()-.5)*10
  ctx.strokeStyle=noise()>.5?'#ffffff64':'#0000003d';ctx.lineWidth=.4+noise()*1.1
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+l*.6,y+dy*.76+noise()*2,x+l,y+dy);ctx.stroke()
 }
 return ctx.canvas
}
function ghost(){
 // Blurred clusters of strokes approximate ink showing through thin stock.
 const ctx=tile(360,540),noise=random(541)
 ctx.translate(360,0);ctx.scale(-1,1)
 for(let line=0;line<27;line++){
  const y=4+line*20,n=line%7===6?6+noise()*16:26
  for(let i=line%7===0?2:0;i<n;i++){
   const x=25+i*12
   if(noise()<.05)continue
   ctx.fillStyle='rgba(0,0,0,'+(.42+noise()*.48)+')'
   for(let j=0;j<9;j++){
    const px=x+noise()*5,py=y+noise()*5
    if(j%2)ctx.fillRect(px,py,1.3,4+noise()*3)
    else ctx.fillRect(px,py,4+noise()*3,1.2)
   }
  }
 }
 const small=tile(235,353)
 small.drawImage(ctx.canvas,0,0,235,353)
 return small.canvas
}
export function paperLayer(s,bg){
 const strength=s.fiber??32,ink=s.bleed??29
 const key=[strength,ink,bg].join()
 if(previous?.key===key)return previous
 const ctx=tile(1080,1620),dark=lum(bg)<.3
 ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1620)
 if(strength){
  fibers??=stock()
  ctx.globalAlpha=strength/340
  ctx.fillStyle=ctx.createPattern(fibers,'repeat');ctx.fillRect(0,0,1080,1620)
 }
 if(ink){
  reverse??=ghost()
  const back=tile(1080,1620)
  back.drawImage(reverse,0,0,1080,1620)
  back.globalCompositeOperation='source-in'
  back.fillStyle=dark?'#eeeef3':'#2a2825';back.fillRect(0,0,1080,1620)
  ctx.globalAlpha=ink/465
  ctx.drawImage(back.canvas,0,0)
 }
 return previous={key,canvas:ctx.canvas}
}
export function leafPreview(layer){
 layer.url??=layer.canvas.toDataURL('image/jpeg',.96)
 const node=document.createElement('div')
 node.id='glassLayer'
 node.style.backgroundImage='url('+layer.url+')'
 return node
}
export function printLeaf(ctx,layer,y,scale,h){
 ctx.save()
 ctx.translate(0,-y);ctx.scale(scale,scale)
 ctx.fillStyle=ctx.createPattern(layer.canvas,'repeat')
 ctx.fillRect(0,y/scale,1080,h/scale)
 ctx.restore()
}
export function indentParagraphs(root){
 for(const copy of root.querySelectorAll('[data-copy]')){
  const block=copy.querySelector('[data-field]')||copy
  const paras=block.textContent.split(/\r?\n/)
  block.replaceChildren(...paras.map((p,i)=>{
   const el=document.createElement('span')
   el.style.cssText='display:block;text-indent:2em'+(i>0&&paras[i-1]&&p?';margin-top:.68em':'')
   el.textContent=p||'\u200b'
   return el
  }))
 }
}
