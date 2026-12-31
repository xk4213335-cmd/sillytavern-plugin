// Artwork is generated on demand. Default and uploaded images use the same
// photo layout, selection and PNG compositor (including iOS).
const originals={
 bloomstory:{画面一:daisy,画面二:white,画面三:dusk},
 marginphoto:{旁注照片:white},windowcut:{取景照片:windowLight},
 stackprint:{画面一:branches,画面二:windowLight,画面三:lake,画面四:winter},
 skybirds:{画面一:shadow,画面二:flight,画面三:few},coastbook:{海岸照片:lake},
 cutfilm:{切片上:branches,切片中:shadow,切片下:windowLight},
 photoinfo:{相册主图:lake},workspace:{页首照片:branches},
 mistlake:{湖景:lake},contents:{目录插图:branches},petals:{飞鸟:swifts},
 onair:{电台横幅:'art/winter.webp',黑胶唱片:vinyl,专辑封面:'mark.png'},
 transfer:{路线地图:route},
 cinelog:{电影海报:poster},
 weather:{天气主图:winter}
}
export const originalPhoto=(id,k)=>Object.hasOwn(originals[id]||{},k)
const cache=new Map()
export function screenPhoto(id,k,night=false){
 if(!originalPhoto(id,k))return ''
 const source=originals[id][k]===swifts&&night?moonSwifts:originals[id][k]
 if(typeof source==='string')return source
 if(!cache.has(source)){
  const canvas=document.createElement('canvas')
  canvas.width=source===vinyl?540:source===poster?640:1200
  canvas.height=source===vinyl?540:source===poster?960:source===route?418:source===lake?400:source===branches?435:[swifts,moonSwifts].includes(source)?645:462
  if([daisy,white,dusk,windowLight,shadow,flight,few].includes(source)){
   canvas.width=880;canvas.height=610
  }
  const ctx=canvas.getContext('2d')
  source(ctx)
  cache.set(source,[swifts,moonSwifts].includes(source)?canvas.toDataURL():canvas.toDataURL('image/jpeg',.93))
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
function moonSwifts(ctx){swifts(ctx,true)}
function swifts(ctx,night=false){
 // A transparent ink drawing, with the same contours in the dark edition.
 const pose=[
  'M-12 0 Q-46 -31 -113 -40 C-64 -44 -27 -33 -3 -12 Q6 -20 15 -13 L27 -12 L17 -6 Q13 0 4 2 C-4 27 -43 42 -97 45 Q-43 30 -21 9 L-58 20 L-34 6 L-60 3 Z',
  'M-16 7 Q-53 -10 -72 -74 Q-29 -29 -6 -11 Q5 -18 13 -11 L24 -8 L14 -5 Q10 2 2 3 Q-2 31 -58 63 Q-29 27 -27 13 L-58 22 L-37 9 L-60 3 Z',
  'M-19 4 Q-54 -14 -93 -12 Q-65 -27 -35 -23 L-62 -63 Q-25 -40 -3 -12 Q7 -20 16 -12 L25 -11 L15 -5 Q11 2 0 4 L-24 11 L-61 20 L-37 8 L-61 6 Z'
 ].map(path=>new Path2D(path))
 const flock=[
  [113,512,.32,-.28,2,.38],[208,416,.47,-.19,0,.5],[300,522,.42,-.38,1,.47],
  [385,362,.84,-.15,1,.73],[467,461,.52,-.42,2,.58],[559,265,.57,.12,0,.51],
  [672,389,1.26,-.36,0,.91],[758,174,.48,-.1,1,.55],[873,261,.88,-.49,2,.76],
  [985,116,.68,-.16,0,.64],[1050,215,.31,-.34,1,.45],[1136,81,.29,-.3,2,.32]
 ]
 for(const [x,y,size,angle,index,alpha] of flock){
  ctx.save()
  ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size)
  ctx.globalAlpha=alpha
  ctx.fillStyle=night?'#ecedf0':'#50545b';ctx.fill(pose[index])
  ctx.strokeStyle=night?'#fbfbfc':'#2c3036';ctx.lineWidth=1.6;ctx.stroke(pose[index])
  ctx.restore()
 }
}
function flight(ctx,count=13){
 fill(ctx,count===13?'#caccce':'#e7e8de')
 const rand=random(537)
 for(let i=0;i<count;i++){
  ctx.save()
  const size=rand()*.8+.3
  ctx.translate(274+rand()*346,73+rand()*462)
  ctx.rotate((rand()-.5)*2.6);ctx.scale(size,size)
  ctx.fillStyle='#1f2122'
  ctx.fill(new Path2D('M0 0 Q-24 -43 -71 -28 L-49 -20 L-63 -20 Q-35 -16 -8 6 L-6 19 L9 17 L4 6 Q31 -14 65 -17 L51 -20 L68 -27 Q19 -41 0 0Z'))
  ctx.restore()
 }
 grain(ctx,38)
}
function few(ctx){flight(ctx,3)}
function daisy(ctx,seed=14){
 const rand=random(seed)
 const wall=ctx.createLinearGradient(0,0,800,600)
 wall.addColorStop(0,'#676664');wall.addColorStop(.6,'#34383a');wall.addColorStop(1,'#7d837b')
 fill(ctx,wall)
 for(let i=0;i<50;i++){
  ctx.fillStyle=rand()>.5?'#cbddbc10':'#0d0b1c18'
  ctx.beginPath();ctx.ellipse(rand()*880,rand()*610,26+rand()*80,5+rand()*34,rand()*6,0,6.29);ctx.fill()
 }
 for(let i=0;i<8;i++){
  ctx.save()
  const x=i===7?452:rand()*870,y=i===7?292:rand()*590,r=i===7?111:rand()*75+33
  ctx.translate(x,y)
  ctx.strokeStyle='#a7ae908a';ctx.lineWidth=4
  ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(120,290,54,720);ctx.stroke()
  ctx.rotate(rand()*5);ctx.scale(1,.47+rand()*.49)
  const petal=ctx.createLinearGradient(0,0,0,-r)
  petal.addColorStop(0,'#858187');petal.addColorStop(.49,i%3&&seed!==89?'#c6bdc6':'#deded5');petal.addColorStop(1,seed===155?'#baa9bd':'#f2f1ea')
  ctx.fillStyle=petal
  for(let j=0;j<15;j++){
   ctx.rotate(.4188)
   ctx.beginPath();ctx.ellipse(0,-r*.56,r*(.1+rand()*.06),r*(.42+rand()*.12),.08*rand(),0,Math.PI*2);ctx.fill()
  }
  circle(ctx,0,0,r*.2,'#aba48e')
  for(let j=0;j<115;j++)circle(ctx,(rand()-.5)*r*.27,(rand()-.5)*r*.28,2,'#5a534655')
  ctx.restore()
 }
 grain(ctx,32)
}
function white(ctx){daisy(ctx,89)}
function dusk(ctx){daisy(ctx,155)}
function windowLight(ctx){
 fill(ctx,'#232322')
 const light=ctx.createLinearGradient(0,0,100,600)
 light.addColorStop(0,'#eee');light.addColorStop(.6,'#999b9b');light.addColorStop(1,'#636567')
 ctx.fillStyle=light;ctx.fillRect(288,92,375,387)
 ctx.fillStyle='#515253'
 for(let x=287;x<=670;x+=123)ctx.fillRect(x,92,7,388)
 for(const y of [94,287,370,390])ctx.fillRect(288,y,375,7)
 ctx.fillStyle='#777';ctx.fillRect(0,479,880,131)
 ctx.fillStyle='#fff5';ctx.fill(new Path2D('M288 479L663 479L545 625L27 625Z'))
 for(let i=0;i<7;i++){
  ctx.fillStyle=['#6e6f6e','#ddd9','#aeacac','#eeee','#b3b3b3','#e6e6e6','#989898'][i]
  const x=198+i*23
  ctx.beginPath();ctx.moveTo(x,46);ctx.bezierCurveTo(x+18,225,x-125,390,x-6,511)
  ctx.lineTo(x+42,513);ctx.bezierCurveTo(x-38,390,x+66,195,x+32,46);ctx.fill()
 }
 grain(ctx,24)
}
function shadow(ctx){
 fill(ctx,'#b3b5b3')
 for(let i=0;i<22;i++){
  ctx.fillStyle='#10101117'
  ctx.fill(new Path2D('M0 0L463 0 Q379 274 112 418 L0 470 Z M432 610 Q609 299 880 214 L880 610 Z'))
  ctx.translate(-3,1)
 }
 grain(ctx,26)
}
