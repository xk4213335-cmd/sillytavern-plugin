import {discussion} from './discussions.js?v=23'
import {loungeSeeds} from './lounge.js'
export const paperIDs=['leaf','garnet','newsprint','verse','novel']
export const paper=s=>paperIDs.includes(s.id)
export const inserted=k=>typeof k==='string'&&/^插画\d+$/.test(k)
export const shapes={rect:'直角',rounded:'圆角',circle:'圆形',ellipse:'椭圆',arch:'拱门',diamond:'菱形',star:'星形',heart:'爱心'}
export const positions={start:'最上方',before:'正文前',inline:'指定段落后',after:'正文后',end:'最下方'}
export const settings={shape:'rect',where:'before',width:75,x:50,gap:36,para:1}
export const artKeys=s=>Object.keys(s.pics||{}).filter(k=>k.startsWith(s.id+':插画')).map(k=>k.split(':')[1]).filter(inserted)
export const nextArt=s=>'插画'+(1+Math.max(0,...artKeys(s).map(k=>Number(k.slice(2)))))
export const config=(s,k)=>({...settings,...s.placement?.[s.id+':'+k]})
export function place(s,k,patch){
 const id=s.id+':'+k
 s.placement={...s.placement,[id]:{...config(s,k),...patch}}
}
export function mask(type){
 if(type==='diamond')return [[50,0],[100,50],[50,100],[0,50]]
 if(type==='star')return Array.from({length:10},(_,i)=>{
  const a=Math.PI*i/5,r=i%2?23:50
  return [50+Math.sin(a)*r,50-Math.cos(a)*r]
 })
 if(type==='arch')return [[0,100],...Array.from({length:51},(_,i)=>[50-50*Math.cos(i*Math.PI/50),50-50*Math.sin(i*Math.PI/50)]),[100,100]]
 if(type==='heart')return Array.from({length:120},(_,i)=>{
  const t=i*Math.PI/60
  return [50+50*Math.sin(t)**3,41.5-3.41*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]
 })
 if(['ellipse','circle'].includes(type))return Array.from({length:96},(_,i)=>[50+50*Math.cos(i*Math.PI/48),50+50*Math.sin(i*Math.PI/48)])
 return null
}
export const clip=points=>points?'polygon('+points.map(([x,y])=>x+'% '+y+'%').join(',')+')':'none'
const safe=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('{','&#123;')
export function illustrate(s,html){
 if(!paper(s))return html
 const keys=artKeys(s)
 if(!keys.length)return html
 const paragraphs=String(s.values.正文??'').split(/\r?\n/)
 const parts={start:[],before:[],after:[],end:[]},middle=new Map()
 for(const k of keys){
  const a=config(s,k),w=a.width
  const aspect=a.shape==='circle'?1:a.shape==='arch'?0.76:a.shape==='star'||a.shape==='heart'?1:a.ratio||1.5
  const tag='<div style="display:flow-root;flex-shrink:0;width:100%"><img data-photo="'+k+'" data-shape="'+a.shape+'" data-ratio="'+aspect+'" src="{{'+k+'}}" style="display:block;width:'+w+'%;aspect-ratio:'+aspect+';margin:'+a.gap+'px 0 '+a.gap+'px '+((100-w)*a.x/100)+'%"></div>'
  if(a.where==='inline'){
   const index=Math.min(paragraphs.length,a.para)-1
   middle.set(index,(middle.get(index)||'')+tag)
  }else parts[a.where].push(tag)
 }
 const copy=str=>'<span data-copy="">'+str+'</span>'
 const fragment=str=>'<span data-copy="" data-field="正文">'+str+'</span>'
 const content=middle.size?paragraphs.map((p,i)=>fragment(safe(p)||'&#8203;')+(middle.get(i)||(i+1<paragraphs.length?'\n':''))).join(''):copy('{{正文}}')
 const at=html.indexOf('>')+1
 return html.slice(0,at)+parts.start.join('')+html.slice(at,-6).replace(copy('{{正文}}'),()=>parts.before.join('')+content+parts.after.join(''))+parts.end.join('')+'</div>'
}
export function restore(s){
 // Retired layouts reopen on a compatible page. Never overwrite a custom slot.
 const migrate=(from,to)=>{
  for(const map of [s.pics,s.hiddenArt,s.ratios,s.styles]){
   if(map&&Object.hasOwn(map,from)&&!Object.hasOwn(map,to)){
    map[to]=map[from]
    delete map[from]
   }
  }
 }
 migrate('petals:花枝','petals:飞鸟')
 if(['springfilm','springfile','keepsake'].includes(s.id)){
  const old=s.id
  s.id=old==='springfile'?'marginphoto':'stackprint'
  if(old==='springfile')migrate('springfile:小景','marginphoto:旁注照片')
  else (old==='keepsake'?['主照片','小照片']:['画面一','画面二','画面三','画面四'])
   .forEach((k,i)=>migrate(old+':'+k,'stackprint:画面'+'一二三四'[i]))
  s.auto=true
 }

 // Only earlier template-selected typefaces are reset. Explicit choices survive.
 if(s.paperDefault){delete s.font;delete s.paperDefault}
 if(s.id==='orbit'){
  s.id='echo'
  if(s.pics?.['orbit:月亮'])s.pics['echo:上片']=s.pics['orbit:月亮']
 }
 if(s.id==='music'){
  s.values={...loungeSeeds,...s.values}
  if(s.values.曲目&&!s.values.歌名)s.values.歌名=s.values.曲目.split('\n')[0]
 }
 if(s.id==='music'&&s.pics?.['music:封面图']&&!s.pics['music:背景图']){
  s.pics['music:背景图']=s.pics['music:封面图']
  delete s.pics['music:封面图']
 }
 if(s.id==='memo'){
  s.id='novel'
  s.values.书名=s.values.出处||s.values.书名
  s.values.页码=s.values.日期||''
  s.values.章节=s.values.章节||s.values.作者名||''
  s.bg||='#ffffff';s.color||='#446c91'
 }
 return s
}
export const canComment=s=>discussion(s)||['x','ig','threads','red','moments','weibo','youtube'].includes(s.id)
export const commentsOn=s=>!s.hiddenReplies?.[s.id]
export function toggleReplies(s,hidden){s.hiddenReplies={...s.hiddenReplies,[s.id]:hidden}}
export function typeStyle(s,family,bodyOnly,copyStyle){
 const weight=[300,400,500,600,700].includes(s.weight)?s.weight:400
 return '*{font-family:inherit!important;font-weight:inherit!important;font-synthesis:'+(weight>500?'weight':'none')+'}'+
  (bodyOnly?'[data-copy]{font-family:'+family+'!important;font-weight:'+weight+'!important'+copyStyle+'}':'')
}
