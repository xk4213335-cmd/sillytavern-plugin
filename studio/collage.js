import {load,readPhoto} from './crop.js'
import {limit,compose,blank,sourceRect,pixels,paint} from './mosaic.js'

export function setupCollage({notice,modal}){
 const $=s=>document.querySelector(s)
 const root=$('#collage'),canvas=$('#mPreview'),empty=$('#mEmpty'),files=$('#mFiles')

 let items=[],active=-1,settings=blank(),layout,replacing=false,busy=false
 const layouts=[...root.querySelectorAll('[data-layout]')]
 const controls={gap:$('#mGap'),margin:$('#mMargin'),round:$('#mRound'),color:$('#mColor'),ratio:$('#mRatio')}
 function redraw(){
  if(!items.length)return
  layout=compose(items,settings)
  paint(canvas,layout,items,settings,1440,active)
 }
 function setBusy(message=''){
  busy=!!message
  $('#mBusy').textContent=message;$('#mBusy').hidden=!busy
  root.querySelectorAll('button,input:not([type=file]),select').forEach(el=>el.disabled=busy)
  if(!busy)sync()
 }
 function sync(){
  const n=items.length
  if(busy)return
  active=limit(active,0,n-1)
  $('#photoCount').textContent=n+' / 12'
  $('#mClear').disabled=!n
  $('#mExport').disabled=n<2
  $('#mAdd').disabled=n>=12
  $('#mEdit').hidden=canvas.hidden=!n
  empty.hidden=!!n
  layouts.forEach(el=>el.setAttribute('aria-pressed',el.dataset.layout===settings.mode))
  for(const [name,el] of Object.entries(controls))el.value=settings[name]
  if(!n){$('#mTip').textContent='退出页面前请导出。照片仅在当前浏览器处理。';return}
  $('#mBefore').disabled=active===0
  $('#mAfter').disabled=active===n-1
  $('#mIndex').textContent='第 '+(active+1)+' 张'
  $('#mZoom').value=items[active].zoom
  $('#mTip').textContent=n<2?'请再添加一张照片。':'点选照片，拖动取景。切换布局可保留缩放和位置。'
  redraw()
 }
 async function switchPage(show,dark=false){
  $('#darkroom').hidden=!dark
  document.body.classList.toggle('developing',dark)
  $('#roomPage').setAttribute('aria-pressed',dark)
  root.hidden=!show
  document.body.classList.toggle('collaging',show)
  $('#writePage').setAttribute('aria-pressed',!show&&!dark)
  $('#collagePage').setAttribute('aria-pressed',show)
  window.scrollTo(0,0)
  if(show)sync()
 }
 $('#roomPage').onclick=()=>switchPage(false,true)
 $('#writePage').onclick=()=>switchPage(false)
 $('#collagePage').onclick=()=>switchPage(true)
 function pick(replace=false){
  if(busy)return
  replacing=replace;files.multiple=!replace;files.value='';files.click()
 }
 empty.onclick=$('#mAdd').onclick=()=>pick()
 $('#mSwap').onclick=()=>pick(true)
 files.onchange=()=>insert([...files.files],replacing)
 const area=$('#mDrop')
 area.ondragover=e=>{e.preventDefault();area.classList.add('dropping')}
 area.ondragleave=()=>area.classList.remove('dropping')
 area.ondrop=e=>{e.preventDefault();area.classList.remove('dropping');insert([...e.dataTransfer.files],false)}
 async function insert(picked,replace){
  if(!picked.length||busy)return
  const chosen=picked.slice(0,replace?1:12-items.length)
  let failed=0
  for(const [i,file] of chosen.entries()){
   setBusy('正在读取照片 '+(i+1)+' / '+chosen.length)
   try{
    const {img,original:url}=await readPhoto(file,1800)
    const item={img,url,zoom:1,x:.5,y:.5,ratio:img.naturalWidth/img.naturalHeight}
    if(replace)items[active]=item
    else{items.push(item);active=items.length-1}
   }catch{failed++}
  }
  setBusy()
  if(failed)notice(failed+' 张照片读取失败，请换用 JPG、PNG 或 HEIC')
  else if(picked.length>chosen.length)notice('每张拼图最多 12 张照片')
 }
 layouts.forEach(el=>el.onclick=()=>{settings.mode=el.dataset.layout;sync()})
 for(const [name,el] of Object.entries(controls))el.oninput=()=>{
  settings[name]=el.type==='range'?Number(el.value):el.value
  redraw()
 }
 function move(step){
  const target=active+step
  if(!items[target])return
  ;[items[active],items[target]]=[items[target],items[active]]
  active=target;sync()
 }
 $('#mBefore').onclick=()=>move(-1)
 $('#mAfter').onclick=()=>move(1)
 $('#mRemove').onclick=()=>{items.splice(active,1);sync()}
 $('#mReset').onclick=()=>{Object.assign(items[active],{x:.5,y:.5,zoom:1});sync()}
 $('#mZoom').oninput=e=>{items[active].zoom=Number(e.target.value);redraw()}
 const pointers=new Map()
 function position(e){
  const r=canvas.getBoundingClientRect()
  return {x:(e.clientX-r.left)*layout.w/r.width,y:(e.clientY-r.top)*layout.h/r.height}
 }
 function gesture(){
  const [a,b=a]=pointers.values()
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,dist:Math.hypot(a.x-b.x,a.y-b.y)}
 }
 canvas.onpointerdown=e=>{
  if(busy||!items.length)return
  const pt=position(e)
  if(!pointers.size){
   const idx=layout.boxes.findIndex(b=>pt.x>=b.x&&pt.y>=b.y&&pt.x<=b.x+b.w&&pt.y<=b.y+b.h)
   if(idx===-1)return
   active=idx;sync()
  }
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,pt)
 }
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>pointers.delete(e.pointerId)
 canvas.onpointermove=e=>{
  if(!pointers.has(e.pointerId)||!items[active])return
  const from=gesture(),item=items[active],box=layout.boxes[active]
  pointers.set(e.pointerId,position(e))
  const to=gesture(),old=sourceRect(item,box)
  if(from.dist&&to.dist)item.zoom=limit(item.zoom*to.dist/from.dist,1,5)
  const next=sourceRect(item,box)
  function shift(axis,key,length){
   const start=old[axis]+(from[axis]-box[axis])*old[key]/box[key]
   return (limit(start-(to[axis]-box[axis])*next[key]/box[key],0,length-next[key])+next[key]/2)/length
  }
  item.x=shift('x','w',item.img.naturalWidth)
  item.y=shift('y','h',item.img.naturalHeight)
  $('#mZoom').value=item.zoom
  redraw()
 }
 $('#mClear').onclick=()=>{
  modal('清空拼图？','<p>这会清空当前拼图。文字作品及其配图会保留。</p><button class="primary">清空拼图</button><button id="keepPhotos">取消</button>')
  $('#keepPhotos').onclick=()=>$('dialog').close()
  $('dialog .primary').onclick=async()=>{

   $('dialog').close()
   items=[];settings=blank();active=-1;canvas.width=canvas.height=1;sync()
  }
 }
 $('#mExport').onclick=()=>{
  if(items.length<2)return
  const scales=[2048,3072,4096]
  modal('导出拼图',scales.map((side,i)=>'<button class="option saveMosaic">PNG · '+['标准','高清','超清'][i]+'<small>'+pixels(layout,side).join(' × ')+' px</small></button>').join(''))
  document.querySelectorAll('.saveMosaic').forEach((btn,i)=>btn.onclick=async()=>{
   $('dialog').close()
   const result=document.createElement('canvas')
   setBusy('正在生成拼图…')
   try{
    paint(result,layout,items,settings,scales[i])
    const blob=await new Promise(resolve=>result.toBlob(resolve,'image/png'))
    if(!blob)throw Error()
    const link=document.createElement('a')
    link.download='Paperly-拼图-'+Date.now()+'.png'
    link.href=URL.createObjectURL(blob)
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),60000)
   }catch{notice('导出失败，请尝试较小的尺寸')}
   finally{result.width=result.height=1;setBusy()}
  })
 }
 sync()
}
