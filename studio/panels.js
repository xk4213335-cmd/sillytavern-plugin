import {mix} from './colors.js?v=16'
import {commentsOn} from './paper.js?v=23'
import {replies,prefix} from './discussions.js?v=23'
import {parseRatio} from './aspects.js?v=20'

export const panels={
 reminder:['新建提醒','Reminders · 提醒事项','ListChecks','界面',['提醒栏名','标题','正文','列表名称'],{}],
 xchain:['推特对话串','X · 翻译提示 / 多楼回复','MessagesSquare','社交',['署名','用户名','认证','翻译提示','正文','推文时间','查看量','评论数','转发数','点赞数','收藏数'],{头像:1,推文图片:1.78}],
 translate:['翻译收藏','Translate · 双语对照','Languages','界面',['语言对','原文栏','正文','译文栏','译文','读音'],{}],
 contextmenu:['日记长按菜单','Journal · 毛玻璃操作菜单','Bookmark','界面',['正文','日记日期'],{背景图:1}],
 xdual:['推特译文双图','X · 翻译 / 并排照片','Images','社交',['署名','用户名','翻译来源','正文','译帖时间','译帖查看量'],{头像:1,首图:.89,次图:.89}],
 airdrop:['隔空投送','AirDrop · 雾面接收卡','Radio','界面',['署名','投送说明','投送文件名','文件信息','正文','拒绝按钮','接收按钮'],{头像:1,投送图片:1.4,背景图:.8}],
 calendar:['日历日程','Calendar · 一周与时间轴','Calendar','界面',['日程日期','时段起点','地点','标题','正文','日历名称','署名'],{日程照片:2.36,头像:1}]
}
export const panelSeeds={
 提醒栏名:'New Reminder',列表名称:'提醒',翻译提示:true,推文时间:'9:25 PM · Dec 22, 2026',查看量:'24K',
 评论xchain1昵称:'Guest',评论xchain1用户名:'user',评论xchain1时间:'12h',评论xchain1点赞:'22',评论xchain1回复数:'1',评论xchain1转发数:'3',
 语言对:'Korean - Chinese',原文栏:'Chinese (Mandarin, Simplified)',译文栏:'Korean',读音:'',日记日期:'Sunday, Jan 18',
 翻译来源:'英语',译帖时间:'上午12:16 · 2026年7月31日',译帖查看量:'67.2万',
 投送说明:'想与你分享一份备忘录',投送文件名:'기억의 조각',文件信息:'TXT   /   01',拒绝按钮:'拒绝',接收按钮:'接受',
 日程日期:'2026-12-19',时段起点:'17:00',日历名称:'Personal'
}
export const panelInk={
 reminder:['#f6f6f7','#0b0b0c'],translate:['#f6f6f6','#0c0c0c'],contextmenu:['#c6c6c7','#080809'],
 airdrop:['#d6d6d6','#151515'],calendar:['#fafafb','#13161b'],xchain:['#ffffff','#101921'],xdual:['#ffffff','#101921']
}
export function composePanel(s,c,has,{d,row,fill,glyph:g,img,text,word:w,span}){
 const {id,values:v,night}=s
 const bg=s.bg||c.bg,fg=s.color||c.fg
 const gray=mix(fg,bg,.49),dim=mix(fg,bg,.67),pale=mix(fg,bg,.87)
 const card=night?mix(bg,fg,.12):'#ffffff',rule='2px solid '+pale
 const f=(px,html,css='')=>d('font-size:'+px+'px;line-height:1.35;'+css,html)
 const field=(k,px,css)=>v[k]?f(px,w(k),css):''
 const flex=content=>d('flex:1;min-width:0',content)
 const face=(n,k='头像')=>img(k,n,n,n/2)
 const button=(name,n,color=fg)=>d('display:grid;place-items:center;flex:none;width:'+n+'px;height:'+n+'px;background:'+color+';color:'+card+';border-radius:50%',g(name,Math.round(n*.53)))
 const panel=(body,css='')=>d('border-radius:34px;background:'+card+';padding:40px 44px;'+css,body)
 const body=(px,css='')=>text(px,'line-height:'+(s.leading??1.43)+';'+css)
 const blue=s.tint?c.accent:night?'#4da9f3':'#1683cc'
 const glass=(night?'#222328':'#ffffff')+Math.round(255*(.60+(s.frost??17)/218)).toString(16)
 if(id==='reminder'){
  const next=g('ChevronRight',51).replace('currentColor',dim)
  const note=field('标题',39,'border-bottom:'+rule+';padding-bottom:41px;margin-bottom:20px')+
   body(39,'min-height:220px').replace('</div>','<i style="border-right:5px solid '+pale+'"></i></div>')
  return d('padding:38px 44px 54px;min-height:1070px',
   row(f(46,'Cancel','color:'+gray)+flex(f(48,w('提醒栏名'),'text-align:center'))+f(46,'Add','color:'+gray+';text-align:right;min-width:144px'),'margin-bottom:68px')+
   panel(note,'margin-bottom:44px')+panel(row('Details'+fill+next,'font-size:39px'),'margin-bottom:44px')+
   panel(row(button('List',84,dim)+'List'+fill+field('列表名称',39,'color:'+gray)+next,'font-size:39px;gap:34px'),'padding:26px 40px'))
 }
 if(id==='translate'){
  const block=(key,key2,color)=>d('color:'+color,field(key,34,'margin-bottom:13px')+
   row(flex(key2==='正文'?body(59,'line-height:'+(s.leading??1.29)):field(key2,58,'line-height:1.29'))+button('Play',74,color),'gap:50px'))
  return d('padding:68px 43px 79px;min-height:1080px',
   row(row(g('ChevronLeft',74)+'Favorites','font-size:45px;color:'+dim+';gap:2px')+flex(field('语言对',45,'text-align:center'))+d('width:245px',''),'margin:0 0 84px -35px')+
   panel(block('原文栏','正文',fg)+d('height:2px;background:'+pale+';margin:35px 0','')+block('译文栏','译文',dim)+
    row(flex(field('读音',37,'opacity:.68'))+'more','font-size:37px;color:'+dim+';margin-top:14px')+
    row(g('Expand',56)+g('Star',61).replace('fill="none"','fill="currentColor"')+g('Copy',57),'color:'+dim+';gap:67px;margin-top:77px'),'padding:56px 65px 73px'))
 }
 if(id==='contextmenu'){
  const option=(label,icon,css='')=>row(label+fill+g(icon,43),'font-size:39px;padding:25px 46px;min-height:104px;'+css)
  return d('padding:165px 43px 179px;min-height:1050px',panel(body(39,'line-height:'+(s.leading??1.28))+
   row(field('日记日期',32)+fill+g('Ellipsis',64),'margin-top:46px;border-top:'+rule+';padding-top:11px;color:'+gray),
   'padding-bottom:19px;box-shadow:0 6px 31px #0003,0 21px 80px #0001')+
   d('margin:45px auto 0;width:688px;background:'+glass+';border-radius:36px;overflow:hidden',
    option('Edit','Pencil')+option('Bookmark','Bookmark','border-top:'+rule)+option('Delete','Trash2','border-top:'+rule+';color:'+gray)))
 }
 if(id==='airdrop'){
  const hair='2px solid '+fg+'26'
  const top=row(g('Radio',42)+' NEARBY'+fill+g('LockKeyhole',30)+' 연락처만','letter-spacing:4px;font-size:26px;padding:0 12px 44px')
  const radar=d('position:relative;width:306px;height:306px;display:grid;place-items:center;margin:auto;border-radius:50%;border:'+hair+';background:repeating-radial-gradient(circle,transparent 0 35px,'+fg+'32 36px 37px)',
   d('position:absolute;top:18px;right:60px;background:currentColor;width:15px;height:15px;border-radius:50%','')+
   d('border:7px solid '+card+';border-radius:50%;box-shadow:0 9px 37px #0002',face(174))+
   d('position:absolute;bottom:45px;right:48px',button('ArrowDown',59)))
  const photo=has('投送图片')?d('margin:34px auto 0;width:740px',img('投送图片',740,529,23)):''
  const file=row(g(has('投送图片')?'Image':'FileText',40)+flex(field('投送文件名',33,'text-align:left'))+field('文件信息',25,'letter-spacing:3px;opacity:.7'),'border-bottom:'+hair+';padding-bottom:23px')
  const preview=d('margin:43px 0 0;padding:31px 34px 44px;background:'+fg+'09;border:1px solid '+fg+'19;border-radius:36px',file+photo+body(37,'margin-top:32px;text-align:'+(s.align||'left')))
  const action=(key,yes)=>flex(row(g(yes?'Check':'X',39)+field(key,37),'justify-content:center;padding:25px;border-radius:70px;'+(yes?'background:'+fg+';color:'+card:'border:'+hair)))
  return d('padding:112px 77px 96px;min-height:1340px',top+
   panel(radar+f(60,'AirDrop','margin:15px 0 11px;letter-spacing:-1px')+
    row(field('署名',36)+field('投送说明',34,'opacity:.72'),'justify-content:center;gap:12px;flex-wrap:wrap')+preview+
    row(action('拒绝按钮',false)+action('接收按钮',true),'margin-top:40px;gap:32px'),
    'padding:52px 57px;text-align:center;border-radius:68px;background:'+glass+';box-shadow:0 28px 86px #0002,inset 0 2px #ffffff66')+
   row(g('Asterisk',30)+' AIRDROP   /   공유'+fill+'01 — 01'+g('Ellipsis',45),'margin:52px 12px 0;letter-spacing:3px;font-size:25px;opacity:.7'))
 }
 if(id==='calendar'){
  const date=new Date(v.日程日期+'T12:00:00Z')
  const ok=Number.isFinite(+date),day=ok?date.getUTCDay():0
  const accent=s.tint?c.accent:night?'#ff8e80':'#d9483c'
  const week=Array.from('SMTWTFS',(letter,i)=>{
   const num=ok?new Date(+date+(i-day)*86400000).getUTCDate():'–'
   return d('text-align:center',f(24,letter,'margin-bottom:17px;color:'+gray)+
    d('width:84px;height:84px;display:grid;place-items:center;font-size:40px;border-radius:50%;'+(day===i?'background:'+accent+';color:white':''),num))
  }).join('')
  const hour=Math.max(0,Math.min(23,parseInt(v.时段起点,10)||0))
  const tick=i=>f(28,String(((hour+i+24)%24)).padStart(2,'0')+':00','color:'+gray)
  const bar=row(g('ChevronLeft',53)+field('日程日期',40)+fill+g('Calendar',47)+g('Search',48)+g('Plus',54),'color:'+accent+';gap:40px')
  const event=d('flex:1;min-width:0;border-left:9px solid '+blue+';padding:36px 40px;border-radius:16px;background:'+blue+'16',
   field('标题',50)+row(g('MapPin',34)+field('地点',31)+fill+field('时段起点',31),'margin:13px 0 34px;color:'+blue)+
   (has('日程照片')?d('margin-bottom:29px',img('日程照片',747,317,17)):'')+body(36)+
   row(face(62)+field('署名',32)+fill+g('Bell',32),'margin-top:58px'))
  return d('padding:53px 51px 62px',bar+row(week,'justify-content:space-between;margin:64px 0 33px')+
   f(34,ok?date.toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric',timeZone:'UTC'}):'','text-align:center;border-bottom:'+rule+';padding-bottom:42px')+
   row(tick(-1)+d('flex:1;height:1px;background:'+pale,''),'margin:56px 0 81px')+
   row(tick(0)+event,'align-items:flex-start;gap:38px')+row(tick(1)+d('flex:1;height:1px;background:'+pale,''),'margin:14px 0 110px')+
   row(g('Calendar',41)+field('日历名称',34)+fill+'Inbox'+g('Inbox',42),'padding-top:37px;color:'+accent+';border-top:'+rule))
 }
 const thread=id==='xchain'
 const ink=night?'#90949a':'#647684'
 const muted=(value,n=35)=>f(n,value,'color:'+ink)
 const verified=v.认证&&thread?d('color:'+blue+';display:flex',g('BadgeCheck',42).replace('fill="none"','fill="currentColor"').replace('stroke="currentColor"','stroke="'+bg+'"')):''
 const name=row(field('署名',42)+verified,'gap:8px')
 const author=row(face(114)+flex(name+muted('@'+w('用户名'),39))+
  f(35,thread?'Follow':'关注','padding:9px 36px;border-radius:70px;background:'+fg+';color:'+bg)+g('Orbit',46)+g('Ellipsis',47),'align-items:flex-start')
 const translation=thread&&!v.翻译提示?'':row(g('Languages',36)+(thread?'Show translation':muted('翻译自 '+w('翻译来源'))+'显示原文')+g('Settings',36),'font-size:35px;color:'+blue+';gap:16px;margin:36px 0 12px')
 const meta=row(muted(w(thread?'推文时间':'译帖时间')+' · ',38)+field(thread?'查看量':'译帖查看量',38)+muted(thread?'Views':'查看',38),'gap:12px;margin-top:43px;flex-wrap:wrap')
 if(!thread){
  const keys=['首图','次图'].filter(has)
  const width=keys.length===2?487:980
  const pics=keys.length?row(keys.map((k,i)=>{
   const photo=img(k,width,550,46)
   return keys.length===2?photo.replace('<img ','<img data-edge="'+(i?'right':'left')+'" '):photo
  }).join(''),'gap:6px;margin-top:48px'):''
  return d('padding:36px 50px 41px',author+translation+body(46)+row('评价此翻译：'+g('ThumbsUp',38)+g('ThumbsDown',38),'font-size:35px;color:'+ink+';margin-top:41px')+pics+meta)
 }
 const actions=p=>{
  const stat=(icon,key)=>row(g(icon,p?44:51)+w(p+key),'gap:12px;min-width:0')
  return row(stat('MessageCircle',p?'回复数':'评论数')+stat('Repeat2','转发数')+stat('Heart',p?'点赞':'点赞数')+
    (p?'':stat('Bookmark','收藏数'))+g('Share2',46),'justify-content:space-between;gap:13px;font-size:32px;color:'+ink+';margin-top:33px;'+(p?'':'padding:37px 10px 0;border-top:'+rule))
 }
 const comments=commentsOn(s)?replies(s).map(n=>{
  const p=prefix(n,s)
  const keys=[1,2].slice(0,v[p+'配图数量']||0).map(i=>p+'配图'+i).filter(has)
  const photos=keys.map(k=>{
   const width=Math.floor((keys.length===1?842:414)*(v[k+'大小']??100)/100)
   return img(k,width,Math.round(width/(parseRatio(v[k+'比例'])||4/3)),27)
  }).join('')
  const title=row(field(p+'昵称',37)+verified+muted('@'+w(p+'用户名')+' · '+w(p+'时间'))+fill+g('Ellipsis',39),'gap:12px')
  return row(d('display:flex;align-items:center;flex-direction:column;gap:12px',face(110,p+'头像')+d('flex:1;width:4px;background:'+pale,''))+
   flex(title+translation+field(p+'发言',39,'line-height:1.47')+(photos?row(photos,'gap:14px;margin-top:20px'):'')+actions(p)+d('height:39px','')),
   'padding:33px 48px 0;align-items:stretch;border-top:'+rule)
 }).join(''):''
 return d('padding:36px 48px 32px',author+translation+body(45,'line-height:'+(s.leading??1.52))+
   (has('推文图片')?d('margin-top:25px',img('推文图片',984,553,40)):'')+meta+actions('')+
   row('Relevant'+g('ChevronDown',36)+fill+'View quotes'+g('ChevronRight',36),'color:'+ink+';font-size:36px;gap:5px;margin-top:37px'))+comments
}
