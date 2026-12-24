import {cloud,cloudPalette} from './cloud.js?v=23'
import {replies,prefix} from './discussions.js?v=23'
import {presets,parseRatio} from './aspects.js?v=20'
import {commentsOn} from './paper.js?v=23'
import {editions,extra,inkPaper} from './editions.js?v=23'
import {colors,lum,mix,readable} from './colors.js?v=16'
// Built-ins have string IDs, leaving existing numbered HTML projects intact.
export const networks = {
 x:['推特发帖','X · Post'],
 ig:['IG 发帖','Instagram · Post'],
 threads:['Threads 发帖','Threads · Thread'],
 red:['小红书发帖','小红书 · 笔记'],
 weibo:['微博帖子','Weibo · 微博正文'],
 moments:['朋友圈','WeChat · 朋友圈']
}
export const post=s=>Object.hasOwn(networks,s.id)
export const builtin=s=>s.id===0||post(s)||extra(s)
export {replies,prefix}
export const amount=(s,p='')=>Math.min(Number(!p&&s.id==='ig'?(s.values.IG配图数量??(s.values.配图数量||1)):s.values[p+'配图数量']??(p?0:1)),!p&&['weibo','moments'].includes(s.id)?9:2)
export const ratiosForPhotos=presets
export const setting=(s,k)=>s.values[k+'比例']||(s.id==='ig'?'1:1':s.id==='red'?'3:4':'4:3')
export const proportion=(s,k)=>parseRatio(setting(s,k))||1
export const isArt=k=>typeof k==='string'&&/^(评论[a-z]*\d+)?配图[1-9]$/.test(k)
export const isHead=k=>typeof k==='string'&&/^(评论[a-z]*\d+|对方|留言)?头像$/.test(k)
export const defaults={
 设备:'iPhone 客户端',赞过:'夏日来信、小满、Luna',
 笔记标题:'留住片刻的光',地点:'Seoul, Korea',话题:'#日常碎片  #生活记录',浏览量:'1,314',点赞数:'128',评论数:'',收藏数:'36',转发数:'12',认证:true,
 评论1昵称:'June',评论1用户名:'june',评论1发言:'读到这里，想起了一个很安静的傍晚。',评论1时间:'1小时',评论1点赞:'8'
}
const glyphCache=new Map()
function icon(name,size=56,stroke=1.85){
 const key=[name,size,stroke].join()
 if(!glyphCache.has(key))glyphCache.set(key,lucide.createElement(lucide.icons[name],{width:size,height:size,'stroke-width':stroke,style:'flex:none;vertical-align:middle'}).outerHTML)
 return glyphCache.get(key)
}
const xLogo='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.2 8.3L23 22h-6.5l-5.1-7.3L5 22H2l8-9.1L2.3 2H9l4.6 6.5L18.9 2ZM7.7 4H5.9L17.6 20h1.8Z"/></svg>'
export const badge=id=>editions[id]?icon(editions[id][2],23):id==='weibo'?icon('Radio',24):id==='moments'?icon('Aperture',24):id===0||id==='x'?xLogo:id==='ig'?icon('Camera',24):id==='threads'?icon('AtSign',24):id==='red'?'<b>小红书</b>':icon('FileCode',20)
export function palette(s){
 if(cloud[s.id])return cloudPalette(s)
 if(s.tint)return colors(s.tint,s.night)
 if(inkPaper[s.id]&&!s.night){
  const [bg,fg]=inkPaper[s.id]
  if(lum(bg)<.2)return {bg,fg,accent:readable(fg,bg),soft:mix(bg,fg,.09),muted:mix(fg,bg,.25),line:mix(bg,fg,.22)}
  return {bg,fg,accent:'#6b6c73',soft:'#f6f6f6',muted:'#74777e',line:'#d8d9de'}
 }
 if(s.night){
  return {bg:({red:'#191919',threads:'#101010',ig:'#0c0f14'})[s.id]||'#000000',fg:'#f2f2f3',muted:'#a0a2a7',line:'#303135',soft:'#262629',accent:'#50aaff'}
 }
 return {bg:'#ffffff',fg:s.id===0||s.id==='x'?'#101921':'#18181a',muted:s.id==='x'?'#536471':'#77777d',line:'#e6e6e9',soft:'#f5f5f6',accent:'#1686db'}
}
export function profileTemplate(s,original){
 const c=palette(s)
 const html=original[3].replaceAll('#536471',c.muted).replaceAll('#526471',c.muted).replaceAll('#e5ebef',c.line)
 .replaceAll('#1d9bf0',s.tint?c.accent:'#1d9bf0').replace('color:white;background:#111','color:'+c.bg+';background:'+c.fg).replace('color:#111;','color:'+c.fg+';')
 return [original[0],c.bg,c.fg,html]
}
const node=(css,body)=>'<div style="'+css+'">'+body+'</div>'
const row=(body,extra='')=>node('display:flex;align-items:center;gap:24px;'+extra,body)
const spread=(body,extra='')=>row(body,'justify-content:space-between;'+extra)
const fill='<div style="flex:1"></div>'
const word=(key)=>'{{'+key+'}}'
const bold=key=>'<b>'+word(key)+'</b>'
const image=(k,w,h,r)=>'<img data-photo="'+k+'" data-radius="'+r+'" src="'+word(k)+'" style="display:block;flex:none;width:'+w+'px;height:'+h+'px;border-radius:'+r+'px">'
const avatar=(p='',size=113)=>image(p+'头像',size,size,size/2)
const tick='<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" style="vertical-align:-6px;margin-left:10px"><path fill="#1d9bf0" d="M12 0l3.4 2.1 4-.1 1.4 3.8 3 2.6-1 3.6 1 3.7-3 2.5-1.4 3.8-4-.1L12 24l-3.4-2.1-4 .1-1.4-3.8-3-2.5 1-3.7-1-3.6 3-2.6L4.6 2l4 .1Z"/><path d="m6.6 12 3.6 3.5 7.4-7.4" fill="none" stroke="white" stroke-width="2.4"/></svg>'
export function socialTemplate(s,has){
 const {id,values:v}=s
 const on=commentsOn(s),c=palette(s),ids=on?replies(s):[],count=ids.length
 const line='2px solid '+c.line
 const by=bold('署名')+(v.认证?tick:'')
 const slim=(label,extra='')=>node('color:'+c.muted+';font-size:34px;'+extra,label)
 const body=(p='')=>node('font-size:'+(p?42:47)+'px;line-height:1.54;margin:22px 0','<span data-copy="">'+word(p?p+'发言':'正文')+'</span>')
 const tools=(name,key,size=49)=>row(icon(name,size)+(key?'<span>'+word(key)+'</span>':''),'gap:13px')
 const user=(name,extra)=>node('flex:1;min-width:0',node('font-size:44px;line-height:1.25',name)+extra)
 const top=(label,right=icon('Ellipsis'))=>spread(icon('ArrowLeft',59)+node('font-size:47px;',label)+right,'padding:32px 42px;border-bottom:'+line)
 const dock=list=>spread(list.map(k=>icon(k,60)).join(''),'padding:40px 71px 47px;border-top:'+line)
 const follow=node('padding:12px 39px;border-radius:90px;font-size:36px;color:'+c.bg+';background:'+c.fg+';flex:none','关注')
 const stats=slim('{{时间}}　·　<b style="color:'+c.fg+'">{{浏览量}}</b> 次查看','margin-top:26px')
 function gallery(p,width,radius=24){
  const keys=Array.from({length:amount(s,p)},(_,i)=>p+'配图'+(i+1)).filter(has)
  if(!keys.length)return ''
  const cell=keys.length===1?width:keys.length===2?(width-10)/2:Math.floor((width-20)/3)
  const items=keys.map(k=>{
   const w=Math.round(cell*(v[k+'大小']??100)/100)
   return image(k,w,Math.round(w/proportion(s,k)),radius)
  })
  if(keys.length>2)return row(items.join(''),'flex-wrap:wrap;gap:10px;margin:20px 0;align-items:center')
  return row(items.join(''),'justify-content:center;gap:10px;margin:'+(p||id==='threads'||id==='x'?'26px':'0')+' 0')
 }
 function repliesTitle(name){
  return spread('<b>'+name+'</b>'+icon('ListFilter',44),'padding:30px 44px;font-size:38px;border-top:'+line)
 }
 function response(n){
  const p=prefix(n)
  const head=row(bold(p+'昵称')+slim(word(p+'时间'))+fill+icon('Ellipsis',43),'gap:19px')
  const like=tools('Heart',p+'点赞',43)
  if(id==='moments')return node('padding:13px 24px;font-size:38px;line-height:1.5',row(avatar(p,58)+node('flex:1','<b style="color:'+c.accent+'">'+word(p+'昵称')+'</b>　<span data-copy="">'+word(p+'发言')+'</span>'))+gallery(p,774,8))
  if(id==='x'){
   const info=user(bold(p+'昵称'),slim('@'+word(p+'用户名')+' · '+word(p+'时间')))
   return node('padding:36px 45px;border-top:'+line,row(avatar(p,100)+info+icon('Ellipsis',49))+node('margin-left:125px',body(p)+gallery(p,865)+spread(icon('MessageCircle',42)+icon('Repeat2',44)+like+icon('Share',43),'font-size:33px;color:'+c.muted+';padding-top:13px')))
  }
  if(id==='threads'){
   return row(avatar(p,92)+node('flex:1;min-width:0',head+body(p)+gallery(p,876)+row(like+icon('MessageCircle',44)+icon('Repeat2',48)+icon('Send',43),'gap:42px;font-size:32px')),'align-items:flex-start;margin:0 44px;padding:36px 0;border-top:'+line)
  }
  const ig=id==='ig'
  const name=ig?row(bold(p+'昵称')+slim(word(p+'时间'))):slim(word(p+'昵称'),'font-size:37px')
  const footer=slim((ig?'':word(p+'时间')+'　')+'回复','')
  const content=node('flex:1;min-width:0',name+body(p)+gallery(p,766,17)+footer)
  return row(avatar(p,88)+content+node('width:90px;display:flex;align-items:center;flex-direction:column;gap:6px;color:'+c.muted,icon('Heart',42)+slim(word(p+'点赞'))),'padding:28px 44px 38px;align-items:flex-start;gap:24px')
 }
 const comments=ids.map(response).join('')
 let html
 if(id==='weibo'){
  const orange=s.tint?c.accent:s.night?'#ffbc56':'#c86b00'
  const head=row(avatar()+user(node('color:'+orange,by),slim('{{时间}}　来自 {{设备}}'))+node('color:'+orange+';border:2px solid currentColor;border-radius:80px;padding:10px 32px','＋ 关注'))
  const stats=spread(tools('Repeat2','转发数')+tools('MessageCircle','评论数')+tools('ThumbsUp','点赞数'),'padding:34px 82px 28px;color:'+c.muted+';border-top:'+line)
  html=top('微博正文')+node('padding:42px 42px 20px',head+body()+node('font-size:40px;color:'+c.accent+';margin-top:20px',word('话题'))+gallery('',996,12))+stats+(count?node('height:23px;background:'+c.soft,'')+repliesTitle('精选评论　'+word('评论数'))+comments:'')
 }else if(id==='moments'){
  const blue=s.tint?c.accent:s.night?'#9cb1d1':'#576b95'
  const reacts=node('background:'+c.soft+';border-radius:18px', (v.赞过?row(icon('Heart',40)+word('赞过'),'font-size:37px;color:'+blue+';padding:21px 24px;border-bottom:'+line):'')+comments)
  const main=node('flex:1;min-width:0',node('font-size:48px;color:'+blue,bold('署名'))+body()+gallery('',822,5)+node('color:'+blue+';font-size:36px',word('地点'))+spread(slim(word('时间'))+fill+slim(tools('MessageCircle','评论数',41))+node('color:'+blue+';border-radius:10px;padding:0 22px;background:'+c.soft,icon('Ellipsis',48)),'margin:24px 0 32px')+reacts)
  html=top('朋友圈',icon('Camera'))+row(image('头像',124,124,17)+main,'gap:32px;align-items:flex-start;padding:52px 51px')
 }else if(id==='x'){
  const author=row(avatar()+user(by,slim('@{{用户名}}'))+follow)
  const actions=spread(tools('MessageCircle','评论数')+fill+tools('Repeat2','转发数')+fill+tools('Heart','点赞数')+fill+icon('Bookmark',48)+icon('Share',48),'margin-top:28px;padding:32px 0 34px;font-size:34px;color:'+c.muted+';border-top:'+line)
  html=top('帖子')+node('padding:42px 45px 0',author+body()+gallery('',990)+stats+actions)+comments+dock(['House','Search','Bell','Mail'])
 }else if(id==='ig'){
  const keys=Array.from({length:amount(s)},(_,i)=>'配图'+(i+1)).filter(has)
  const paged=keys.length===2&&['第一张','第二张'].includes(v.双图显示)
  const index=v.双图显示==='第二张'?1:0
  const ring=node('padding:6px;border-radius:50%;background:linear-gradient(45deg,#ffc542,#ff2459 44%,#892fce)',node('padding:6px;border-radius:50%;background:'+c.bg,avatar('',96)))
  const nav=spread(icon('ChevronLeft',68)+node('text-align:center',slim(word('用户名'),'font-size:28px;letter-spacing:2px')+node('font-size:45px','帖子'))+icon('Camera',54),'padding:23px 42px;border-bottom:'+line)
  const head=row(ring+user(by,slim(word('地点'),'margin-top:6px;font-size:32px'))+(paged?slim((index+1)+' / 2'):'')+icon('Ellipsis',52),'padding:25px 38px;gap:25px')
  let hero=gallery('',1080,0)
  if(paged){
   const key=keys[index],w=Math.round(1080*(v[key+'大小']??100)/100)
   hero=row(image(key,w,Math.round(w/proportion(s,key)),0),'justify-content:center')
  }else if(!keys.length&&amount(s)){
   // A visible, replaceable Paperly cover, never the user's private profile photo.
   const w=Math.round(1080*(v.配图1大小??100)/100)
   const h=Math.round(w/proportion(s,'配图1')),n=Math.round(Math.min(w,h)*.44)
   hero=node('margin:auto;display:grid;place-items:center;width:'+w+'px;height:'+h+'px;background:linear-gradient(126deg,'+c.soft+','+c.bg+' 45%,'+c.line+')',image('配图1',n,n,0))
  }
  const dots=paged?row([0,1].map(i=>node('width:18px;height:18px;border-radius:50%;background:'+(i===index?c.accent:c.line),'')).join(''),'justify-content:center;gap:11px;margin-bottom:17px'):''
  const bar=dots+row(icon('Heart',65)+tools('MessageCircle','评论数',62)+icon('Send',60)+fill+icon('Bookmark',62),'position:relative;gap:32px;margin-bottom:24px')
  const caption=node('font-size:42px;line-height:1.5;margin:14px 0 21px',(v.正文?bold('署名')+'　':'')+'<span data-copy="">{{正文}}</span>')
  const activity=node('padding:30px 40px 33px',bar+node('font-size:41px',bold('点赞数')+' 次赞')+caption+(count?slim('查看全部 '+word('评论数')+' 条评论','margin-bottom:16px;font-size:38px'):'')+slim('{{时间}}','font-size:30px'))
  html=nav+head+hero+activity+(count?node('border-top:'+line,comments):'')+dock(['House','Search','SquarePlus','Clapperboard','UserRound'])
 }else if(id==='threads'){
  const toolsRow=row(tools('Heart','点赞数',56)+tools('MessageCircle','评论数',53)+tools('Repeat2','转发数',57)+icon('Send',51),'gap:42px;font-size:36px;padding:11px 0')
  const head=row(avatar('',104)+by+slim('{{时间}}')+fill+icon('Ellipsis',55))
  html=top('串文',icon('Ellipsis'))+node('padding:43px 44px 32px',head+body()+gallery('',992,36)+toolsRow+slim('{{浏览量}} 次浏览','margin-top:30px'))+(count?repliesTitle('热门回复')+comments:'')+(on?node('margin:24px 42px 40px;padding:27px 36px;border-radius:80px;background:'+c.soft,row(slim('回复 '+word('署名')+'…')+fill+icon('Camera',50)+icon('Image',47))):'')
 }else{
  const followRed=node('color:#ff3655;border:3px solid #ff3655;padding:10px 39px;font-size:37px;border-radius:80px;flex:none','关注')
  const head=row(icon('ChevronLeft',68)+avatar('',97)+user(by,'')+followRed+icon('Share',56),'padding:26px 36px')
  const title=v.笔记标题?node('font-size:55px;line-height:1.35',word('笔记标题')):''
  const text=node('padding:40px 44px',title+body()+node('font-size:40px;color:'+(s.night?'#99b5db':'#38577d'),word('话题'))+slim('{{时间}}　{{地点}}','margin-top:29px'))
  const bar=row((on?node('flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:22px 36px;background:'+c.soft+';border-radius:70px;color:'+c.muted,icon('PenLine',37)+' 说点什么…'):fill)+tools('Heart','点赞数',60)+tools('Star','收藏数',58)+tools('MessageCircle','评论数',57),'padding:30px 40px;gap:33px;font-size:36px;border-top:'+line)
  html=head+gallery('',1080,0)+text+(count?repliesTitle('共 '+word('评论数')+' 条评论')+comments:'')+bar
 }
 return [networks[id][0],c.bg,c.fg,node('font-size:40px;line-height:1.35',html)]
}
