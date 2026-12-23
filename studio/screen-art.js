// Artwork is generated on demand. Default and uploaded images use the same
// photo layout, selection and PNG compositor (including iOS).
const originals={
 mistlake:{湖景:lake},contents:{目录插图:branches},petals:{花枝:flowers},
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
  canvas.height=source===vinyl?540:source===poster?960:source===route?418:source===lake?400:source===branches?435:source===flowers?645:462
  const ctx=canvas.getContext('2d')
  source(ctx)
  cache.set(source,source===flowers?canvas.toDataURL():canvas.toDataURL('image/jpeg',.93))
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

// These three motifs are drawn only when the corresponding template opens.
function lake(ctx){
 const rand=random(49)
 const air=ctx.createLinearGradient(0,0,0,400)
 for(const [stop,color] of [[0,'#b5c0cb'],[.42,'#e2e4e5'],[.52,'#c7cdd1'],[1,'#848e99']])air.addColorStop(stop,color)
 fill(ctx,air)
 for(let i=0;i<3;i++){
  for(let x=0;x<1200;x++){
   const y=89+i*32+29*Math.sin(x/329+.54*i)+20*Math.sin(x/120-i*.84)+7*Math.sin(x/39)+rand()*9
   ctx.fillStyle='rgba(51,66,82,'+(.12+i*.028)+')'
   ctx.fillRect(x,y,1,211-y)
   ctx.fillRect(x,211,1,211-y)
  }
 }
 // Two resampling passes soften the distant shore without canvas filters.
 const fog=document.createElement('canvas')
 for(const [w,h] of [[51,19],[29,12]]){
  fog.width=w;fog.height=h
  fog.getContext('2d').drawImage(ctx.canvas,0,0,w,h)
  ctx.imageSmoothingQuality='high';ctx.drawImage(fog,0,0,1200,400)
 }
 for(let i=0;i<3400;i++){
  ctx.fillStyle=i%2?'#ffffff0b':'#1f31440a'
  ctx.fillRect(rand()*1200,211+rand()*189,4+rand()*88,rand()*.9)
 }
 const stump=new Path2D('M723 227 L740 224 760 217 769 205 758 164 765 167 773 181 773 150 781 160 789 150 794 178 806 169 799 186 811 206 826 218 845 220 849 214 848 223 869 226Z M648 226L659 217 641 177 652 181 653 174 672 200 678 204 682 196 682 211 706 225Z')
 ctx.fillStyle='#202328';ctx.fill(stump)
 for(let y=0;y<80;y++){
  ctx.save()
  ctx.beginPath();ctx.rect(600,227+y,300,1);ctx.clip()
  ctx.globalAlpha=.86-rand()*.29-y*.006
  ctx.translate((rand()-.5)*(1+y*.16),454);ctx.scale(1,-1);ctx.fill(stump)
  ctx.restore()
 }
 grain(ctx,9)
}
function branches(ctx){
 const rand=random(154)
 const sky=ctx.createLinearGradient(160,0,1030,419)
 sky.addColorStop(0,'#deddda');sky.addColorStop(.46,'#fafafa');sky.addColorStop(1,'#d3d3d4')
 fill(ctx,sky)
 function twig(x,y,len,a,depth){
  const u=x+len*Math.cos(a),v=y+len*Math.sin(a)
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)/2+len*(rand()-.5)*.26,(y+v)/2+len*(rand()-.5)*.3,u,v)
  ctx.lineWidth=Math.max(.8,len*len*.00034)
  ctx.stroke()
  if(!depth){
   if(rand()<.33)circle(ctx,u,v,rand()*4,'#393735a6')
   return
  }
  twig(u,v,len*(.64+rand()*.15),a+rand()*.68-.25,depth-1)
  twig(u,v,len*(.47+rand()*.31),a-.52-rand()*.55,depth-1)
 }
 ctx.strokeStyle='#77777740'
 for(let i=0;i<12;i++)twig(rand()*1200,600,221,-1.56,6)
 ctx.strokeStyle='#222225cb'
 twig(1315,140,251,3.05,9);twig(-100,-65,224,.84,8);twig(1250,377,172,3.75,7)
 grain(ctx,24)
}
function flowers(ctx){
 // Fine ink contours, tapered leaves, paired veins and radial stamens.
 const rand=random(921)
 ctx.strokeStyle='#6b6b6baf';ctx.lineWidth=1.35
 function draw(path){ctx.stroke(new Path2D(path))}
 function motif(x,y,a,k,fn){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k,k);fn();ctx.restore()
 }
 function leaf(){
  draw('M0 0 Q47 -58 140 -21 Q106 -20 84 -6 Q41 20 0 0 M0 0 Q55 -19 126 -21')
  ctx.lineWidth=.95
  for(let i=0;i<8;i++){
   const t=i*12+8,h=Math.sin(t/128*Math.PI)
   ctx.beginPath();ctx.moveTo(t,-t*.225);ctx.quadraticCurveTo(t+5,-t*.24-14*h,t+22,-t*.25-20*h)
   ctx.moveTo(t,-t*.225);ctx.quadraticCurveTo(t+9,-t*.19+9*h,t+15,-t*.19+15*h);ctx.stroke()
  }
 }
 function bloom(){
  for(let i=0;i<6;i++)motif(0,0,i*1.047+rand()*.17,.71+rand()*.42,()=>{
   draw('M0 0 C-19 -25 -63 -29 -48 -87 C-32 -108 -23 -86 -10 -102 Q3 -116 16 -106 C79 -132 63 -34 0 0 M0 -9 Q-3 -50 -31 -81 M3 -5 Q31 -49 20 -89')
   for(let j=0;j<9;j++){
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(j-6,-22,6*j-24,-27-rand()*51);ctx.stroke()
   }
  })
  for(let j=0;j<31;j++){
   const a=rand()*6.28,l=rand()*25+9,x=Math.cos(a)*l,y=Math.sin(a)*l
   ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x,y);ctx.stroke();circle(ctx,x,y,2,'#747474b0')
  }
 }
 draw('M1127 592 Q909 550 777 340 C616 104 302 77 97 297 M1128 597 Q905 563 769 346 C605 98 284 99 96 305 M910 484 Q843 228 1003 125 M806 387 Q558 319 502 529 M638 213 Q551 206 437 55 M327 165 Q96 207 62 468 M870 479 Q739 471 695 566 M965 526 Q1057 436 1100 475')
 for(const [x,y,a,k] of [[115,276,-1.68,.6],[123,269,2,.8],[171,231,-2.3,.67],[260,186,-2.2,.92],[270,190,2.2,.8],[397,148,-2.72,.7],[518,150,-2,.8],[495,175,2,.85],[553,192,1.45,.52],[789,363,-1.5,.94],[812,392,-.89,.83],[682,381,3.25,.84],[632,390,1.45,.7],[731,362,2.1,.71],[754,362,2.65,.62],[782,480,2,.84],[896,396,-1.7,1],[913,302,-.62,.81],[920,243,-2,.8],[933,220,-.31,.56],[956,180,-1.7,.6],[991,506,-.8,1],[1030,473,-.2,.69],[1116,586,-.42,.47],[101,344,1.57,.76],[137,293,2.78,.81]]){
  motif(x,y,a,k,leaf)
 }
 for(const args of [[990,154,.6,.56],[541,475,1,.73],[636,207,-.1,1.02],[325,133,.2,.77],[925,464,.5,1.22],[1101,462,2,.56],[711,549,.2,.5]])motif(...args,bloom)
}
