import {setupBulletin} from './bulletin.js?v=25'
import {cloud,tones,layoutLyrics} from './cloud.js?v=25'
import {stockDefaults} from './prints.js?v=25'
import {discussion,setReplies} from './discussions.js?v=23'
import {paperLayer,leafPreview,printLeaf,indentParagraphs} from './leaf.js?v=23'
import {originalPhoto,screenPhoto} from './screen-art.js?v=25'
import {redact} from './privacy.js'
import {cropChoices,flexible,editionRatio,ratioLabel,parseRatio} from './aspects.js?v=20'
import {positionProof,positionPhoto,svgURL,entrySize} from './geometry.js?v=23'
import {layered,backdrop,paintGlass} from './glass.js?v=23'
import {applyFields,fieldStyle,changeStyle,familyOf,requests,forgetFont} from './typography.js?v=18'

import {setupRoom} from './darkroom.js?v=16'
import {paper,inserted,shapes,positions,mask,clip,artKeys,config,place,nextArt,restore,canComment,commentsOn,toggleReplies,typeStyle} from './paper.js?v=25'
import {editions,edition,extra,seeds,isChat,chatIds,lineKey} from './editions.js?v=25'
import {swatches,mix,readable,lum} from './colors.js?v=16'
import {fontStorage} from './local-fonts.js?v=18'

import {setupCollage} from './collage.js?v=17'
import {fonts,findFont,prepare,available,release,retain,stopWorker} from './fonts.js?v=18'
import {networks,post,builtin,replies,prefix,amount,ratiosForPhotos,setting,proportion,isArt,isHead,defaults,badge,palette,profileTemplate,socialTemplate} from './social.js?v=25'
import {load,readPhoto,cropEditor,cropRect} from './crop.js?v=16'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const icon=name=>'<i data-lucide="'+name+'"></i>', icons=()=>lucide.createIcons()
icons()
$('#room').inert=$('footer').inert=true
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const logo='mark.png'
const emblem=await load(logo)
const banner=document.createElement('canvas')
banner.width=1620;banner.height=548
const brush=banner.getContext('2d')
const wash=brush.createLinearGradient(0,0,1620,548)
for(const [t,col] of [[0,'#d3d3d6'],[.48,'#fafafa'],[1,'#dedee1']])wash.addColorStop(t,col)
brush.fillStyle=wash;brush.fillRect(0,0,1620,548)
brush.globalCompositeOperation='multiply'
brush.drawImage(emblem,676,112,268,268)
brush.fillStyle='#424247';brush.textAlign='center';brush.font='italic 46px Georgia,serif';brush.fillText('Paperly',810,435)
const cover=banner.toDataURL('image/jpeg',.93)
brush.globalCompositeOperation='difference'
brush.fillStyle='#fff'
brush.fillRect(0,0,banner.width,banner.height)
const nightCover=banner.toDataURL('image/jpeg',.93)
banner.width=banner.height=0
const samples={署名:'Guest',用户名:'paperly',简介:'',加入时间:'2024年3月',关注数:'128',粉丝数:'2,365',时间:'2小时',正文:''}
const mark=name=>lucide.createElement(lucide.icons[name],{width:46,height:46,'stroke-width':1.6}).outerHTML
const actions=`<div style="display:flex;justify-content:space-around;border-top:2px solid #e5ebef;padding:32px 0;color:#526471">${['MessageCircle','Repeat2','Heart','Bookmark','Share'].map(mark).join('')}</div>`
const avatar=size=>`<img src="{{头像}}" data-photo="头像" style="width:${size}px;height:${size}px;object-fit:cover;border-radius:50%;border:9px solid white;background:#e6edf2">`
const identity='<div><b style="font-size:52px">{{署名}}</b><div style="color:#536471">@{{用户名}}</div></div>'
const profile=['推特主页','#ffffff','#101921',`<div style="line-height:1.4"><img src="{{封面图}}" data-photo="封面图" style="display:block;width:100%;height:365px;object-fit:cover;object-position:center bottom"><div style="padding:0 46px"><div style="margin-top:-126px;position:relative;display:flex;align-items:end;justify-content:space-between">${avatar(260)}<b style="color:white;background:#111;border-radius:60px;padding:16px 54px;margin-bottom:22px">关注</b></div>${identity}<p style="margin:24px 0">{{简介}}</p><span style="color:#536471">{{加入时间}} 加入</span><p style="margin:26px 0"><b>{{关注数}}</b> 正在关注　　 <b>{{粉丝数}}</b> 关注者</p></div><div style="display:flex;justify-content:space-around;border-bottom:2px solid #e5ebef;color:#536471;padding-top:22px"><b style="color:#111;padding-bottom:18px;border-bottom:10px solid #1d9bf0">帖子</b><span>回复</span><span>媒体</span><span>喜欢</span></div><div style="padding:36px;display:flex;gap:18px">${avatar(128)}<div style="flex:1;min-width:0"><b>{{署名}}</b>　<span style="color:#536471">@{{用户名}} · {{时间}}</span><div data-copy="" style="line-height:1.55;margin:12px 0 22px">{{正文}}</div>${actions}</div></div></div>`]
const templates=[profile]
const initial={version:4,id:0,bodyOnly:false,auto:true,values:samples,pics:{},height:1440,name:'未命名作品',size:100,spacing:0}
let state=structuredClone(initial),custom=[],tab=0,zoom=0,back=[],forward=[],timer
const scopeId='st:'+encodeURIComponent(window.frameElement?.dataset.paperlyScope||'standalone')
const db=await new Promise(resolve=>{
 try{
  const req=indexedDB.open('paperly:'+scopeId,1)
  req.onupgradeneeded=()=>req.result.createObjectStore('data')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=req.onblocked=()=>resolve(null)
 }catch{resolve(null)}
})
const data=()=>db.transaction('data','readwrite').objectStore('data')
let guest={name:'Guest',avatar:'',art:''}
async function getLocal(key){
 if(!db)return
 return new Promise(resolve=>{
  const read=data().get(key)
  read.onsuccess=()=>resolve(read.result)
  read.onerror=()=>resolve()
 })
}
function writeLocal(key,value){
 return new Promise((resolve,reject)=>{
  if(!db)return reject(Error('浏览器不支持本地保存'))
  const tx=data().put(value,key).transaction
  tx.oncomplete=()=>resolve()
  tx.onabort=tx.onerror=()=>reject(Error('保存失败，请检查浏览器空间'))
 })
}
function newProject(user){
 const fresh=structuredClone(initial)
 fresh.values.署名=user.name
 fresh.values.用户名=user.name
 return {state:fresh,custom:[]}
}
const localUser=await getLocal('guest-profile')
if(localUser)guest={...guest,...localUser}
const owner=()=>guest
// One layout per Tavern user, written atomically. Separate the photo payload so
// long typing sessions don't repeatedly clone all imported images.
const legacyKey='paperly:tab:'+scopeId
const latestKey='last-layout',mediaKey='last-layout-photos'
let roles={}, privacy={}, seen={char:new Set(),user:new Set()}
let dirty=false,saveTimer,saveRevision=0,photoRefs,hasLayout=false
const removeLegacy=()=>{try{sessionStorage.removeItem(legacyKey)}catch{}}
function loadLast(){
 if(!db)return Promise.resolve()
 return new Promise(resolve=>{
  const store=db.transaction('data').objectStore('data')
  const item=store.get(latestKey),media=store.get(mediaKey)
  store.transaction.oncomplete=()=>resolve(item.result&&{...item.result,pics:media.result||{}})
  store.transaction.onabort=()=>resolve()
 })
}
let saved=await loadLast()
if(saved?.state?.values){
 state=restore({...saved.state,pics:saved.pics})
 custom=saved.custom||[]
 roles=saved.roles||{}
 privacy=saved.privacy||{}
 seen=saved.seen||seen
 hasLayout=true
 removeLegacy()
}else{
 state=newProject(owner()).state
 try{state.values.正文=sessionStorage.getItem(legacyKey)||''}catch{}
 if(state.values.正文)queueDraft()
}
saved=null
function failedSave(revision){
 if(revision!==saveRevision)return
 photoRefs=null;dirty=true
 $('#status').textContent='未保存'
 notice('未能保留最近排版，请检查浏览器的存储权限和剩余空间')
}
function checkpoint(clear=false){
 clearTimeout(saveTimer);saveTimer=null
 if(!dirty&&!clear)return
 const revision=++saveRevision
 dirty=false
 try{
  const store=data(),tx=store.transaction
  tx.onabort=()=>failedSave(revision)
  tx.oncomplete=()=>{
   if(revision!==saveRevision)return
   removeLegacy()
   if(!dirty)$('#status').textContent=clear?'':'仅保留最近一份'
  }
  if(clear){
   store.delete(latestKey);store.delete(mediaKey);photoRefs=null
   removeLegacy()
  }else{
   const {pics,...layout}=state
   store.put({state:layout,custom,roles,privacy,seen},latestKey)
   if(!photoRefs||Object.keys(pics).length!==Object.keys(photoRefs).length||
     Object.keys(pics).some(k=>pics[k]!==photoRefs[k])){
    store.put(pics,mediaKey)
    photoRefs={...pics}
   }
  }
 }catch{failedSave(revision)}
}
function queueDraft(){
 dirty=true;hasLayout=true
 saveTimer??=setTimeout(checkpoint,240)
}
window.addEventListener('pagehide',()=>{checkpoint();if(document.hidden)release()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint()})
window.addEventListener('pageshow',e=>{if(e.persisted)preview()})
const userFonts=await fontStorage(getLocal,writeLocal,scopeId)
const prefKey='studio-prefs:'+scopeId
let oldTheme=0

const preferences=await getLocal(prefKey)||{theme:oldTheme}
const favorites=new Set(preferences.favorites||[])
function storePrefs(){
 preferences.favorites=[...favorites]
 writeLocal(prefKey,preferences).catch(()=>notice('本机设置保存失败'))
}
const library=()=>templates.concat(custom)
function current(){
 if(extra(state))return edition(state,palette(state),k=>!!photo(state,k)||!!roleAvatar(state,k))
 if(post(state))return socialTemplate(state,k=>!!photo(state,k)||!!roleAvatar(state,k))
 if(state.id===0)return profileTemplate(state,profile)
 return custom[state.id-1]
}
const keys=()=>[...new Set([...current()[3].matchAll(/{{([^{}]+)}}/g)].map(m=>m[1]))]
function slots(html){
 const t=document.createElement('template')
 t.innerHTML=html
 return new Set([...t.content.querySelectorAll('img[src]')].map(el=>el.getAttribute('src').trim().match(/^{{([^{}]+)}}$/)?.[1]).filter(Boolean))
}
const picture=k=>slots(current()[3]).has(k)
// Keep identically named slots in different templates independent.
const slotKey=(s,k)=>(post(s)?'post':isChat(s)&&k!=='背景图'?'chats':s.id)+':'+k
const photo=(s,k)=>s.pics[slotKey(s,k)]
const src=(s,k)=>photo(s,k)?.url||roleAvatar(s,k)||screenPhoto(s.id,k,s.night)||(builtin(s)?(k==='头像'?(owner().avatar||logo):isHead(k)||s.id==='ig'&&k==='配图1'?logo:k==='封面图'?(s.night?nightCover:cover):''):'')
// Use the same 1080px layout and typography for measurement, preview and export.
// The measuring document cannot run template scripts or load external resources.
const ruler=document.createElement('iframe')
ruler.setAttribute('sandbox','allow-same-origin')
ruler.setAttribute('aria-hidden','true')
ruler.tabIndex=-1
ruler.style.cssText='position:fixed;left:-2000px;top:0;width:1080px;height:1px;border:0;visibility:hidden;pointer-events:none'
const baseCSS='*{box-sizing:border-box}div:empty:not([style*="height"]):not([style*="flex:1"]){margin-block:0!important}img[src=""]{visibility:hidden}'
ruler.srcdoc=`<!doctype html><html lang="zh-CN"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"><style>html,body{margin:0;overflow:hidden}</style><body></body></html>`
await new Promise(resolve=>{ruler.onload=resolve;document.body.append(ruler)})

// Use the measured photo rectangles both for the interactive preview and PNG.
// Keeping the photo bytes outside the SVG avoids large nested data URLs in WebKit.
function render(s){
 const [,bg,color,html]=current()
 const profile=builtin(s)
 const t=document.createElement('template')
 const pics=slots(html)
 const scale=(extra(s)||post(s))&&(s.bodyOnly??false)?1:s.size/100
 const scaled=html.replace(/font-size:([\d.]+)px/g,(_,v)=>'font-size:'+v*scale+'px')
 t.innerHTML=scaled.trim()
 const xml=new XMLSerializer()
 if(!profile)for(const el of t.content.querySelectorAll('[style]')){
  el.style.removeProperty('font-family');el.style.removeProperty('font-weight')
 }
 const outputImage=k=>privacy.faces&&isHead(k)?logo:src(s,k)
 // A blank total follows the authored replies, even while their list is hidden.
 const total=s.id==='youtube'?1:replies(s).length
 const display=canComment(s)&&!String(s.values.评论数??'').trim()
  ?{...s,values:{...s.values,评论数:String(total)}}:s
 applyFields(t.content,display,pics,k=>profile?'':outputImage(k))
 if(s.id==='cloudlines')layoutLyrics(t.content,s)
 if(s.id==='leaf')indentParagraphs(t.content)
 const hits=redact(t.content,maskWords(),privacy.mode,s.night)
 $('#save').classList.toggle('active',!!masked())
 const markup=[...t.content.childNodes].filter(n=>n.nodeType!==3||n.textContent.trim()).map(n=>xml.serializeToString(n)).join('')
 const family=familyOf(s.font)
 const bodyOnly=profile&&(s.bodyOnly??false)
 const copyStyle=(extra(s)||post(s))?';font-size:'+s.size+'%;letter-spacing:'+s.spacing+'px':''
 const fontCSS=typeStyle(s,family,bodyOnly,copyStyle)
 const font=`font-size:${36*scale}px;font-family:${bodyOnly?'system-ui':family} !important;font-weight:${bodyOnly?400:s.weight||400} !important;-webkit-text-size-adjust:none;letter-spacing:${(extra(s)||post(s))&&bodyOnly?0:s.spacing}px`
 const content=`<div xmlns="http://www.w3.org/1999/xhtml" lang="zh-CN" style="position:relative;display:flow-root;width:1080px;${s.auto?'':'height:'+s.height+'px;'}background:${layered(s)||stockDefaults[s.id]?'transparent':s.bg||bg};color:${s.color||color};${font};white-space:pre-line;overflow-wrap:anywhere"><style>${baseCSS}${fontCSS}</style>${markup}</div>`
 const doc=ruler.contentDocument
 doc.body.innerHTML=content
 const page=doc.body.firstElementChild
 for(const img of page.querySelectorAll('img[data-shape]')){
  img.style.height=img.getBoundingClientRect().width/Number(img.dataset.ratio)+'px'
 }
 // Bound horizontal travel on tall sheets. Photos are separate canvas layers,
 // so measure their unrotated boxes around the transformed centers.
 const turn=extra(s)?page.querySelector('[data-turn]'):null
 const rotation=turn?Math.min(+turn.dataset.turn,Math.atan2(1050-turn.offsetWidth,turn.offsetHeight)*180/Math.PI):0
 if(turn)turn.style.transform='rotate('+rotation+'deg)'
 const h=Math.ceil(Math.max(page.scrollHeight,page.getBoundingClientRect().height))
 const images=[...page.querySelectorAll('img')].map((img,i)=>{
  let {width,height,left,top}=img.getBoundingClientRect()
  const angle=turn?.contains(img)?rotation:s.id==='stackprint'?Number(img.dataset.tilt||0):0
  if(angle){
   left+=(width-img.offsetWidth)/2;top+=(height-img.offsetHeight)/2
   width=img.offsetWidth;height=img.offsetHeight
  }
  const key=profile?img.dataset.photo:[...pics][i]
  const round=key==='黑胶唱片'||isHead(key)&&s.id!=='wx'&&!(s.id==='moments'&&key==='头像'),pad=s.id===0&&round?9:0
  const points=mask(img.dataset.shape)
  const radius=round?width/2:img.dataset.shape==='rounded'?Math.min(width,height)*.15:Number(img.dataset.radius||0)
  const crop=((post(s)||discussion(s))&&isArt(key)||paper(s)&&inserted(key))?cropRect(photo(s,key),width/height):null
  const corners=img.dataset.edge==='left'?[radius,0,0,radius]:img.dataset.edge==='right'?[0,radius,radius,0]:null
  return {width,height,left,top,angle,corners,key,url:outputImage(key),round,pad,radius,points,crop}
 })
 const glass=backdrop(s,page,src(s,'背景图'),s.bg||bg,s.color||color)
 doc.body.replaceChildren()
 document.documentElement.style.setProperty('--chosen-font',familyOf(fieldStyle(s,'正文').font||s.font))
 document.documentElement.style.setProperty('--chosen-weight',fieldStyle(s,'正文').weight||s.weight||400)
 const measured=turn||paper(s)&&images.length?xml.serializeToString(page):content
 const embed=[...currentFonts.keys()].map(k=>available(k,'')?.css||'').join('')
 const output=embed?measured.replace('<style>',()=>'<style>'+embed):measured
 layout={hits,content:output,glass,leaf:stockDefaults[s.id]?paperLayer(s,s.bg||bg):null,height:s.auto?Math.max(1,h):s.height,bg:s.bg||bg,overflow:!s.auto&&h>s.height+1,images,profile}
}

let layout,showWhole=null
function notice(t){let el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2400)}
function remember(){queueDraft();$('#status').textContent='本机编辑';back.push({...state,values:{...state.values},pics:{...state.pics}});if(back.length>(Object.keys(state.pics).length?16:36))back.shift();forward=[]}
function setPane(i){
 flushPreview()
 document.body.dataset.pane=i
 if(i===1)paintPreview();else clearPreview()
 $('#room').inert=true
 all('footer [data-nav]').forEach(b=>b.classList.toggle('active',+b.dataset.nav===i))
 adjust()
}
function adjust(){
 if(!layout||!$('#stage').clientWidth)return
 const stage=$('#stage')
 const style=getComputedStyle(stage)
 const width=(stage.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight))/1080
 const fit=Math.min(width,(stage.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom))/layout.height)
 const full=showWhole??(fit>=width*.69)
 const z=zoom||Math.max(.001,state.auto&&!full?width:fit)
 positionProof($('#frame'),$('#proof'),$('#poster'),layout,z)
 $('output').textContent=Math.round(z*100)+'%'
 $('#fit').title=state.auto&&full&&!zoom?'按宽度显示':'适应画布'
}
function clearPreview(){
 $('#poster').removeAttribute('src')
 $('#overlays').replaceChildren()
 $('#glassLayer')?.remove()
}
function paintPreview(){
 $('#poster').src=svgURL(layout)
 const page=layout
 const existing=$('#glassLayer')
 if(page.leaf){
  existing?.remove();$('#proof').prepend(leafPreview(page.leaf))
 }else if(page.glass){
  paintGlass(page).then(canvas=>{
   if(page!==layout||document.body.dataset.pane!=='1')return
   canvas.id='glassLayer'
   existing?.remove();$('#proof').prepend(canvas)
  }).catch(()=>{if(page===layout)notice('背景图未能载入，请重新选择')})
 }else existing?.remove()
 const layer=$('#overlays')
 if(!layout.profile)layer.replaceChildren()
 else{
  while(layer.children.length>layout.images.length)layer.lastChild.remove()
  layout.images.forEach(({key,url,round,crop,pad},i)=>{
   let btn=layer.children[i]
   if(!btn){
    btn=document.createElement('button')
    btn.append(new Image())
    layer.append(btn)
   }
   const box=layout.images[i]
   btn.style.clipPath=clip(box.points)
   positionPhoto(btn,box)
   if(box.corners)btn.style.borderRadius=box.corners.join('px ')+'px'
   btn.style.transform=box.angle?'rotate('+box.angle+'deg)':''
   btn.title='编辑'+key
   btn.className=round?'round':''
   btn.style.background=pad?layout.bg:'transparent'
   btn.onclick=()=>openPhoto(key)
   const img=btn.firstChild
   if(img.getAttribute('src')!==url)img.src=url
   img.style.cssText=crop?'position:absolute;width:'+crop.iw/crop.w*100+'%;height:'+crop.ih/crop.h*100+'%;left:'+-crop.left/crop.w*100+'%;top:'+-crop.top/crop.h*100+'%':''
  })
 }
}
let pendingPreview
function typing(){
 clearTimeout(pendingPreview)
 pendingPreview=setTimeout(preview,document.body.dataset.pane==='home'?320:140)
}
function flushPreview(){if(pendingPreview)preview()}
function preview(){
 clearTimeout(pendingPreview);pendingPreview=null
 updateFont()
 render(state)
 syncRoom()
 if(document.body.dataset.pane==='1')paintPreview()
 else clearPreview()
 syncAppearance()
 $('#undo').disabled=!back.length;$('#redo').disabled=!forward.length
 $('#rename').firstChild.textContent=state.name+' '
 $('#ratio span').textContent=state.auto?'自适应':ratios[state.height]
 $('#ratio').title='画布比例 · 1080 × '+layout.height+' px'
 $('#overflow').hidden=!layout.overflow
 adjust()
}
function bind(sel,fn){all(sel).forEach((b,i)=>b.onclick=()=>fn(i,b))}
function refresh(){
 const [name]=current()
 $('#templateName').innerHTML=escape(name)+'<small>'+subname(state.id)+'</small>'
 $('#badge').innerHTML=badge(state.id)
 $('#badge').className=brand(state.id)
 $('#templateLink').firstElementChild.outerHTML='<span class="brandMark">'+badge(state.id)+'</span>'
 if(!canComment(state)&&tab===2)tab=0
 preview();media();fields()
 for(const el of all('#media img,#fields img'))el.loading='lazy'
}
function pick(accept,fn){
 const f=document.createElement('input')
 f.type='file';f.accept=accept;f.hidden=true
 ;(dialog.open?dialog:document.body).append(f)
 f.onchange=()=>{const file=f.files[0];f.remove();if(file)fn(file)}
 f.oncancel=()=>f.remove()
 f.click()
}
const fieldsNode=$('#fields')
function add(html){fieldsNode.insertAdjacentHTML('beforeend',html);return fieldsNode.lastElementChild}
function control(label,key,target,type='text',opts='',parent=fieldsNode){
 const v=target[key]??''
 const tag=type==='area'?'textarea':'input'
 const row=document.createElement('label')
 row.innerHTML=escape(label)+'<small></small>'
 const el=document.createElement(tag)
 if(tag==='input')el.type=type
 el.setAttribute('aria-label',label)
 el.dataset.key=key
 if(key==='评论数')el.placeholder='自动 · '+(state.id==='youtube'?1:replies(state).length)
 if(type==='range'){
  const [min,max,step=1]=opts;el.min=min;el.max=max;el.step=step
 }
 el.id='field'+fieldsNode.querySelectorAll('label').length
 row.htmlFor=el.id
 if(target===state.values&&(type==='text'||type==='area')){
  const button=document.createElement('button')
  button.className='styleOne';button.textContent='Aa';button.title='调整「'+label+'」样式'
  button.setAttribute('aria-label',button.title)
  button.onclick=e=>{e.preventDefault();fieldKey=key;showFields(true)}
  row.insertBefore(button,row.lastChild)
 }
 if(key==='正文'&&tag==='textarea'){
  const wrapper=document.createElement('div')
  wrapper.className='entryBox bodyEditor'
  wrapper.append(el);parent.append(row,wrapper)
 }else parent.append(row,el)
 el.value=v
 const count=()=>row.lastChild.textContent=type==='range'?el.value:type==='area'?el.value.length+' 字':''
 count();el.oninput=()=>{remember()
 if(target===state.values&&identities(state).some(row=>row[2].includes(key)))state.nameLinks={...state.nameLinks,[key]:''}
 target[key]=type==='range'?+el.value:el.value;count();typing()}
}
let fieldKey=''
function styleFields(){
 const photos=slots(current()[3])
 const names=new Set([...keys(),...(editions[state.id]?.[4]||[]),...(builtin(state)?['正文']:[])])
 return [...names].filter(k=>typeof state.values[k]!=='boolean'&&!photos.has(k)&&!(k==='精选评论'&&!commentsOn(state))&&(k!=='正文'||!isChat(state)||chatIds(state).includes(1)))
}
function fieldPanel(){
 const choices=styleFields()
 if(!choices.includes(fieldKey))fieldKey=''
 const pick=add('<label class="partChoice">调整对象<select aria-label="调整对象"><option value="">整体样式</option>'+choices.map(k=>'<option value="'+escape(k)+'">'+escape(k)+(Object.keys(fieldStyle(state,k)).length?' · 已单设':'')+'</option>').join('')+'</select></label>').querySelector('select')
 pick.value=fieldKey
 pick.onchange=()=>{fieldKey=pick.value;fields()}
 const key=fieldKey
 if(!key)return false
 const style=fieldStyle(state,key)
 const font=style.font?findFont(style.font).name:'跟随整体'
 add('<button id="pickFont"><span>字体</span><strong>'+escape(font)+'</strong>'+icon('chevron-right')+'</button>').onclick=()=>fontMenu(key)
 const weight=add(weightPicker()).querySelector('select')
 weight.prepend(new Option('跟随整体',''))
 weight.value=style.weight||''
 weight.onchange=()=>{remember();changeStyle(state,key,{weight:+weight.value||undefined});preview()}
 function slider(label,prop,min,max,defaultValue,step=1){
  const row=add('<label class="partSlider">'+label+'<small></small></label>')
  const input=add('<input type="range" aria-label="'+label+'" min="'+min+'" max="'+max+'" step="'+step+'">')
  input.value=style[prop]??defaultValue
  row.lastChild.textContent=input.value
  input.oninput=()=>{
   remember();changeStyle(state,key,{[prop]:+input.value});row.lastChild.textContent=input.value;typing()
  }
 }
 const italic=add('<label class="check"><input type="checkbox">斜体</label>').firstChild
 italic.checked=!!style.italic
 italic.onchange=()=>{remember();changeStyle(state,key,{italic:italic.checked});preview()}
 slider('字号比例 (%)','size',25,300,100)
 slider('字距','spacing',-5,40,state.spacing??0)
 slider('行距','leading',.9,3.5,1.5,.05)
 const color=add('<label class="partChoice">文字颜色<input type="color"></label>').querySelector('input')
 color.value=style.color||state.color||current()[2]
 color.oninput=()=>{remember();changeStyle(state,key,{color:color.value});typing()}
 add('<button class="assetJump">'+icon('rotate-ccw')+' 恢复此项的整体样式</button>').onclick=()=>{remember();changeStyle(state,key,null);refresh()}
 icons()
 return true
}
function fields(){
 fieldsNode.replaceChildren()
 all('#tabs button').forEach((b,i)=>b.classList.toggle('selected',i===tab))
 const heading=(title,sub)=>add('<div class="subhead">'+title+'<small>'+sub+'</small></div>')
 $('#replyTab').hidden=!canComment(state)
 if(tab===2){
  commentFields()
 }else if(tab===0){
  if(extra(state)){editionFields()}else if(post(state)){
   postFields()
  }else if(state.id===0){
   const pair=(a,b)=>{
    const row=add('<div class="pair"><div></div><div></div></div>')
    ;[a,b].forEach(([label,k],i)=>control(label,k,state.values,'text','',row.children[i]))
   }
   heading('推文内容','POST')
   control('正文','正文',state.values,'area')
   control('发布时间','时间',state.values)
   add('<hr>');heading('个人资料','PROFILE')
   pair(['昵称','署名'],['用户名','用户名'])
   control('个人简介','简介',state.values)
   control('加入时间','加入时间',state.values)
   pair(['正在关注','关注数'],['关注者','粉丝数'])
  }else{
   heading('文字内容','CONTENT')
   keys().filter(k=>!picture(k)).forEach(k=>control(k,k,state.values,/正文|内容|段落/.test(k)?'area':'text'))
  }
 }else{
  if(builtin(state))modePicker(add('<div></div>'))
  heading('文字样式','TYPE')
  if(fieldPanel())return
  if(cloud[state.id])tonePicker()
  if(stockDefaults[state.id]){
   heading('纸张质感','PAPER')
   state.fiber??=stockDefaults[state.id][0];state.bleed??=stockDefaults[state.id][1]
   control('纸张纤维','fiber',state,'range',[0,100])
   control('背页透印','bleed',state,'range',[0,100])
  }
  if(layered(state)){
   heading('毛玻璃','GLASS')
   state.frost??=17;state.blur??=20;state.shade??=42
   control('面板不透明度 (%)','frost',state,'range',[0,85])
   control('毛玻璃模糊','blur',state,'range',[0,65])
   control('背景蒙层 (%)','shade',state,'range',[0,88])
  }
  const choice=findFont(state.font)
  add('<button id="pickFont"><span>字体</span><strong>'+escape(choice.name)+'</strong>'+icon('chevron-right')+'</button>').onclick=fontMenu
  if(builtin(state)){
   const scope=add('<div class="scope"><button>仅正文</button><button>全部文字</button></div>')
   ;[...scope.children].forEach((b,i)=>{
    b.setAttribute('aria-pressed',(state.bodyOnly??false)===(i===0))
    b.onclick=()=>{remember();state.bodyOnly=i===0;preview();fields()}
   })
  }
  if(choice.token)add('<p class="fontHint">'+(choice.id==='shipporimincho'?'这款明朝体以日文为主，部分简体字将使用系统字体。':'字库未收录的字会使用系统字体。')+'</p>')
  const weights=add(weightPicker()).querySelector('select')
  weights.value=state.weight||400
  weights.onchange=()=>{remember();state.weight=+weights.value;preview()}
  add('<small class="weightNote">单字重字体的粗细范围由字体文件决定。</small>')
  control('字号比例 (%)','size',state,'range',[40,180])
  control('字距','spacing',state,'range',[-3,20])
  if(extra(state)&&!isChat(state)){
   state.leading??=state.id==='verse'?1.53:state.id==='novel'?2.05:1.82
   control('正文行距','leading',state,'range',[1.1,3,.05])
   const align=add('<div class="scope"><button>左对齐</button><button>居中</button><button>右对齐</button></div>')
   ;[...align.children].forEach((b,i)=>{
    const side=['left','center','right'][i]
    b.setAttribute('aria-pressed',(state.align||'left')===side)
    b.onclick=()=>{remember();state.align=side;refresh()}
   })
  }
  add('<button class="assetJump">'+icon('pipette')+'从图片取色'+(state.tint?'<i class="inkDot" style="background:'+state.tint+'"></i>':'')+'</button>').onclick=palettePicker
  state.color||=current()[2];state.bg||=current()[1]
  control('文字颜色','color',state,'color');control('背景颜色','bg',state,'color')
 }
 icons()
}
const avatarTarget=Symbol('avatar'),artTarget=Symbol('art')
const photoInput=$('#photoPicker')
let photoTarget,request=0
function choosePhoto(k){
 photoTarget=k
 // Some mobile browsers ignore a file input outside the active modal.
 if(dialog.open)dialog.append(photoInput)
 else document.body.append(photoInput)
 photoInput.value=''
 photoInput.click()
}
function photoError(k){
 modal('照片读取失败','<p>请检查图片是否完整，或换一张 JPG、PNG、WebP 或 HEIC 照片。已使用的图片会保留。</p><button class="primary">重新选择</button>')
 dialog.querySelector('.primary').onclick=()=>choosePhoto(k)
}
photoInput.onchange=()=>{
 const f=photoInput.files[0]
 if(f)openPhoto(photoTarget,f)
}
async function openPhoto(k,file,cropOriginal=false){
 const personal=k===avatarTarget||k===artTarget
 const existing=personal?null:photo(state,k),id=state.id
 const label=personal?(k===avatarTarget?'账号头像':'工作室插图'):k
 if(!file&&(!src(state,k)||!existing&&(originalPhoto(id,k)&&!cropOriginal||id==='ig'&&isArt(k))))return choosePhoto(k)
 const token=++request
 modal('正在读取照片','<div class="loading"></div>')
 let timeout
 const active=()=>token===request&&dialog.open&&state.id===id
 try{
  const task=file?readPhoto(file):(async()=>{
   const original=existing?.original||existing?.url||src(state,k)
   return {original,alpha:existing?.alpha??original.startsWith('data:image/png'),name:existing?.name||k,img:await load(original)}
  })()
  const data=await Promise.race([task,new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('Timeout')),35000)})])
  if(!active())return
  modal('裁剪'+escape(label),`<div id="cropView" role="group" aria-label="拖动或使用方向键调整裁剪位置" tabindex="0"></div>
  <p>拖动照片调整位置，双指或滑杆缩放</p>
  <div class="row">${icon('zoom-in')}<input type="range" aria-label="缩放" min="1" max="6" step=".01"><output></output><button id="reset" title="重置">${icon('rotate-ccw')}</button></div>
  <div class="pair"><button class="border" id="change">更换照片</button><button class="primary" id="apply">确认裁剪</button></div>`)
  dialog.className='crop'
  const bounds=layout.images.find(r=>r.key===k)
  const circle=personal||k==='黑胶唱片'||isHead(k)&&state.id!=='wx'&&!(state.id==='moments'&&k==='头像')
  const insert=paper(state)&&inserted(k)
  const natural=data.img.naturalWidth/data.img.naturalHeight
  const opts=insert?config(state,k):null
  const locked=insert&&['circle','heart','star','arch'].includes(opts.shape)
  const frameRatio=bounds?.height>0&&bounds?.width>0?bounds.width/bounds.height:editions[id]?.[5][k]
  let aspect=frameRatio||(isChat(state)?4/3:natural)
  if(circle)aspect=1
  else if(insert)aspect=locked?(opts.shape==='arch'?.76:1):opts.ratio||natural
  else if((post(state)||discussion(state))&&isArt(k))aspect=proportion(state,k)
  else if(!personal)aspect=editionRatio(state,k)||aspect
  const art=insert||(post(state)||discussion(state))&&isArt(k)
  const free=!personal&&extra(state)&&!art&&flexible(id,k)
  let selection
  const changeAspect=cropEditor({
   dialog,img:data.img,alpha:data.alpha,aspect,circle,position:file?null:existing?.position,
   replace:()=>choosePhoto(k),fail:()=>photoError(k),
   apply:(url,position)=>{
    if(personal){updateIdentity(k===avatarTarget?'avatar':'art',url);return}
    remember()
    if(originalPhoto(id,k))state.hiddenArt={...state.hiddenArt,[slotKey(state,k)]:false}
    if(insert){
     const ratio=locked?opts.ratio||natural:selection().ratio
     place(state,k,{ratio})
    }else if(art)state.values[k+'比例']=selection().label
    state.pics[slotKey(state,k)]=art?{name:data.name,url:data.original,position,alpha:data.alpha,iw:data.img.naturalWidth,ih:data.img.naturalHeight}:{name:data.name,url,original:data.original,position,alpha:data.alpha,...(free?selection():{})}
    dialog.close();refresh();setPane(1)
    notice(insert?'裁剪完成，可在「素材」设置形状、位置和大小':'已应用裁剪')
   }
  })
  if(insert)$('#cropView').style.clipPath=clip(mask(opts.shape))
  if((art||free)&&!locked)selection=cropChoices(dialog,aspect,natural,changeAspect,free?existing?.label:insert?null:setting(state,k))
 }catch{if(active())photoError(k)}
 finally{clearTimeout(timeout)}
}
function paperMedia(area){
 area.innerHTML='<h2>自由插图<small>ILLUSTRATIONS</small></h2><button class="assetJump" id="insertArt">'+icon('image-plus')+' 添加插图</button>'
 $('#insertArt').onclick=()=>choosePhoto(nextArt(state))
 const select=(label,opts,val)=>'<label>'+label+'<select aria-label="'+label+'">'+Object.entries(opts).map(([key,name])=>'<option value="'+key+'" '+(key===val?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'
 for(const k of artKeys(state)){
  const opts=config(state,k)
  const card=document.createElement('div')
  card.className='artCard'
  card.innerHTML='<div class="messageMedia"><button class="thumb"><img alt="'+k+'"></button><button class="replace">替换</button><button class="cropArt">裁剪</button><button class="remove">移除</button></div>'+select('位置',positions,opts.where)+select('形状',shapes,opts.shape)
  card.querySelector('img').src=photo(state,k).url
  card.querySelector('.thumb').onclick=card.querySelector('.cropArt').onclick=()=>openPhoto(k)
  card.querySelector('.replace').onclick=()=>choosePhoto(k)
  card.querySelector('.remove').onclick=()=>{
   remember();delete state.pics[slotKey(state,k)]
   state.placement={...state.placement};delete state.placement[slotKey(state,k)]
   refresh()
  }
  Array.from(card.querySelectorAll('select')).forEach((el,i)=>el.onchange=()=>{
   remember();place(state,k,{[i?'shape':'where']:el.value});refresh()
  })
  function slider(key,label,min,max,unit){
   const row=document.createElement('label')
   row.innerHTML=label+'<input aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'"><span></span>'
   const input=row.querySelector('input')
   input.value=opts[key]
   const show=()=>row.lastChild.textContent=input.value+unit
   show()
   input.oninput=()=>{remember();place(state,k,{[key]:+input.value});show();preview()}
   card.append(row)
  }
  if(opts.where==='inline')slider('para','段落',1,Math.max(1,(state.values.正文||'').split('\n').length),'')
  slider('width','宽度',10,100,'%')
  slider('x','左右',0,100,'%')
  slider('gap','间距',0,180,'px')
  area.append(card)
 }
 icons()
}
function media(){
 const area=$('#media')
 area.replaceChildren()
 if(paper(state))return paperMedia(area)
 if(post(state)){postMedia(area);icons();return}
 const images=extra(state)?Object.keys(editions[state.id][5]):keys().filter(picture)
 if(!images.length)return
 area.innerHTML='<h2>图片素材<small>IMAGES</small></h2>'
 for(const k of images){
  if(k==='留言头像'&&!commentsOn(state))continue
  if(state.id==='overview'&&k==='头像'&&!state.values.笔记外框)continue
  const url=src(state,k),item=photo(state,k)
  const preset=originalPhoto(state.id,k)
  const slot=slotKey(state,k),hidden=state.hiddenArt?.[slot]
  const circle=isHead(k)||k==='黑胶唱片'
  const el=document.createElement('div')
  el.className='asset-block'+(circle?' avatar-asset':'')
  el.innerHTML=`<div class="asset-head">${escape(k)}<small>${circle?'1 : 1':state.id===0&&k==='封面图'?'1080 × 365':''}</small></div>
   <div class="asset-body"><button class="asset" aria-label="编辑${escape(k)}">${url?'<img alt="" src="'+escape(url)+'">':icon('image-plus')}</button>
   <div class="actions"><button class="replace">${icon('image-up')}${url?'替换':'上传'}</button>
   ${url?'<button class="edit">'+icon('crop')+'裁剪</button>':''}</div></div>`
  if(extra(state)&&!circle){
   const ratio=editionRatio(state,k)||editions[state.id][5][k]
   el.querySelector('.asset').style.aspectRatio=Math.max(1,ratio)
   if(flexible(state.id,k)){
    const shortcut=document.createElement('button')
    shortcut.className='recrop'
    shortcut.textContent=(item?.label||ratioLabel(ratio))+' · 调整比例'
    shortcut.onclick=()=>openPhoto(k,null,true)
    el.querySelector('small').replaceChildren(shortcut)
   }
  }
  el.querySelector('.asset').onclick=()=>openPhoto(k)
  el.querySelector('.replace').onclick=()=>choosePhoto(k)
  const tools=document.createElement('div')
  tools.style.cssText='display:flex;justify-content:flex-end;gap:18px'
  if(preset){
   const hide=document.createElement('button')
   hide.className='restore';hide.textContent=hidden?'显示图片':'隐藏图片'
   hide.onclick=()=>{remember();state.hiddenArt={...state.hiddenArt,[slot]:!hidden};refresh()}
   hide.style.marginLeft='0';tools.append(hide)
  }
  if(url)el.querySelector('.edit').onclick=()=>openPhoto(k,null,true)
  if(item){
   const reset=document.createElement('button')
   reset.textContent=state.id&&!preset?'移除图片':'恢复默认';reset.className='restore'
   reset.onclick=()=>{remember();delete state.pics[slot];state.hiddenArt={...state.hiddenArt,[slot]:false};refresh()}
   reset.style.marginLeft='0';tools.append(reset)
  }
  if(tools.childElementCount)el.append(tools)
  area.append(el)
 }
 icons()
}
const dialog=$('dialog')
function modal(title,body){
 dialog.className=''
 dialog.innerHTML='<h2>'+title+'<button>'+icon('x')+'</button></h2>'+body
 dialog.querySelector('button').onclick=()=>{request++;dialog.close()};icons();if(!dialog.open)dialog.showModal()
}
function options(title,items,fn){
 modal(title,items.map(x=>'<button class="option">'+x+'</button>').join(''))
 bind('.option',(i)=>{dialog.close();fn(i)})
}
const ratios={810:'4 : 3',1080:'1 : 1',1350:'4 : 5',1440:'3 : 4',1920:'9 : 16'}
function chooseHeight(h){
 remember()
 state.auto=h===0
 if(h)state.height=h
 zoom=0;showWhole=false
 preview()
 $('#stage').scrollTop=0
}
$('#overflow').onclick=()=>chooseHeight(0)
$('#ratio').onclick=()=>{
 const heights=[0,1080,810,1350,1440,1920]
 const items=heights.map(h=>{
  const active=state.auto?h===0:h===state.height
  return `<span>${h?ratios[h]:'自适应长图'}</span><small>${h?'1080 × '+h:'随正文增减高度'}</small><b>${active?'✓':''}</b>`
 })
 options('画布比例',items,i=>chooseHeight(heights[i]))
}
const brand=id=>id==='red'?'red':id==='ig'?'ig':id==='threads'?'threads':''
const subname=id=>editions[id]?.[1]||networks[id]?.[1]||(id===0?'X · Profile':'Custom HTML')
function setNight(night){
 if(!builtin(state)||!!state.night===night)return
 remember()
 Object.assign(state,{night,bg:'',color:''})
 refresh()
}
function modePicker(parent){
 parent.innerHTML='<div class="scope daySwitch"><button data-day="light">'+icon('sun')+'日间</button><button data-day="dark">'+icon('moon')+'夜间</button></div>'
 ;[...parent.querySelectorAll('button')].forEach((b,i)=>{
  b.setAttribute('aria-pressed',!!state.night===!!i)
  b.onclick=()=>setNight(!!i)
 })
}
function syncAppearance(){
 const toggle=$('#modeToggle')
 $('#previewReplies').hidden=!canComment(state)
 $('#previewImages').hidden=paper(state)?false:extra(state)?!Object.keys(editions[state.id][5]).length:!post(state)&&state.id!==0
 $('#previewColor').hidden=false
 $('#previewColor').onclick=palettePicker
 toggle.hidden=$('#appearance').hidden=!builtin(state)
 if(!builtin(state))return
 const next=state.night?'日间':'夜间'
 if(toggle.dataset.next!==next){
  toggle.innerHTML=icon(state.night?'sun':'moon')+'切至'+next
  toggle.dataset.next=next
  toggle.title='切换到'+next+'成图'
  modePicker($('#appearance'))
  icons()
 }
}
$('#modeToggle').onclick=()=>setNight(!state.night)
$('#previewReplies').onclick=openComments
$('#previewImages').onclick=()=>{setPane(0);$('#media').scrollIntoView({block:'start'})}
function chooseTemplate(id){
 if(state.id!==id){
  remember()
  if(stockDefaults[state.id])state.stocks={...state.stocks,[state.id]:[state.fiber,state.bleed]}
  state.id=id;fieldKey=''
  if(stockDefaults[id])[state.fiber,state.bleed]=state.stocks?.[id]??stockDefaults[id]
  state.bg=state.color=state.tint=''
  state.align=state.leading=undefined
  if(extra(state)){
   for(const [k,v] of Object.entries({...defaults,...seeds}))state.values[k]??=v
   if(id==='novel'&&!state.values.章节)state.values.章节='第一章'
  }
  if(post(state)){
   for(const [key,val] of Object.entries(defaults))state.values[key]??=val
  }
  applyNames()
  tab=0;zoom=0;showWhole=null
  $('#left').scrollTop=$('#stage').scrollTop=$('#right').scrollTop=0
  refresh()
 }
 setPane(1)
}
function tonePicker(){
 sectionTitle('背景色系','COLOR')
 const bar=add('<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"></div>')
 for(const [name,color] of Object.entries(tones)){
  const b=document.createElement('button')
  b.className='border';b.dataset.tone=color
  b.innerHTML='<i style="display:inline-block;vertical-align:middle;border-radius:50%;width:13px;height:13px;background:'+color+'"></i> '+name
  const chosen=!state.tint&&(state.cloudTone||tones.琥珀)===color
  b.setAttribute('aria-pressed',chosen)
  if(chosen)b.style.borderColor='currentColor'
  b.onclick=()=>{
   remember()
   Object.assign(state,{cloudTone:color,tint:'',bg:'',color:''})
   refresh()
  }
  bar.append(b)
 }
}
function editionFields(){
 const def=editions[state.id],v=state.values
 sectionTitle(def[0],isChat(state)?'CHAT':'CONTENT')
 if(isChat(state)){
  def[4].forEach(k=>control(k,k,v))
  if(layered(state))add('<button class="assetJump">设置聊天背景</button>').onclick=()=>choosePhoto('背景图')
  avatarRow(fieldsNode,'头像','我的头像')
  avatarRow(fieldsNode,'对方头像','对方头像')
  const ids=chatIds(state)
  ids.forEach((n,i)=>{
   const key=lineKey(n),photoKey='消息图片'+n,has=photo(state,photoKey)
   const head=add('<div class="commentHead"><b>消息 '+(i+1)+'</b><div class="toolsMini"><button class="earlier">上移</button><button class="later">下移</button><button class="removeLine">删除</button></div></div>')
   function move(dir){
    remember()
    const copy=ids.slice()
    ;[copy[i],copy[i+dir]]=[copy[i+dir],copy[i]]
    state.messages=copy;refresh()
   }
   head.querySelector('.earlier').disabled=!i
   head.querySelector('.later').disabled=i===ids.length-1
   head.querySelector('.earlier').onclick=()=>move(-1)
   head.querySelector('.later').onclick=()=>move(1)
   head.querySelector('.removeLine').disabled=ids.length===1
   head.querySelector('.removeLine').onclick=()=>{
    remember()
    state.messages=ids.filter(id=>id!==n)
    if(n!==1)delete v[key]
    delete v['消息时间'+n];delete state.pics[slotKey(state,photoKey)]
    refresh()
   }
   const sides=add('<div class="scope"><button>对方</button><button>我</button></div>')
   ;[...sides.children].forEach((b,index)=>{
    const side=index?'right':'left'
    b.setAttribute('aria-pressed',v['方向'+n]===side)
    b.onclick=()=>{remember();v['方向'+n]=side;refresh()}
   })
   control('时间标记（可留空）','消息时间'+n,v)
   if(!has)control('消息内容',key,v,'area')
   const actions=add('<div class="messageMedia">'+(has?'<button class="thumb"><img alt="消息图片"></button><button class="plain">改为文字</button>':'')+'<button class="replace">'+icon('image')+(has?'换图':'设为图片消息')+'</button></div>')
   actions.querySelector('.replace').onclick=()=>choosePhoto(photoKey)
   if(has){
    actions.querySelector('img').src=has.url
    actions.querySelector('.thumb').onclick=()=>openPhoto(photoKey)
    actions.querySelector('.plain').onclick=()=>{remember();delete state.pics[slotKey(state,photoKey)];refresh()}
   }
  })
  add('<button class="primary full" id="addMessage">'+icon('plus')+'添加消息</button>').onclick=()=>{
   remember()
   const n=Math.max(3,...ids)+1
   state.messages=[...ids,n]
   v['方向'+n]=v['方向'+ids.at(-1)]==='left'?'right':'left'
   v[lineKey(n)]=''
   refresh()
   const input=fieldsNode.querySelector('[data-key="'+lineKey(n)+'"]')
   input.focus();input.scrollIntoView({block:'center'})
  }
  return
 }
 if(canComment(state))commentLink(fieldsNode)
 if(cloud[state.id])tonePicker()
 if(state.id==='cloudtalk')add('<p>正文是主评论。在「评论」里添加楼中楼，徽章留空即可隐藏。</p>')
 if(def[3]==='文稿')add('<p>在「素材」逐张替换、裁剪或隐藏默认插图。用文字旁的 Aa 调整单项字体和字重。</p>')
 if(state.id==='cloudlines')add('<p>正文每行一句，可中外文交替。未换行的长段落会按句末标点分行。高亮行与定位行从 1 开始，留空自动定位。时间按 00:39 填写。</p>')
 if(state.id==='reviews')add('<p>用 / 分隔筛选词。在「评论」里可以添加其他人的评价、星级和照片。</p>')
 if(state.id==='leaf')add('<p>在「样式」中单独调节纸张纤维和背页透印。题记、出处和章节号都可留空。</p>')
 if(state.id==='translate')add('<p>手动填写原文和译文。可更改语言对、两栏名称及读音。</p>')
 if(state.id==='xdual')add('<p>在「素材」添加首图和次图。只添加一张时铺满整行。</p>')
 if(['contents','tilt'].includes(state.id))add('<p>斜拍角度随文字长度自动调整。在「样式」可调节纸张纤维和背页透印。</p>')
 if(state.id==='wiki')add('<p class="muted">正文或摘要中用 [[双括号]] 标出蓝色词条。</p>')
 for(const k of def[4]){
  if(k==='精选评论')continue
  if(['笔记外框','手机状态栏','头像光环','语音角标','认证','翻译提示'].includes(k)){
   const toggle=add('<label class="check"><input type="checkbox">显示'+k+'</label>').querySelector('input')
   toggle.checked=!!v[k]
   toggle.onchange=()=>{remember();v[k]=toggle.checked;refresh()}
   continue
  }
  if(k==='屏幕时间'&&!v.手机状态栏)continue
  if(state.id==='overview'&&!v.笔记外框&&['署名','外层标题','笔记说明','笔记话题','点赞数','收藏数','笔记评论'].includes(k))continue
  if(state.id==='icity'&&k==='第二条昵称')sectionTitle('第二条日记（选填）','02')
  const label={日程日期:'日程日期（YYYY-MM-DD）',时段起点:'时段起点（HH:mm）',正文:state.id==='contents'?'上篇摘要（正文）':'正文',第二条正文:'第二条正文（填写后显示双楼层）',日记名:'日记名（留空用署名）',関連記事:'相关新闻',曲目:'曲目（每行一首）',标题:'标题（可留空）',章节:'章节名（可留空）'}[k]||k
  control(label,k,v,/正文|标题|曲目|译文|补记|摘要|来源|听众留言|题记|笔记说明|想法|批注|回信|侧记|图注|题签/.test(k)?'area':'text')
 }
 if(paper(state)||Object.keys(def[5]).length)add('<button class="assetJump">'+icon('images')+' 编辑图片</button>').onclick=()=>$('#previewImages').click()
}
function palettePicker(){
 const sources=[...new Map(layout.images.filter(item=>item.url&&item.url!==logo).map(item=>[item.key,item])).values()]
 if(layout.glass?.url)sources.unshift({url:layout.glass.url,key:'背景图'})
 modal('从图片取色','<p>选择一张配图或参考照片，点选色块应用到背景、正文和装饰色。参考照片不会加入成图。</p><div id="sources"></div><div id="tones"></div><button class="border full" id="pickReference">选择参考照片</button><button id="clearTone">恢复模板配色</button>')
 const chips=$('#tones')
 let seq=0
 async function show(source,button){
  const now=++seq
  chips.textContent='正在取色…'
  all('#sources button').forEach(b=>b.setAttribute('aria-pressed',b===button))
  try{
   const img=source.img||await load(source.url)
   if(now!==seq||!chips.isConnected)return
   const list=swatches(img,source.crop)
   chips.replaceChildren()
   if(!list.length)chips.textContent='请换一张有颜色的照片'
   list.forEach(tone=>{
    const b=document.createElement('button')
    b.style.setProperty('--tone',tone);b.title=tone;b.setAttribute('aria-label','使用 '+tone)
    b.onclick=()=>apply(tone)
    chips.append(b)
   })
  }catch{chips.textContent='无法取色，请重新选择图片'}
 }
 function apply(tint){
  remember()
  Object.assign(state,{tint,bg:'',color:''})
  if(!tint&&cloud[state.id])delete state.cloudTone
  if(tint&&!builtin(state)){
   const c=palette(state)
   state.bg=c.bg;state.color=c.fg
  }
  dialog.close();refresh();setPane(1)
 }
 $('#clearTone').onclick=()=>apply('')
 function tile(source){
  const b=document.createElement('button')
  b.innerHTML='<img alt=""><span>'+escape(source.key)+'</span>'
  b.querySelector('img').src=source.url
  b.onclick=()=>show(source,b)
  $('#sources').append(b)
  return b
 }
 const first=sources.map(tile)[0]
 if(first)first.click()
 $('#pickReference').onclick=()=>pick('image/*,.heic,.heif',async file=>{
  try{
   const data=await readPhoto(file,360)
   if(chips.isConnected)tile({...data,url:data.original,key:'参考图'}).click()
  }catch{chips.textContent='图片读取失败，请换一张照片'}
 })
}
function templateMenu(){
 const choices=[[0,profile[0]],...Object.entries({...networks,...editions}).map(([id,[name]])=>[id,name]),...custom.map(([n],i)=>[i+1,n])]
 const filters=['全部','收藏','文稿','界面','文字','杂志','INS','艺术','图文','社交','聊天','主页','导入']
 const tag=id=>editions[id]?.[3]||(id===0?'主页':post({id})?'社交':'导入')
 const favoriteKey=(id,name)=>typeof id==='number'&&id>0?'custom-'+name:String(id)
 modal('模板库','<input id="designSearch" type="search" placeholder="搜索模板名称，如杂志内页" aria-label="搜索模板"><div id="filters">'+filters.map(f=>'<button>'+f+'</button>').join('')+'</div><div id="designs"></div><button class="importMore">'+icon('plus')+' 导入 HTML 模板</button>')
 dialog.className='libraryModal'
 const search=$('#designSearch')
 search.oninput=()=>show('全部')
 function show(filter){
  const query=search.value.trim().toLowerCase()
  all('#filters button').forEach(el=>el.setAttribute('aria-pressed',el.textContent===filter))
  const list=$('#designs')
  list.replaceChildren()
  for(const [id,name] of choices){
   if(query&&!(name+' '+subname(id)+' '+tag(id)).toLowerCase().includes(query))continue
   const key=favoriteKey(id,name),starred=favorites.has(key)
   const categories=['全部',tag(id)]
   if(['icity','leaf','weverse','naver','pinboard','xchain','xdual'].includes(id))categories.push('界面')
   if(['magazine','cloudlines'].includes(id))categories.push('图文')
   if(id==='cloudtalk')categories.push('社交')
   if(tag(id)==='文稿')categories.push('艺术','图文')
   if(starred)categories.push('收藏')
   if(!categories.includes(filter))continue
   const line=document.createElement('div')
   line.className='templateRow'
   line.innerHTML='<button class="design"><span class="appBadge '+brand(id)+'">'+badge(id)+'</span><span class="designName">'+escape(name)+'<small>'+subname(id)+'</small></span>'+(id===state.id?icon('check'):'')+'</button><button class="fav">'+icon('star')+'</button>'
   const [b,star]=line.children
   b.dataset.design=id;b.setAttribute('aria-pressed',id===state.id)
   b.onclick=()=>{dialog.close();chooseTemplate(id)}
   star.setAttribute('aria-label',(starred?'取消收藏':'收藏')+name)
   star.setAttribute('aria-pressed',starred)
   star.onclick=()=>{
    if(starred)favorites.delete(key);else favorites.add(key)
    storePrefs()
    const y=list.scrollTop;show(filter);list.scrollTop=y
   }
   list.append(line)
  }
  if(!list.childElementCount)list.innerHTML='<p>'+(query?'没有找到匹配的模板':filter==='收藏'?'点模板旁的星号，就能在这里找到它。':'还没有导入 HTML 模板。')+'</p>'
  icons()
 }
 bind('#filters button',(_,b)=>{search.value='';show(b.textContent)})
 $('.importMore').onclick=()=>$('#upload').click()
 show('全部')
}
$('#templates').onclick=templateMenu

function sectionTitle(title,note){
 return add('<div class="subhead">'+title+'<small>'+note+'</small></div>')
}
function pairFields(a,b){
 const el=add('<div class="pair"><div></div><div></div></div>')
 ;[a,b].forEach(([label,k],i)=>control(label,k,state.values,'text','',el.children[i]))
}
function openComments(){
 tab=2;fields();setPane(2);$('#right').scrollTop=0
}
function commentLink(el){
 const b=document.createElement('button')
 b.className='jumpComments'
 b.innerHTML=icon('message-circle')+' 编辑评论 <small>'+(commentsOn(state)?(state.id==='youtube'?1:replies(state).length)+' 条':'已隐藏')+'</small>'+icon('chevron-right')
 el.append(b);b.onclick=openComments
}
function postFields(){
 const v=state.values
 sectionTitle(state.id==='red'?'笔记内容':'帖子内容','POST')
 if(state.id==='red')control('标题','笔记标题',v)
 control('正文','正文',v,'area')
 if(['red','weibo'].includes(state.id))control('话题','话题',v)
 if(state.id==='weibo')control('来源设备','设备',v)
 if(state.id==='moments'){control('点赞人','赞过',v);control('地点','地点',v)}
 if(['red','ig'].includes(state.id))control('地点','地点',v)
 control('发布时间','时间',v)
 add('<button class="assetJump">'+icon('images')+' 设置配图和裁剪 '+icon('chevron-right')+'</button>').onclick=()=>$('#previewImages').click()
 commentLink(fieldsNode)
 sectionTitle('发帖人','AUTHOR')
 avatarRow(fieldsNode,'头像','作者头像')
 if(state.id==='x'||state.id==='ig')pairFields(['昵称','署名'],['用户名','用户名'])
 else control('昵称','署名',v)
 if(state.id==='moments'){
  sectionTitle('互动数据','STATS')
  control('评论数','评论数',v)
  return
 }
 const verify=add('<label class="check"><input id="verified" type="checkbox">显示认证标记</label>').firstChild
 verify.checked=!!v.认证
 verify.onchange=()=>{remember();v.认证=verify.checked;preview()}
 sectionTitle('互动数据','STATS')
 if(state.id==='x'||state.id==='threads'){
  pairFields(['点赞','点赞数'],['转发','转发数'])
  control('浏览量','浏览量',v)
 }else if(state.id==='weibo')pairFields(['点赞','点赞数'],['转发','转发数'])
 else if(state.id==='red')pairFields(['点赞','点赞数'],['收藏','收藏数'])
 else control('点赞','点赞数',v)
 control('评论数','评论数',v)
}
function avatarRow(parent,k,label){
 const row=document.createElement('div')
 row.className='avatarRow'
 row.innerHTML='<button class="avatarEdit"><img alt=""><span>'+label+'</span></button><button class="replace">更换</button>'
 const item=photo(state,k)
 row.querySelector('img').src=src(state,k)
 row.querySelector('.avatarEdit').onclick=()=>item?openPhoto(k):choosePhoto(k)
 row.querySelector('.replace').textContent='酒馆身份'
 row.querySelector('.replace').onclick=()=>castMenu(k)
 if(item){
  const restore=document.createElement('button')
  restore.textContent='恢复'
  restore.onclick=()=>{remember();delete state.pics[slotKey(state,k)];refresh()}
  row.append(restore)
 }
 parent.append(row)
}
function ratioOptions(k){
 const current=setting(state,k),list=Object.keys(ratiosForPhotos)
 if(parseRatio(current)&&!list.includes(current))list.push(current)
 return list.map(key=>'<option '+(key===setting(state,k)?'selected':'')+'>'+key+'</option>').join('')
}
function pictureControls(parent,p=''){
 const v=state.values
 const group=document.createElement('div')
 group.className='gallerySettings'
 const count=amount(state,p)
 const many=!p&&['weibo','moments'].includes(state.id)
 group.innerHTML=many?'<label>配图数量<select class="many">'+Array.from({length:10},(_,i)=>'<option value="'+i+'">'+i+' 张</option>').join('')+'</select></label>':'<div class="scope amount"><button>无图</button><button>一张</button><button>两张</button></div>'
 if(many){
  const select=group.querySelector('select')
  select.value=count;select.onchange=()=>{remember();v['配图数量']=+select.value;refresh()}
 }
 parent.append(group)
 ;[...group.querySelectorAll('button')].forEach((b,n)=>{
  b.setAttribute('aria-pressed',n===count)
  b.onclick=()=>{
   if(n===count)return
   remember();v[!p&&state.id==='ig'?'IG配图数量':p+'配图数量']=n;refresh()
  }
 })
 for(let i=1;i<=count;i++){
  const k=p+'配图'+i
  const item=photo(state,k)
  const card=document.createElement('div')
  card.className='pictureCard'
  card.dataset.slot=k
  const ratioSelect=ratioOptions(k)
  card.innerHTML='<div class="pictureHead"><button class="thumbnail" title="编辑'+k+'">'+(item?'<img alt="">':icon('image-plus'))+'</button><div class="grow"><div class="row"><b>配图 '+i+'</b><select aria-label="'+k+'裁剪比例">'+ratioSelect+'</select></div><div class="pictureActions"><button class="replace">'+(item?'替换':'上传图片')+'</button>'+(item?'<button class="edit">裁剪</button><button class="remove">移除</button>':'')+'</div></div></div>'
  group.append(card)
  const thumb=card.querySelector('.thumbnail')
  const ratio=proportion(state,k)
  thumb.style.aspectRatio=ratio
  thumb.style.width=Math.min(104,ratio*98)+'px'
  thumb.onclick=()=>openPhoto(k)
  card.querySelector('.replace').onclick=()=>choosePhoto(k)
  if(item){
   const img=thumb.querySelector('img')
   img.src=item.url
   const r=cropRect(item,ratio)
   if(r)Object.assign(img.style,{width:r.iw/r.w*100+'%',height:r.ih/r.h*100+'%',left:-r.left/r.w*100+'%',top:-r.top/r.h*100+'%'})
   card.querySelector('.edit').onclick=()=>openPhoto(k)
   card.querySelector('.remove').onclick=()=>{remember();delete state.pics[slotKey(state,k)];refresh()}
  }
  const selector=card.querySelector('select')
  selector.onchange=()=>{remember();v[k+'比例']=selector.value;refresh()}
  const range=document.createElement('label')
  range.className='photoSize'
  range.innerHTML='大小<input type="range" aria-label="'+k+'大小" min="30" max="100" step="1"><small></small>'
  card.append(range)
  const slider=range.querySelector('input'),label=range.querySelector('small')
  slider.value=v[k+'大小']??100
  label.textContent=slider.value+'%'
  slider.oninput=()=>{remember();v[k+'大小']=+slider.value;label.textContent=slider.value+'%';preview()}
 }
}
function postMedia(area){
 area.innerHTML='<h2>帖子配图<small>PHOTOS</small></h2>'
 pictureControls(area)
 if(state.id==='ig'&&amount(state)===2){
  const label=document.createElement('label')
  label.innerHTML='双图显示<select aria-label="双图显示"><option>并排</option><option>第一张</option><option>第二张</option></select>'
  const el=label.lastChild
  el.value=state.values.双图显示||'并排'
  el.onchange=()=>{remember();state.values.双图显示=el.value;preview()}
  area.append(label)
 }
 const hint=document.createElement('p')
 hint.textContent=state.id==='ig'?'未上传时使用 Paperly 封面，点它即可上传。选择「无图」可隐藏封面。':'选择比例后可以拖动裁剪。未上传的图片不会占位。'
 area.append(hint)
 avatarRow(area,'头像','作者头像')
 commentLink(area)
}
function commentFields(){
 const toggle=add('<label class="check replyControl"><input type="checkbox">显示评论区</label>').querySelector('input')
 toggle.checked=commentsOn(state)
 toggle.onchange=()=>{remember();toggleReplies(state,!toggle.checked);refresh()}
 control('评论数','评论数',state.values)
 add('<p>留空时按已有评论条数显示。关闭评论区只隐藏列表，图标和数字会保留。</p>')
 if(!toggle.checked)return
 if(state.id==='youtube'){
  sectionTitle('精选评论','COMMENT')
  avatarRow(fieldsNode,'留言头像','留言头像')
  control('发言','精选评论',state.values,'area')
  return
 }
 const ids=replies(state),v=state.values
 sectionTitle('评论区 · '+ids.length+' 条','REPLIES')
 if(!ids.length)add('<p>当前不显示评论。添加后可为每条评论设置头像、发言和配图。</p>')
 ids.forEach((n,i)=>{
  const p=prefix(n,state)
  const bar=add('<div class="commentHead"><b>评论 '+(i+1)+'</b><button class="deleteReply">'+icon('trash-2')+'删除</button></div>')
  bar.querySelector('button').onclick=()=>{
   remember()
   setReplies(state,ids.filter(id=>id!==n))
   for(const key of Object.keys(state.pics))if(key.startsWith(slotKey(state,p+'配图'))||key===slotKey(state,p+'头像'))delete state.pics[key]
   for(const k of Object.keys(v))if(k.startsWith(p)&&!/^\d/.test(k.slice(p.length)))delete v[k]
   refresh();notice('已删除评论，可撤销')
  }
  avatarRow(fieldsNode,p+'头像','评论头像')
  if(['x','ig','xchain'].includes(state.id))pairFields(['昵称',p+'昵称'],['用户名',p+'用户名'])
  else control('昵称',p+'昵称',v)
  control('发言',p+'发言',v,'area')
  pairFields(['时间',p+'时间'],['点赞',p+'点赞'])
  if(state.id==='cloudtalk')pairFields(['昵称徽章',p+'徽章'],['回复对象（不含 @）',p+'回复对象'])
  if(state.id==='reviews')control('星级（0–5）',p+'星级',v)
  if(state.id==='xchain')pairFields(['回复数',p+'回复数'],['转发数',p+'转发数'])
  if(state.id==='weverse')pairFields(['翻译',p+'翻译'],['回复数',p+'回复数'])
  add('<label>评论配图</label>')
  pictureControls(fieldsNode,p)
 })
 const plus=add('<button id="addReply">'+icon('plus')+' 添加评论</button>')
 plus.onclick=()=>{
  remember()
  const n=Math.max(0,...ids)+1,p=prefix(n,state)
  setReplies(state,[...ids,n])
  Object.assign(v,{[p+'昵称']:'访客 '+n,[p+'用户名']:'user'+n,[p+'时间']:'刚刚',[p+'点赞']:'0',[p+'发言']:''})
  if(state.id==='cloudtalk')v[p+'徽章']='SVIP · 柒'
  applyNames();refresh()
  const input=fieldsNode.querySelector('[data-key="'+p+'发言"]')
  input.focus({preventScroll:true});input.scrollIntoView({block:'center'})
 }
}

$('#rename').onclick=()=>{
 modal('作品名称','<input maxlength="20"><br><button class="primary">确定</button>')
 const el=dialog.querySelector('input');el.value=state.name;el.select()
 dialog.querySelector('.primary').onclick=()=>{remember();state.name=el.value.trim()||'未命名作品';dialog.close();preview()}
}
$('#undo').onclick=()=>{queueDraft();$('#status').textContent='本机编辑';forward.push(state);state=back.pop();refresh()}
$('#redo').onclick=()=>{queueDraft();$('#status').textContent='本机编辑';back.push(state);state=forward.pop();refresh()}
function displayAccount(){
 const user=owner()
 $('#account span').textContent=user.name==='Guest'?'本机资料':user.name
 $('#account img').src=user.avatar||logo
 $('#art img').src=user.art||user.avatar||logo
 $('#art').classList.toggle('custom',!!(user.art||user.avatar))
 $('#greeting').textContent=user.name
 $('#save').title='隐私打码'
}
function openSnapshot(snapshot,clear=false){
 privacy={};seen={char:new Set(),user:new Set()};fieldKey=''
 release();request++;pendingFont++;clearTimeout(fontTimer)
 back=[];forward=[];tab=0;zoom=0;showWhole=null
 state=restore(snapshot.state);custom=snapshot.custom||[]
 if(clear){hasLayout=false;checkpoint(true)}else queueDraft()
 $('#status').textContent=''
 receiveRoles(roles,true)
 $('#left').scrollTop=$('#right').scrollTop=$('#stage').scrollTop=0
 dialog.close()
 $('#writePage').click()
 closeRoomPanel();refresh()
}
function emptyProject(){
 const next=newProject(owner())
 next.state.values.正文=''
 next.custom=custom
 return next
}
function identities(s){
 const other=s.speaker==='user'?'char':'user'
 const list=isChat(s)?
  [['自己','头像',[],'user'],['对方','对方头像',['对方昵称'],'char']]:
  [['作者','头像',['署名','用户名'],s.speaker||'char']]
 if(s.id==='onair')list.push(['听众','对方头像',['听众昵称'],other])
 if(s.id==='icity')list.push(['第二条日记','对方头像',['第二条昵称','第二条账号'],other])
 if(s.id==='youtube')list.push(['精选评论','留言头像',[],other])
 if(post(s)||discussion(s))replies(s).forEach((id,i)=>{
  const p=prefix(id,s)
  list.push(['评论 '+(i+1),p+'头像',[p+'昵称',p+'用户名'],other])
 })
 return list
}
function roleAvatar(s,key){
 if(!isHead(key))return ''
 const target=identities(s).find(([,k])=>k===key)
 const role=s.avatarLinks?.[slotKey(s,key)]||target?.[3]
 return roles[role]?.avatar
}
function applyNames(){
 for(const [,,fields,def] of identities(state)){
  for(const k of fields){
   const link=state.nameLinks?.[k]??def
   const name=roles[link]?.name
   if(link && name)state.values[k]=name
  }
 }
}
function receiveRoles(next,replace){
 roles=next
 for(const id of ['char','user'])if(next[id]?.name)seen[id].add(next[id].name)
 if(replace||!state.speaker)state.speaker=next.speaker||next.char?.name&&'char'||'user'
 applyNames()
 if(replace&&next.speaker){
  const index=isChat(state)?chatIds(state).find(n=>!photo(state,'消息图片'+n)):1
  if(index!==undefined)state.values['方向'+index]=next.speaker==='user'?'right':'left'
 }
 refresh()
}
function castMenu(key='头像'){
 const rows=identities(state)
 const active=rows.findIndex(r=>r[1]===key)
 const cards=['char','user'].map(id=>{
  const who=roles[id]||{}
  return '<button class="roleCard" data-role="'+id+'" '+(!who.name&&!who.avatar?'disabled':'')+'><img alt="" src="'+(who.avatar||logo)+'"><small>'+id.toUpperCase()+'</small>'+escape(who.name||'未识别')+'</button>'
 }).join('')
 modal('酒馆身份','<div class="stForm"><label>应用位置<select id="stSlot">'+rows.map(([label],i)=>'<option value="'+i+'">'+label+'</option>').join('')+'</select></label>'+
  '<div class="stPair">'+cards+'</div><p>点选上方身份即可应用。切换身份不会改动酒馆资料。</p>'+
  '<label id="stModeLabel">替换内容<select id="stMode"><option value="both">名字和头像</option><option value="name">只换名字</option><option value="avatar">只换头像</option></select></label>'+
  '<label id="stNameLabel">自定义名字<input type="text" id="stName" placeholder="填写显示名"></label>'+
  '<div class="stPair"><button id="stUpload">上传头像</button><button id="stCustom" class="primary">使用此名</button></div>'+
  '<p>本机仅保留最近一份文字排版，包含原文、配图和打码设置。</p><button id="stClear">清空当前排版</button></div>')
 const select=$('#stSlot')
 select.value=String(Math.max(0,active))
 const row=()=>rows[+select.value]
 select.onchange=()=>{
  const fields=row()[2]
  $('#stNameLabel').hidden=$('#stCustom').hidden=$('#stModeLabel').hidden=!fields.length
  $('#stName').value=state.values[fields[0]]||''
  $('#stMode').value=fields.length?'both':'avatar'
 }
 select.onchange()
 function apply(id,mode){
  const [,k,fields]=row()
  const name=id?roles[id]?.name:$('#stName').value.trim()
  if(mode==='avatar'&&!roles[id]?.avatar)return notice('未读取到头像，请上传图片')
  if(mode==='name'&&id&&!name)return notice('未读取到名字')
  remember()
  if(mode!=='avatar'&&(name||!id)){
   state.nameLinks={...state.nameLinks}
   for(const field of fields){
    state.values[field]=name
    state.nameLinks[field]=id
   }
  }
  if(mode!=='name'){
   state.avatarLinks={...state.avatarLinks,[slotKey(state,k)]:id}
   delete state.pics[slotKey(state,k)]
  }
  dialog.close();refresh();notice(mode!=='name'&&!roles[id]?.avatar?'未读取到头像，使用默认图':'身份已更新')
 }
 for(const el of all('[data-role].roleCard'))el.onclick=()=>apply(el.dataset.role,$('#stMode').value)
 $('#stUpload').onclick=()=>choosePhoto(row()[1])
 $('#stCustom').onclick=()=>apply('','name')
 $('#stClear').onclick=()=>{
  modal('清空当前排版？','<p>正文、配图、打码设置和撤销记录将一并清空。酒馆聊天不受影响。</p><button class="primary">确认清空</button>')
  dialog.querySelector('.primary').onclick=()=>openSnapshot(newProject(owner()),true)
 }
}
function maskWords(){
 const words=(privacy.words||'').split(/\r?\n/)
 for(const id of ['char','user'])if(privacy[id])words.push(...seen[id])
 if(privacy.alias)for(const [key,value] of Object.entries(state.values)){
  if(/^(署名|用户名|对方昵称|第二条昵称|第二条账号|借阅人|收件人|邮箱|评论[a-z]*\d+(昵称|用户名|回复对象))$/.test(key)&&value)words.push(String(value))
 }
 return words.filter(w=>w.trim())
}
const masked=()=>privacy.faces||maskWords().length>0
function maskMenu(){
 const checks=[['char','CHAR 名字',roles.char?.name],['user','USER 名字',roles.user?.name],['alias','模板内的署名、昵称、账号和借阅人'],['faces','用银蝶标志替换头像']]
 const key=writingKey()
 const body=key?state.values[key]||'':''
 modal('隐私打码','<div class="stForm">'+checks.map(([id,label,name])=>
  '<label class="stCheck"><input id="hide-'+id+'" type="checkbox" '+(privacy[id]?'checked':'')+' '+(seen[id]?.size===0?'disabled':'')+'>'+label+(name?' · '+escape(name):seen[id]?' · 未识别':'')+'</label>').join('')+
  '<label>遮挡方式<select id="maskKind"><option value="blur">柔焦模糊</option><option value="solid">实色遮挡</option></select></label>'+
  (body?'<label>长按或拖选正文中的片段<textarea readonly id="stSelection" rows="3"></textarea></label><button id="stMark">将选中片段加入打码</button>':'')+
  '<label>自定义打码词句<textarea id="stWords" placeholder="每行一项，也可以粘贴评论中的词句" rows="3"></textarea></label>'+
  '<p>预览和 PNG 中的相同文字都会处理。原聊天与编辑稿保留原文。图片里的文字无法识别。敏感内容建议选实色遮挡，保存前请核对预览。</p>'+
  '<div class="stPair"><button id="stReset">关闭打码</button><button class="primary" id="stApply">应用并预览</button></div></div>')
 $('#maskKind').value=privacy.mode||'blur'
 dialog.scrollTop=0
 const words=$('#stWords')
 words.value=privacy.words||''
 if(body){
  const area=$('#stSelection')
  area.value=body
  let selected=''
  const capture=()=>{selected=area.value.slice(area.selectionStart,area.selectionEnd).trim()}
  area.onselect=area.onkeyup=area.onpointerup=capture
  $('#stMark').onpointerdown=capture
  $('#stMark').onclick=()=>{
   if(!selected)return notice('请先选中需要遮挡的正文')
   const set=new Set([...words.value.split('\n'),...selected.split('\n')].map(w=>w.trim()).filter(Boolean))
   words.value=[...set].join('\n')
   words.scrollTop=words.scrollHeight
   notice('已加入打码列表')
  }
 }
 function apply(next){
  privacy=next;queueDraft()
  dialog.close();preview();setPane(1)
  if(maskWords().length&&!layout.hits)notice('当前画面没有匹配的文字，请核对打码列表')
 }
 $('#stApply').onclick=()=>apply({mode:$('#maskKind').value,words:words.value,...Object.fromEntries(checks.map(([id])=>[id,$('#hide-'+id).checked]))})
 $('#stReset').onclick=()=>apply({})
}
$('#cast').onclick=()=>castMenu()
$('#save').onclick=maskMenu
function identityMenu(){
 const user=owner()
 modal('本机资料',`
 <div class="account-intro"><img alt=""><div><b>${escape(user.name)}</b><small>仅保存在当前浏览器</small></div></div>
 <button class="option" id="screenName">修改工作室昵称</button>
 <button class="option" id="avatarBtn">${icon('circle-user')} 更换头像</button>
 <button class="option" id="artBtn">${icon('image')} 工作室插图</button>
 ${user.avatar?'<button class="option" id="resetAvatar">恢复默认头像</button>':''}
 <p class="muted">这里的资料只用于工作室。排版中的名字和头像可在「酒馆身份」单独设置。</p>
`)
 dialog.querySelector('.account-intro img').src=user.avatar||logo
 $('#screenName').onclick=()=>{
  modal('工作室昵称','<input id="newName" maxlength="24" aria-label="昵称"><button class="primary">保存</button>')
  $('#newName').value=user.name
  dialog.querySelector('.primary').onclick=()=>{
   const value=$('#newName').value.trim()
   if(value)updateIdentity('name',value)
   else $('#newName').focus()
  }
 }
 $('#avatarBtn').onclick=()=>choosePhoto(avatarTarget)
 $('#artBtn').onclick=artMenu
 if(user.avatar)$('#resetAvatar').onclick=()=>updateIdentity('avatar','')

}
function artMenu(){
 const user=owner()
 modal('工作室插图',`
 <img class="authmark" alt="当前插图">
 <p>${user.art?'正在使用独立插图。':user.avatar?'正在使用你的头像。':'正在使用 Paperly 银蝶标志。'}这张插图只用于工作室首页。</p>
 <button class="primary" id="independent">上传独立插图</button>
 ${user.art?'<button id="followAvatar">恢复跟随头像</button>':''}
 <button id="profilePage">头像与本机资料</button>`)
 $('.authmark').src=user.art||user.avatar||logo
 $('#independent').onclick=()=>choosePhoto(artTarget)
 if(user.art)$('#followAvatar').onclick=()=>updateIdentity('art','')
 $('#profilePage').onclick=identityMenu
}
async function updateIdentity(key,url){
 const user=owner()
 const token=++request
 modal('保存中','<div class="loading"></div>')
 try{
  await writeLocal('guest-profile',{...guest,[key]:url})
  user[key]=url
  if(owner()!==user)return
  if(request===token)dialog.close()
  displayAccount();refresh()
  notice(key==='name'?'昵称已更新':key==='avatar'?'头像已更新':'工作室插图已更新')
 }catch(err){if(request===token){dialog.close();notice(err.message)}}
}
$('#account').onclick=identityMenu
$('#art').onclick=artMenu

async function saveImage(scale){
 const page=layout
 const width=1080*scale,height=page.height*scale
 const name=masked()?'Paperly':state.name
 const hasPhotos=!page.profile&&page.images.length>0
 const button=$('#download')
 button.disabled=true
 try{
  const glass=await paintGlass(page)
  const photos=new Map()
  if(page.profile)for(const {url} of page.images)if(!photos.has(url))photos.set(url,await load(url))
  async function draw(y,h){
   const img=new Image()
   img.src=svgURL(page,y/scale,h/scale)
   await img.decode()
   const canvas=document.createElement('canvas')
   canvas.width=width;canvas.height=h
   const ctx=canvas.getContext('2d')
   if(!ctx)throw new Error('canvas unavailable')
   // WebKit starts decoding nested data images on the first canvas paint.
   if(hasPhotos){
    ctx.drawImage(img,0,0,width,h)
    await new Promise(resolve=>setTimeout(resolve,450))
    ctx.clearRect(0,0,width,h)
   }
   ctx.fillStyle=page.bg;ctx.fillRect(0,0,width,h)
   if(page.leaf)printLeaf(ctx,page.leaf,y,scale,h)
   if(glass)ctx.drawImage(glass,0,-y,width,height)
   ctx.drawImage(img,0,0,width,h)
   if(page.profile){
    ctx.save()
    ctx.translate(0,-y);ctx.scale(scale,scale)
    for(const {url,left,top,width:w,height:h,round:circle,pad,crop,radius,points,angle,corners} of page.images){
     const img=photos.get(url)
     ctx.save()
     ctx.translate(left,top)
     if(angle){ctx.translate(w/2,h/2);ctx.rotate(angle*Math.PI/180);ctx.translate(-w/2,-h/2)}
     if(pad){
      ctx.fillStyle=page.bg;ctx.beginPath();ctx.arc(w/2,h/2,w/2,0,2*Math.PI);ctx.fill()
     }
     ctx.beginPath()
     if(points){
      points.forEach(([x,y],i)=>i?ctx.lineTo(x*w/100,y*h/100):ctx.moveTo(x*w/100,y*h/100))
      ctx.closePath()
     }else if(circle)ctx.arc(w/2,h/2,w/2-pad,0,2*Math.PI)
     else if(radius&&ctx.roundRect)ctx.roundRect(0,0,w,h,corners||radius)
     else ctx.rect(0,0,w,h)
     ctx.clip()
     if(crop)ctx.drawImage(img,crop.left,crop.top,crop.w,crop.h,0,0,w,h)
     else{
      const ratio=Math.max((w-2*pad)/img.naturalWidth,(h-2*pad)/img.naturalHeight)
      const dw=img.naturalWidth*ratio,dh=img.naturalHeight*ratio
      ctx.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh)
     }
     ctx.restore()
    }
    ctx.restore()
   }
   return canvas
  }
  let blob
  if((width*height>12000000||height>12000)&&typeof CompressionStream!=='undefined'){
   notice('正在合成长图，请稍候…')
   const {longPNG}=await import('./long-png.js')
   blob=await longPNG(width,height,draw)
  }else{
   const canvas=await draw(0,height)
   blob=await new Promise(resolve=>canvas.toBlob(resolve))
   canvas.width=canvas.height=0
  }
  if(!blob)throw new Error('PNG encoding failed')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download=name+'.png'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }catch(err){
  console.error(err)
  notice('导出失败，请尝试较低倍数或更新浏览器')
 }finally{button.disabled=false}
}
function downloadOptions(){
 const scales=[1,2,4]
 const choices=scales.map(x=>x+'×　'+1080*x+' × '+layout.height*x+' px')
 options('导出 PNG 图片',choices,i=>saveImage(scales[i]))
 const privacyBtn=document.createElement('button')
 privacyBtn.id='privacyExport'
 privacyBtn.className=masked()?'active':''
 privacyBtn.innerHTML=icon('shield-check')+' 隐私打码　'+(masked()?((privacy.mode==='solid'?'实色':'模糊')+' · '+layout.hits+' 处'+(privacy.faces?' · 头像':'')):'未开启')+icon('chevron-right')
 privacyBtn.onclick=maskMenu
 dialog.querySelector('h2').after(privacyBtn);icons()
 if(layout.overflow){
  const fix=document.createElement('button')
  fix.className='primary'
  fix.textContent='内容超出画布，切换长图后导出'
  fix.onclick=()=>{dialog.close();chooseHeight(0);downloadOptions()}
  dialog.querySelector('h2').after(fix)
 }
}
$('#download').onclick=()=>{flushPreview();if($('#download').dataset.wait)notice('请等字体加载完成后再导出');else downloadOptions()}
$('#upload').onclick=()=>{
 modal('上传 HTML 模板','<p>以 1080 × 1440 px 设计。用 {{标题}}、{{正文}}、{{署名}} 或自定义字段标记文字，仅需配图时，在 img 的 src 里写 {{插图1}} 或 {{头像}}。长图模板请让正文和外层容器随内容撑开，并为配图指定高度。支持内嵌 CSS，禁用脚本和外部资源。</p><p><a href="example.html" download style="color:inherit">下载示例模板</a></p><button class="primary">选择 HTML 文件</button>')
 dialog.querySelector('.primary').onclick=()=>pick('.html,.htm',async f=>{
 dialog.close()
 const html=DOMPurify.sanitize('<div></div>'+await f.text(),{USE_PROFILES:{html:true},FORBID_TAGS:['base','link','form','iframe','script','object','embed','meta'],ALLOW_UNKNOWN_PROTOCOLS:false})
 if(!html.includes('{{'))return notice('模板中需要至少一个 {{字段}}')
 remember();custom.push([f.name.replace(/\.html?$/i,''),'#ffffff','#111111',html])
 Object.assign(state,{id:library().length-1,tint:'',bg:'',color:'',size:100,spacing:0})
 tab=0;zoom=0;showWhole=null;refresh();setPane(1);notice('模板已载入，随最近排版保存在本机')
 })
}
bind('#tabs button',i=>{tab=i;fields()})
function closeRoomPanel(){
 document.body.dataset.pane='home'
 clearPreview()
 all('footer [data-nav]').forEach(b=>b.classList.remove('active'))
 $('#room').inert=false
}
function switchPanel(i){
 if(document.body.dataset.pane===String(i))closeRoomPanel()
 else setPane(i)
}
for(const el of all('.close-sheet,#veil'))el.onclick=closeRoomPanel
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!bulletin.open&&!dialog.open)closeRoomPanel()})
for(const el of all('footer [data-nav]'))el.onclick=()=>switchPanel(+el.dataset.nav)

let pendingFont=0,fontTimer,failedFont,currentFonts=new Map()
function fontText(){
 if(!state.font||!findFont(state.font).token&&!state.font.startsWith('file-'))return ''
 if(!extra(state)&&builtin(state)&&state.bodyOnly)return [state.values.正文,...(post(state)&&commentsOn(state)?replies(state).map(n=>state.values[prefix(n)+'发言']):[])].join('')
 const t=document.createElement('template')
 t.innerHTML=current()[3]
 t.content.querySelectorAll('style,script').forEach(n=>n.remove())
 return t.content.textContent.replace(/{{([^{}]+)}}/g,(_,k)=>state.values[k]??'')
}
function updateFont(){
 const ticket=++pendingFont
 clearTimeout(fontTimer)
 const box=$('#fontProgress'),label=$('#fontProgress span'),download=$('#download')
 const font=findFont(state.font)
 $('#typeface').title='字体库 · '+font.name
 $('#typeface').setAttribute('aria-label',$('#typeface').title)
 currentFonts=requests(state,new Set([...keys(),'正文']),fontText())
 retain(currentFonts)
 const needed=[...currentFonts].filter(([id,text])=>!available(id,text))
 if(!needed.length){box.hidden=true;download.removeAttribute('data-wait');return}
 download.dataset.wait='1'
 failedFont=needed[0][0]
 $('#fontRetry').hidden=true
 $('#fontCancel').textContent='取消'
 box.hidden=false
 label.textContent='正在加载 '+findFont(failedFont).name
 fontTimer=setTimeout(async()=>{
  for(const [id,text] of needed){
   if(ticket!==pendingFont)return
   failedFont=id
   const f=findFont(id)
   if(f.id!==id){
    box.hidden=false;label.textContent='请在 Aa 重新导入本机字体'
    $('#fontCancel').textContent='换系统字体';return
   }
   try{
    await prepare(f,text,ruler.contentDocument,progress=>{
     if(ticket===pendingFont)label.textContent=f.name+' · '+progress+'%'
    })
   }catch(e){
    if(ticket!==pendingFont)return
    stopWorker();label.textContent=f.name+' 加载失败'
    $('#fontRetry').hidden=false;$('#fontCancel').textContent='用系统字体'
    box.hidden=false;return
   }
  }
  if(ticket===pendingFont)preview()
 },available(failedFont,'')?140:15)
}
$('#fontRetry').onclick=preview
$('#fontCancel').onclick=()=>{remember();forgetFont(state,failedFont);refresh()}
function sample(f){
 if(f.file)return '<span class="localSample">月光落在窗前</span>'
 return f.token?'<span aria-hidden="true" class="specimen" style="--sample:url(sample-'+f.id+'.png)"></span>':'<span aria-hidden="true" class="specimen system" style="font-family:'+f.id+'">月光落在窗前</span>'
}
function weightPicker(){
 return '<label class="weightControl">字重<select aria-label="字重">'+['细体','常规','中等','半粗','粗体'].map((n,i)=>'<option value="'+(300+i*100)+'">'+n+'</option>').join('')+'</select></label>'
}
let sampleQueue=Promise.resolve()
function fontMenu(target=''){
 if(typeof target!=='string')target=''
 const chosen=()=>target?fieldStyle(state,target).font:state.font
 const groups=['全部','宋明','手写','黑体','系统','导入']
 modal(target?'字体 · '+escape(target):'字体库',`
 <div id="fontGroups">${groups.map(g=>'<button>'+g+'</button>').join('')}</div>
 <button id="loadTTF">${icon('file-up')}导入 TTF 字体 <small>仅保存在本机</small></button>
 <small class="onlineHint">在线字体按需加载 · 离线可用系统字体或导入 TTF</small>
 <div id="fontMsg" role="status"></div><div id="fontList"></div>
 ${weightPicker()}
 <div class="fontBottom">
 ${target?'<small>仅调整此字段</small>':builtin(state)?'<div class="scope"><button>仅正文</button><button>全部文字</button></div>':'<small>应用到模板文字</small>'}
 <a href="font-licenses.txt" target="_blank" rel="noopener">字体来源与许可</a>
 </div>`)
 dialog.className='typeLibrary'
 const weight=$('dialog .weightControl select')
 weight.value=(target&&fieldStyle(state,target).weight)||state.weight||400
 weight.onchange=()=>{remember();if(target)changeStyle(state,target,{weight:+weight.value});else state.weight=+weight.value;refresh()}
 const buttons=all('dialog .scope button')
 function selectScope(only){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',(i===0)===only))
 }
 selectScope(state.bodyOnly??false)
 buttons.forEach((b,i)=>b.onclick=()=>{
  selectScope(!i)
  if(state.bodyOnly!==!i){
   remember();state.bodyOnly=!i;refresh()
  }
 })
 function use(f){
  dialog.close()
  if(f.id!==chosen()){remember();if(target)changeStyle(state,target,{font:f.id});else state.font=f.id;refresh()}
 }
 const msg=$('#fontMsg')
 $('#loadTTF').onclick=()=>pick('.ttf,font/ttf',async file=>{
  try{
   msg.textContent='正在检查字体…'
   const id=await userFonts.add(file)
   if(msg.isConnected)use(findFont(id))
  }catch(e){msg.textContent=e.message}
 })
 function show(group){
  all('#fontGroups button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===group))
  const list=$('#fontList')
  list.replaceChildren()
  const ordered=fonts.filter(f=>group==='全部'||f.group===group)
  if(!ordered.length)list.innerHTML='<p>可导入有使用权的 .ttf 文件。换设备后请重新导入同一字体。</p>'
  for(const f of ordered){
   const row=document.createElement('button')
   row.dataset.font=f.id
   row.setAttribute('aria-pressed',chosen()===f.id)
   row.innerHTML='<span class="fontName">'+escape(f.name)+'<small>'+(f.online?(f.zeo?'ZeoSeven · ':'Fontsource · '):'')+f.note+'</small></span>'+sample(f)+'<i></i>'
   row.onclick=()=>use(f)
   if(f.file){
    const wrap=document.createElement('div')
    wrap.className='localRow'
    const del=document.createElement('button')
    del.className='deleteType';del.title='移除本机字体';del.textContent='移除'
    del.onclick=async()=>{
     if(del.textContent!=='确定'){del.textContent='确定';return}
     try{
      await userFonts.remove(f.id)
      remember();forgetFont(state,f.id);refresh()
      show(group)
     }catch(e){msg.textContent=e.message}
    }
    wrap.append(row,del);list.append(wrap)
    const example=row.querySelector('.localSample')
    if(!f.sampleURL){
     sampleQueue=sampleQueue.then(async()=>{
      if(!example.isConnected)return
      if(!f.sampleURL){
       const canvas=document.createElement('canvas')
       canvas.width=456;canvas.height=104
       const face=await new FontFace('Preview'+f.id.slice(5),await f.file.arrayBuffer()).load()
       document.fonts.add(face)
       try{
        const ctx=canvas.getContext('2d')
        ctx.font='70px '+face.family;ctx.fillText('月光落在窗前',6,79)
        f.sampleURL=canvas.toDataURL()
       }finally{document.fonts.delete(face);canvas.width=canvas.height=0}
      }
      if(example.isConnected)previewSample()
     }).catch(()=>{})
    }else previewSample()
    function previewSample(){example.textContent='';example.style.setProperty('--sample','url('+f.sampleURL+')');example.className='specimen'}
   }else list.append(row)
  }
  list.scrollTop=0
 }
 bind('#fontGroups button',(_,b)=>show(b.textContent))
 show('全部')
}
$('#typeface').onclick=fontMenu

$('#templateLink').onclick=()=>$('#templates').click()
$('#size').onclick=()=>$('#ratio').click()
function showFields(style=false,key){
 tab=+style
 fields()
 setPane(2)
 $('#right').scrollTop=0
 if(key){
  const field=all('#fields input,#fields textarea').find(el=>el.dataset.key===key)
  if(field){
   field.focus({preventScroll:true})
   field.scrollIntoView({block:'center'})
  }
 }
}

$('#expand').onclick=()=>showFields(false,writingKey())
$('#author').onclick=()=>castMenu()
function writingKey(){
 if(isChat(state)){
  const n=chatIds(state).find(n=>!photo(state,'消息图片'+n))
  return n===undefined?undefined:lineKey(n)
 }
 if(builtin(state))return '正文'
 const list=keys().filter(k=>!picture(k))
 return list.find(k=>/正文|内容|段落/.test(k))||list[0]
}
function syncRoom(){
 const input=$('#writing'),key=writingKey()
 const text=state.values[key]??''
 input.disabled=!key
 input.placeholder=key?'输入'+key+'…':isChat(state)?'在「编辑」里添加文字消息':'此模板没有文字字段'
 if(input.value!==text)input.value=text
 $('#letters').textContent=Array.from(text).length+' 字'
 $('#size span').textContent=state.auto?'自适应':ratios[state.height]
 $('#size').title='画布比例 · 1080 × '+layout.height
 const url=src(state,'头像')||owner().avatar||logo
 if($('#author img').getAttribute('src')!==url)$('#author img').src=url
 $('#author').hidden=!builtin(state)||extra(state)&&!editions[state.id][4].includes('署名')
 $('#author span').textContent='@'+(state.values.署名||state.values.用户名||'未署名')
 $('#templateLink span:not(.brandMark)').textContent=current()[0]
}
$('#writing').oninput=e=>{
 const key=writingKey()
 if(!key)return
 remember()
 state.values[key]=e.target.value
 const field=all('#fields input,#fields textarea').find(el=>el.dataset.key===key)
 if(field){
  field.value=e.target.value
  const counter=field.labels?.[0]?.querySelector('small')
  if(field.tagName==='TEXTAREA'&&counter)counter.textContent=field.value.length+' 字'
 }
 $('#letters').textContent=Array.from(e.target.value).length+' 字'
 typing()
}
function inputSize(value){
 const {px,native,scale,extent}=entrySize(value)
 preferences.inputSize=px
 const style=document.documentElement.style
 style.setProperty('--input-size',px+'px')
 style.setProperty('--entry-native',native+'px')
 style.setProperty('--entry-scale',String(scale))
 style.setProperty('--entry-extent',extent+'%')
 $('#inputSize').textContent='输入字号 '+px
}
inputSize(preferences.inputSize)
$('#inputSize').onclick=()=>{
 modal('正文输入字号','<p>仅调整编辑时的大小，成图的字号在「样式」里设置。</p><div class="sizeLine"><button aria-label="减小字号">−</button><input type="range" min="11" max="26" step="1" aria-label="正文输入字号"><button aria-label="增大字号">＋</button></div><div id="sizeRead"></div><div id="sizeSample"></div><button class="primary">完成</button>')
 const range=$('.sizeLine input')
 range.value=preferences.inputSize
 $('#sizeSample').textContent=(state.values.正文||'输入字号预览').slice(0,90)
 function update(){inputSize(range.value);$('#sizeRead').textContent=range.value+' px';storePrefs()}
 range.oninput=update
 bind('.sizeLine button',i=>{range.value=Number(range.value)+(i?1:-1);update()})
 $('#sizeRead').textContent=range.value+' px'
 dialog.querySelector('.primary').onclick=()=>dialog.close()
}
function themeMenu(){
 modal('界面主题','<div id="layoutList"></div><h2 id="layoutsTitle">界面配色</h2><div id="skins"></div><h2>自定义主题</h2><div class="customRows"><label>背景色<input type="color" id="skinBg"></label><label>强调色<input type="color" id="skinInk"></label></div><div id="skinSample"><span>Paperly</span><b>保存</b></div><p>只改变工作室界面，成图颜色在「样式」里设置。</p><button class="primary" id="useSkin">保存并使用</button>')
 const bg=$('#skinBg'),ink=$('#skinInk')
 bg.value=preferences.skin?.bg||'#e7e9f2'
 ink.value=preferences.skin?.ink||'#45496c'
 function sample(){
  const panel=$('#skinSample'),tone=readable(ink.value,bg.value)
  panel.style.background=bg.value
  panel.style.color=tone
  panel.lastChild.style.background=tone
  panel.lastChild.style.color=bg.value
 }
 bg.oninput=ink.oninput=sample;sample()
 function change(t){applyTheme(t);storePrefs();dialog.close()}
 const layouts=[
  ['ribbon','樱桃信笺','可爱 · 折角信纸',2,'#ffe6ed','<path d="M22 13h115v55H22zM32 28h88M32 39h73M32 51h83M128 68l9 -10"/><circle cx="106" cy="15" r="9"/><circle cx="126" cy="15" r="9"/>'],
  ['salon','黑金艺廊','高级 · 双框展签',1,'#232121','<path d="M12 8h136v64H12zM17 13h126v54H17zM35 48h90M41 56h78"/><ellipse cx="80" cy="29" rx="13" ry="11"/>'],
  ['contact','胶片日记','INS · 底片与照片',0,'#eeeae3','<path d="M12 17h136M12 62h136M66 27h72M66 38h66M66 48h46"/><rect x="20" y="23" width="34" height="33" transform="rotate(-7 37 40)"/>'],
  ['seoul','首尔日常','韩系 · 弧形相册',3,'#e6efeb','<path d="M10 65V31a22 22 0 0 1 44 0V65zM66 15h81M66 62h81M72 25h68M72 37h51M72 49h62"/>'],
  ['original','经典','居中卡片',0,'#eeeff3','<circle cx="80" cy="16" r="9"/><rect x="30" y="31" width="100" height="39" rx="8"/><path d="M43 45h75M43 54h52"/>'],
  ['cute','可爱手账','贴纸与横线纸',2,'#fae4ea','<circle cx="36" cy="18" r="12"/><rect x="55" y="10" width="60" height="16" rx="8"/><rect x="23" y="35" width="116" height="38" rx="4"/><path d="M34 47h94M34 56h94M34 65h94"/><path d="M67 36l28 -4" stroke-width="6"/>'],
  ['ins','INS 画报','照片与分栏',0,'#f0efeb','<path d="M16 10h128M16 70h128M68 20h76M68 32h66M68 42h51M68 52h70"/><rect x="16" y="18" width="43" height="43"/>'],
  ['focus','深夜写作','宽幅写作区',1,'#212226','<path d="M30 14v52M46 20h66M46 33h90M46 43h74M46 53h22"/><circle cx="19" cy="20" r="3"/><circle cx="19" cy="35" r="3"/><circle cx="19" cy="50" r="3"/>']
 ]
 for(const [id,name,sub,t,paper,sketch] of layouts){
  const btn=document.createElement('button')
  btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 160 80" style="background:'+paper+'" stroke="'+(t===1?'#eeeeee':'#695e65')+'" fill="none" stroke-width="1.7">'+sketch+'</svg>'+name+'<small>'+sub+'</small>'
  btn.setAttribute('aria-pressed',(preferences.layout||'original')===id)
  btn.onclick=()=>{preferences.layout=id;change(t)}
  $('#layoutList').append(btn)
 }
 $('#useSkin').onclick=()=>{preferences.skin={bg:bg.value,ink:ink.value};change(4)}
 ;['柔光白','午夜黑','冷粉','薄荷',...(preferences.skin?['我的主题']:[])].forEach((name,i)=>{
  const button=document.createElement('button')
  button.innerHTML='<span></span>'+name
  button.firstChild.style.background=['#fafafa','#17181b','#fae8ee','#d1eae2',preferences.skin?.bg][i]
  button.setAttribute('aria-pressed',preferences.theme===i)
  button.onclick=()=>change(i)
  $('#skins').append(button)
 })
}
function applyTheme(t){
 if(t===4&&!preferences.skin)t=0
 preferences.theme=t
 const body=document.body
 body.dataset.layout=preferences.layout||'original'
 body.dataset.t=t
 for(const prop of ['panel','card','fg','ink','soft','light','mist','muted','accent','line','edge','glass','canvas'])body.style.removeProperty('--'+prop)
 body.style.removeProperty('color-scheme')
 if(t===4){
  const {bg,ink}=preferences.skin
  const dark=lum(bg)<.18,opposite=dark?'#ffffff':'#111111'
  const card=mix(bg,dark?'#000000':'#ffffff',.33)
  const vars={panel:bg,card,fg:readable(mix(ink,opposite,.62),bg,6),ink:readable(ink,bg),soft:mix(bg,opposite,.055),light:bg,mist:mix(bg,ink,.22),muted:readable(mix(opposite,bg,.4),bg,4),line:mix(bg,opposite,.19),edge:mix(bg,opposite,.10),glass:card+'cb',accent:ink,canvas:mix(bg,ink,.18)}
  for(const [prop,value] of Object.entries(vars))body.style.setProperty('--'+prop,value)
  body.style.colorScheme=dark?'dark':'light'
 }
 $('#theme').innerHTML=icon(t===1?'sun':t===4?'palette':'moon')
 icons()
}
applyTheme(preferences.theme)
$('#theme').onclick=themeMenu

let rain
$('#sound').onclick=async()=>{
 const button=$('#sound')
 try{
  if(!rain){
   rain=new AudioContext()
   const noise=rain.createBuffer(2,rain.sampleRate*4,rain.sampleRate)
   for(let i=0;i<2;i++){
    const channel=noise.getChannelData(i)
    for(let j=0;j<channel.length;j++)channel[j]=Math.random()*2-1
   }
   const loop=rain.createBufferSource(),filter=rain.createBiquadFilter(),volume=rain.createGain()
   loop.buffer=noise;loop.loop=true;filter.frequency.value=1200;volume.gain.value=.11
   loop.connect(filter).connect(volume).connect(rain.destination);loop.start()
  }
  const on=button.getAttribute('aria-pressed')!=='true'
  if(on)await rain.resume();else await rain.suspend()
  button.setAttribute('aria-pressed',on)
  button.title=on?'暂停白噪音':'播放白噪音'
  button.setAttribute('aria-label',button.title)
  notice(on?'白噪音已开启':'白噪音已暂停')
 }catch{notice('浏览器暂时无法播放声音')}
}

bind('#less,#more',i=>{zoom=Math.min(2,Math.max(.1,parseInt($('output').textContent)/100+(i?.05:-.05)));adjust()})
$('#fit').onclick=()=>{showWhole=state.auto&&$('#fit').title==='适应画布';zoom=0;adjust()}
dialog.addEventListener('cancel',()=>request++)
dialog.addEventListener('close',()=>{if(!dialog.open)dialog.replaceChildren()})
new ResizeObserver(adjust).observe($('#stage'))
displayAccount()
refresh()
setupRoom({getLocal,writeLocal,notice,modal,accountKey:scopeId})
setupCollage({notice,modal})
$('#room').inert=$('footer').inert=false
const bulletin=setupBulletin(scopeId,true)
if(hasLayout&&!bulletin.open)notice('已恢复最近一次排版')

// This API is reachable only from the same-origin, parent SillyTavern frame.
// A selection is a string, never HTML, a URL parameter or a server request.
function bringExcerpt(excerpt,next) {
 if(!excerpt?.trim())return
 const key=writingKey()
 const currentText=key&&state.values[key]||''
 function insert(append){
  dialog.close()
  $('#writePage').click()
  closeRoomPanel()
  receiveRoles(next,!append)
  const target=writingKey()
  if(!target)return
  const input=$('#writing')
  input.value=append&&state.values[target]?state.values[target]+'\n\n'+excerpt:excerpt
  input.dispatchEvent(new Event('input',{bubbles:true}))
  flushPreview()
  input.scrollTop=append?input.scrollHeight:0
  notice(append?'选文已追加':'选文已带入正文')
 }
 if(key&&!currentText.trim()){
  insert(false)
  return
 }
 if(key&&currentText===excerpt){
  dialog.close();$('#writePage').click();closeRoomPanel()
  return
 }
 modal('带入酒馆选文','<p class="muted">已选 '+Array.from(excerpt).length+' 字。新建会清空当前文字、配图和打码设置。</p>'+
  '<button id="excerptNew">清空当前并新建</button>'+
  (key?'<button id="excerptAppend">追加到正文</button><button id="excerptReplace">替换正文（可撤销）</button>':'')+
  '<button id="excerptCancel">取消</button>')
 $('#excerptCancel').onclick=()=>dialog.close()
 if(key){
  $('#excerptAppend').onclick=()=>insert(true)
  $('#excerptReplace').onclick=()=>insert(false)
 }
 $('#excerptNew').onclick=async()=>{
  roles=next
  openSnapshot(emptyProject())
  insert(false)
 }
}
if(window.frameElement?.dataset.paperlyScope){
 window.paperlyLocal=Object.freeze({
  open(text,next={}){
   if(text){
    const first=bulletin.open
    bringExcerpt(text,next)
    // The first-use notice must remain above the selection conflict dialog.
    if(first&&dialog.open){bulletin.close();bulletin.showModal()}
   }else if(!hasLayout)receiveRoles(next,true)
   requestAnimationFrame(adjust)
  },
  pause(){
   if($('#sound').getAttribute('aria-pressed')==='true')$('#sound').click()
   if(bulletin.open)bulletin.close()
   if(dialog.open&&$('#excerptNew'))dialog.close()
   checkpoint()
  }
 })
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!bulletin.open&&!dialog.open&&document.body.dataset.pane==='home'){
   e.stopImmediatePropagation()
   e.preventDefault()
   window.frameElement.dispatchEvent(new Event('paperly:close',{bubbles:true}))
  }
 },true)
 window.frameElement.dispatchEvent(new Event('paperly:ready',{bubbles:true}))
}
