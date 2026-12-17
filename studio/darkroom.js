import {readPhoto} from './crop.js'
const ranges=[
 ['light','曝光',-100],['contrast','对比度',-100],['sat','饱和度',-100],
 ['temp','色温',-100],['tint','色调',-100],['fade','褪色',0],
 ['noise','颗粒',0],['vignette','暗角',0]
]
const presets=[
 ['原片',{}],['柔雾',{light:17,contrast:-14,sat:-18,fade:16,temp:-6}],
 ['冷银',{light:6,contrast:14,sat:-43,temp:-19,tint:5,noise:9}],
 ['杏仁',{light:10,temp:29,sat:-12,fade:14,tint:8,noise:13}],
 ['青柠',{light:8,contrast:7,temp:4,tint:-29,sat:10,fade:6}],
 ['夜航',{light:-16,sat:-23,temp:-32,contrast:24,tint:12,noise:14,vignette:48}],
 ['默片',{sat:-100,contrast:26,fade:8,noise:26,vignette:17}]
]
export const neutral=()=>Object.fromEntries(ranges.map(([key])=>[key,0]))
export function develop(data,w,h,values){
 const v={...neutral(),...values}
 const exposure=2**(v.light/85),contrast=2**(v.contrast/90),sat=1+v.sat/100
 const lift=128*(1-contrast),amount=exposure*contrast
 const temperature=v.temp*.46,tint=v.tint*.32,fade=v.fade*.005
 let seed=4567
 for(let y=0,i=0;y<h;y++){
  const dy=(2*y+1)/h-1
  for(let x=0;x<w;x++,i+=4){
   const dx=(2*x+1)/w-1
   const edges=Math.min(1,(dx*dx+dy*dy)*.52)
   const shadows=(1-edges*edges*v.vignette*.009)
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const grain=(seed/4294967296-.5)*v.noise*.84
   const luma=.299*data[i]+.587*data[i+1]+.114*data[i+2]
   const scale=amount*sat*(1-fade)*shadows
   const bias=(lift+amount*luma*(1-sat))*(1-fade)*shadows+fade*143+grain
   data[i]=data[i]*scale+bias+temperature+tint*.5
   data[i+1]=data[i+1]*scale+bias-tint
   data[i+2]=data[i+2]*scale+bias-temperature+tint*.5
  }
 }
 return data
}
export async function setupRoom({getLocal,writeLocal,notice,modal,accountKey}){
 const $=sel=>document.querySelector(sel)
 const canvas=$('#dPreview'),ctx=canvas.getContext('2d',{willReadFrequently:true})
 const storage='darkroom-filters:'+accountKey
 let recipes=await getLocal(storage)||[],settings=neutral(),photo,base,scheduled,comparing=false
 const open=$('#dFile'),dialog=$('dialog')
 function set(values){
  settings={...neutral(),...values}
  for(const [key] of ranges){
   $('#d'+key).value=settings[key]
   $('#d'+key+'Val').textContent=settings[key]
  }
  request()
 }
 function request(){
  if(!scheduled)scheduled=requestAnimationFrame(()=>{
   scheduled=null
   if(!base)return
   if(comparing)ctx.putImageData(base,0,0)
   else{
    const frame=ctx.createImageData(base.width,base.height)
    frame.data.set(base.data)
    develop(frame.data,frame.width,frame.height,settings)
    ctx.putImageData(frame,0,0)
   }
   ;[...$('#dLooks').children].forEach((btn,i)=>{
    const values=[...presets,...recipes][i][1]
    btn.setAttribute('aria-pressed',ranges.every(([k])=>(values[k]||0)===settings[k]))
   })
  })
 }
 function choices(){
  const strip=$('#dLooks')
  strip.replaceChildren()
  const small=document.createElement('canvas')
  small.width=100;small.height=80
  const brush=small.getContext('2d',{willReadFrequently:true})
  if(photo){
   const q=Math.min(photo.naturalWidth/100,photo.naturalHeight/80)
   brush.drawImage(photo,(photo.naturalWidth-100*q)/2,(photo.naturalHeight-80*q)/2,100*q,80*q,0,0,100,80)
  }
  for(const [name,val] of [...presets,...recipes]){
   const btn=document.createElement('button')
   btn.title=btn.textContent=name
   const thumb=small.cloneNode()
   const pixels=brush.getImageData(0,0,100,80)
   develop(pixels.data,100,80,val)
   thumb.getContext('2d').putImageData(pixels,0,0)
   btn.prepend(thumb)
   btn.onclick=()=>set(val)
   strip.append(btn)
  }
  $('#dManage').hidden=!recipes.length
 }
 $('#dSliders').innerHTML=ranges.map(([key,title,min])=>'<label>'+title+'<input type="range" id="d'+key+'" min="'+min+'" max="100" value="0"><span id="d'+key+'Val">0</span></label>').join('')
 for(const [key] of ranges)$('#d'+key).oninput=e=>{
  settings[key]=+e.target.value
  $('#d'+key+'Val').textContent=settings[key];request()
 }
 function busy(on){
  $('#dControls').inert=on
  $('#dPick').disabled=$('#dOpen').disabled=$('#dClear').disabled=$('#dExport').disabled=on
 }
 function message(msg){$('#dMsg').textContent=msg}
 function ready(active){
  $('#dEmpty').hidden=active
  for(const key of ['dPhoto','dControls','dClear','dPick','dExport'])$('#'+key).hidden=!active
  $('#darkroom').classList.toggle('loaded',active)
 }
 $('#dPick').onclick=$('#dOpen').onclick=()=>{open.value='';open.click()}
 open.onchange=async()=>{
  if(!open.files[0])return
  busy(true);message('正在读取照片…')
  try{
   const {img}=await readPhoto(open.files[0],3600)
   const k=Math.min(1,1120/Math.max(img.naturalWidth,img.naturalHeight))
   canvas.width=Math.max(1,Math.round(img.naturalWidth*k));canvas.height=Math.max(1,Math.round(img.naturalHeight*k))
   ctx.drawImage(img,0,0,canvas.width,canvas.height)
   base=ctx.getImageData(0,0,canvas.width,canvas.height)
   photo=img
   ready(true);choices();set({})
   message('导出尺寸　'+img.naturalWidth+' × '+img.naturalHeight+' px')
  }catch{message('照片读取失败，请尝试 JPG、PNG、WebP 或 HEIC。')}
  finally{busy(false)}
 }
 $('#dReset').onclick=()=>set({})
 $('#dClear').onclick=()=>{
  photo=base=null;canvas.width=canvas.height=1;open.value=''
  $('#dLooks').replaceChildren();ready(false);message('')
 }
 const hold=$('#dHold')
 function compare(value){
  comparing=value
  hold.setAttribute('aria-pressed',value)
  request()
 }
 hold.onpointerdown=e=>{hold.setPointerCapture(e.pointerId);compare(true)}
 hold.onpointerup=hold.onlostpointercapture=hold.onpointercancel=hold.onblur=()=>compare(false)
 hold.onkeydown=e=>{if([' ','Enter'].includes(e.key))compare(true)}
 hold.onkeyup=()=>compare(false)
 hold.oncontextmenu=e=>e.preventDefault()
 $('#dSave').onclick=()=>{
  modal('保存滤镜','<p>保存当前参数，下次可以直接套用到其他照片。滤镜只保存在当前浏览器。</p><input id="dName" maxlength="12" placeholder="滤镜名称"><button id="dConfirm" class="primary">保存</button><p id="dError"></p>')
  $('#dName').focus()
  $('#dConfirm').onclick=async()=>{
   const name=$('#dName').value.trim()
   if(!name||[...presets,...recipes].some(([n])=>n===name)){$('#dError').textContent='请输入未用过的名称';return}
   const next=[...recipes,[name,{...settings}]]
   try{
    await writeLocal(storage,next);recipes=next;choices();request();dialog.close()
    $('#dLooks').scrollLeft=$('#dLooks').scrollWidth
   }catch{notice('滤镜未能保存');dialog.close()}
  }
 }
 $('#dManage').onclick=()=>{
  modal('我的滤镜','<div id="dSaved"></div>')
  recipes.forEach(([name],i)=>{
   const btn=document.createElement('button')
   btn.textContent='删除「'+name+'」'
   btn.onclick=async()=>{
    if(!btn.dataset.confirm){btn.dataset.confirm='1';btn.textContent='确认删除「'+name+'」';return}
    try{
     const next=recipes.filter((_,j)=>i!==j)
     await writeLocal(storage,next);recipes=next;choices();request()
     dialog.close()
    }catch{dialog.close();notice('移除失败')}
   }
   $('#dSaved').append(btn)
  })
 }
 $('#dExport').onclick=async()=>{
  if(!photo)return
  busy(true);message('正在生成 PNG…')
  const out=document.createElement('canvas')
  try{
   await new Promise(ok=>setTimeout(ok,40))
   const w=out.width=photo.naturalWidth,h=out.height=photo.naturalHeight
   const brush=out.getContext('2d',{willReadFrequently:true})
   brush.drawImage(photo,0,0)
   const data=brush.getImageData(0,0,w,h)
   develop(data.data,w,h,settings)
   brush.putImageData(data,0,0)
   const blob=await new Promise(resolve=>out.toBlob(resolve,'image/png'))
   if(!blob)throw Error()
   const link=document.createElement('a')
   link.download='Paperly-暗房-'+Date.now()+'.png'
   link.href=URL.createObjectURL(blob);link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),60000)
   message('PNG 已生成　'+w+' × '+h+' px')
  }catch{message('导出失败，请尝试尺寸较小的照片。')}
  finally{out.width=out.height=1;busy(false)}
 }
}
