export const limit=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))
export const blank=()=>({mode:'grid',ratio:'auto',margin:12,gap:9,round:0,color:'#ffffff'})
// Layout units are normalized to a 1000-unit short side for border controls.
export function compose(photos,settings){
 const {mode,ratio,gap,margin}=settings
 const n=photos.length,boxes=[]
 if(!n)return {w:0,h:0,boxes}
 const across=mode==='across',down=mode==='down',auto=ratio==='auto'
 const cols=Math.ceil(Math.sqrt(n)), rows=Math.ceil(n/cols)
 const wanted=auto?(n===1?photos[0].ratio:mode==='grid'?cols/rows:1):ratio.split(':').map(Number).reduce((x,y)=>x/y)
 let w=1000*Math.max(1,wanted),h=1000/Math.min(1,wanted)
 const rect=(x,y,width,height)=>boxes.push({x:x+margin,y:y+margin,w:width,h:height})
 if(auto&&(across||down)){
  let offset=0
  for(const item of photos){
   const length=1000*(across?item.ratio:1/item.ratio)
   if(across)rect(offset,0,length,1000)
   else rect(0,offset,1000,length)
   offset+=length+gap
  }
  w=(across?offset-gap:1000)+2*margin
  h=(down?offset-gap:1000)+2*margin
 }else{
  const width=w-2*margin,height=h-2*margin
  function grid(num,left,top,wide,high,r){
   const rowHeight=(high-(r-1)*gap)/r
   let leftOver=num
   for(let i=0;i<r;i++){
    const inRow=Math.ceil(leftOver/(r-i)),cell=(wide-(inRow-1)*gap)/inRow
    for(let j=0;j<inRow;j++)rect(left+j*(cell+gap),top+i*(rowHeight+gap),cell,rowHeight)
    leftOver-=inRow
   }
  }
  if(mode==='feature'&&n>1){
   const side=w>=h&&n<=5
   if(side){
    const main=(width-gap)*.62
    rect(0,0,main,height)
    grid(n-1,main+gap,0,width-main-gap,height,n-1)
   }else{
    const main=(height-gap)*(n>6?.46:.57)
    rect(0,0,width,main)
    grid(n-1,0,main+gap,width,height-main-gap,Math.ceil((n-1)/4))
   }
  }else grid(n,0,0,width,height,across?1:down?n:rows)
 }
 return {w,h,boxes}
}
// x and y are normalized source centers, so a layout swap preserves the subject.
export function sourceRect(photo,box){
 const {naturalWidth:w,naturalHeight:h}=photo.img
 const scale=Math.max(box.w/w,box.h/h)*photo.zoom
 const sw=Math.min(w,box.w/scale),sh=Math.min(h,box.h/scale)
 return {x:limit(photo.x*w-sw/2,0,w-sw),y:limit(photo.y*h-sh/2,0,h-sh),w:sw,h:sh}
}
export function pixels(layout,longSide){
 const scale=Math.min(longSide/Math.max(layout.w,layout.h),Math.sqrt(15000000/layout.w/layout.h))
 return [Math.max(1,Math.round(layout.w*scale)),Math.max(1,Math.round(layout.h*scale))]
}
export function paint(canvas,layout,photos,style,side,selected=-1){
 const [w,h]=pixels(layout,side)
 if(canvas.width!==w)canvas.width=w
 if(canvas.height!==h)canvas.height=h
 const ctx=canvas.getContext('2d')
 ctx.fillStyle=style.color
 ctx.fillRect(0,0,w,h)
 ctx.imageSmoothingQuality='high'
 const dx=w/layout.w,dy=h/layout.h
 layout.boxes.forEach((box,i)=>{
  const photo=photos[i],r=sourceRect(photo,box)
  const x=Math.round(box.x*dx),y=Math.round(box.y*dy)
  const width=Math.round((box.x+box.w)*dx)-x,height=Math.round((box.y+box.h)*dy)-y
  const radius=Math.min(style.round*dx,width/2,height/2)
  ctx.save()
  ctx.beginPath()
  if(radius&&ctx.roundRect)ctx.roundRect(x,y,width,height,radius)
  else ctx.rect(x,y,width,height)
  ctx.clip()
  ctx.drawImage(photo.img,r.x,r.y,r.w,r.h,x,y,width,height)
  if(i===selected&&photos.length>1){
   ctx.strokeStyle='#0007';ctx.lineWidth=side/70;ctx.stroke()
   ctx.strokeStyle='#fff';ctx.lineWidth=side/120;ctx.stroke()
  }
  ctx.restore()
 })
}
