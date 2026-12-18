// Artwork is generated on demand. Default and uploaded images use the same
// photo layout, selection and PNG compositor (including iOS).
const originals={
 onair:{电台横幅:'art/winter.webp',黑胶唱片:vinyl,专辑封面:'mark.png'},
 transfer:{路线地图:route},
 cinelog:{电影海报:poster},
 weather:{天气主图:winter}
}
export const originalPhoto=(id,k)=>Object.hasOwn(originals[id]||{},k)
const cache=new Map()
export function screenPhoto(id,k){
 if(!originalPhoto(id,k))return ''
 const source=originals[id][k]
 if(typeof source==='string')return source
 if(!cache.has(source)){
  const canvas=document.createElement('canvas')
  canvas.width=source===vinyl?540:source===poster?640:1200
  canvas.height=source===vinyl?540:source===poster?960:source===route?418:462
  const ctx=canvas.getContext('2d')
  source(ctx)
  cache.set(source,canvas.toDataURL('image/jpeg',.93))
 }
 return cache.get(source)
}
function fill(ctx,paint){
 ctx.fillStyle=paint
 ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height)
}
function circle(ctx,x,y,r,color){
 ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=color;ctx.fill()
}
function gray(x){return 'rgb('+x+','+x+','+(x+2)+')'}
function random(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
function grain(ctx,strength){
 const rand=random(855)
 const frame=ctx.getImageData(0,0,ctx.canvas.width,ctx.canvas.height)
 for(let i=0;i<frame.data.length;i+=4){
  const noise=strength*(rand()-.5)
  for(let j=i;j<i+3;j++)frame.data[j]+=noise
 }
 ctx.putImageData(frame,0,0)
}
function vinyl(ctx){
 fill(ctx,'#191a1b')
 ctx.translate(270,270)
 for(let i=0;i<1000;i++){
  const a=Math.PI*i/500
  const l=17+78*Math.pow(Math.cos(a-.9),18)+29*Math.pow(Math.cos(a+.7),28)
  ctx.fillStyle=gray(Math.floor(l))
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(280,0);ctx.lineTo(280,2.2);ctx.fill()
  ctx.rotate(Math.PI/500)
 }
 for(let r=110;r<270;r+=2.5){
  ctx.strokeStyle=r%35<5?'#dddddd4d':'#0008'
  ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke()
 }
 circle(ctx,0,0,102,'#e8e8eb');circle(ctx,0,0,92,'#a9a9ad');circle(ctx,0,0,90,'#eeeef0')
 for(let i=0;i<9;i++){
  ctx.rotate(Math.PI/9);ctx.beginPath();ctx.ellipse(0,0,72,27,0,0,2*Math.PI);ctx.stroke()
 }
 circle(ctx,0,0,12,'#222');grain(ctx,14)
}
function route(ctx){
 const rand=random(815)
 fill(ctx,'#eff0f2')
 ctx.save();ctx.translate(-70,-200);ctx.rotate(.14)
 for(let y=0;y<660;y+=42){
  for(let x=0;x<1500;){
   const w=18+rand()*105
   ctx.fillStyle=gray(202+Math.floor(rand()*34))
   ctx.fillRect(x,y,w,34)
   x+=w+7
  }
 }
 ctx.restore()
 ctx.fillStyle='#b7bac0'
 ctx.beginPath();ctx.moveTo(0,355);ctx.bezierCurveTo(470,261,340,460,755,261)
 ctx.bezierCurveTo(997,150,941,380,1200,190);ctx.lineTo(1200,440);ctx.lineTo(0,440);ctx.fill()
 for(let i=0;i<12;i++){
  ctx.beginPath();ctx.moveTo(0,356+i*8);ctx.bezierCurveTo(350,280+i*8,408,450+i*8,720,300+i*7)
  ctx.bezierCurveTo(1030,141+i*10,944,390+i*9,1200,216+i*8);ctx.strokeStyle='#f8f8ff77';ctx.stroke()
 }
 const road=new Path2D('M132 251 H276 Q301 251 324 228 L366 186 Q390 162 420 162 H652 Q682 162 703 141 L743 101 Q761 83 785 83 H1065')
 ctx.lineCap='round';ctx.strokeStyle='white';ctx.lineWidth=25;ctx.stroke(road)
 ctx.strokeStyle='#1e2025';ctx.lineWidth=11;ctx.stroke(road)
 for(const [x,y] of [[217,251],[342,210],[479,162],[573,162],[725,119],[837,83],[938,83]]){
  circle(ctx,x,y,13,'#141519');circle(ctx,x,y,7,'white')
 }
 for(const [x,y] of [[132,251],[1065,83]]){
  circle(ctx,x,y,33,'#fff');circle(ctx,x,y,24,'#15151a');circle(ctx,x,y,9,'white')
 }
 grain(ctx,9)
}
function poster(ctx){
 const light=ctx.createLinearGradient(0,0,580,900)
 light.addColorStop(0,'#111216');light.addColorStop(1,'#77787b');fill(ctx,light)
 circle(ctx,315,362,226,'#eeeef0')
 ctx.fillStyle='#111216'
 for(let i=0;i<30;i++){
  const x=24*i-40,y=785-i*13
  ctx.fillRect(x,y,25,800)
  ctx.fillRect(x,y-100,3,110)
 }
 ctx.beginPath();ctx.moveTo(0,663);ctx.lineTo(640,316);ctx.lineWidth=6;ctx.stroke()
 for(let i=0;i<13;i++){
  ctx.fillStyle=gray(9+i*2);ctx.fillRect(590-i*14,0,9,260-i*12)
 }
 grain(ctx,42)
}
function winter(ctx){
 const rand=random(217)
 const sky=ctx.createLinearGradient(0,0,0,460)
 sky.addColorStop(0,'#616873');sky.addColorStop(.65,'#e8eaef');sky.addColorStop(1,'#bfc4cb')
 fill(ctx,sky)
 circle(ctx,772,123,57,'#fbfcff')
 for(let i=0;i<6;i++){
  const shade=198-i*32
  for(let x=-5;x<1206;x+=2){
   const h=221+i*41+Math.sin(x*.009+2*i)*34+Math.cos(x*.015+i)*13+rand()*9
   ctx.fillStyle=gray(shade);ctx.fillRect(x,h,4,490)
   if(rand()>.24)continue
   const height=(rand()*.9+.15)*(8+i*i*3)
   for(let j=0;j<14;j++){
    const w=(1+rand())*j*height/142
    ctx.fillRect(x-w,h-height+j*height/14,w*2,height/11+1)
   }
  }
 }
 for(let i=0;i<680;i++)circle(ctx,rand()*1200,rand()*460,rand()**5*4+.5,'#ffffffab')
 grain(ctx,21)
}
