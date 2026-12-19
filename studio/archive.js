import {mix} from './colors.js?v=16'
import {parseRatio} from './aspects.js?v=20'
import {commentsOn} from './paper.js?v=21'
import {replies,prefix} from './discussions.js?v=21'

export const archive={
 deleted:['最近删除','Recently Deleted · 相册','Trash2','界面',['相册名','相册日期','标题','照片信息','剩余天数','正文'],{缩略图:1,详情照片:1.6}],
 overview:['AI 搜索摘要','Google · AI Overview / 小红书','Search','界面',['搜索词','结果数量','摘要栏名','正文','笔记外框','署名','外层标题','笔记说明','笔记话题','点赞数','收藏数','笔记评论'],{摘要配图:1.78,头像:1}],
 leaf:['透印书页','纸张纤维 · 背页透印 / 长文','BookOpen','文字',['标题','署名','题记','题记出处','章节号','正文','语音角标'],{}],
 reviews:['地图评价','Google Maps · 地点评价','MapPin','界面',['店名','筛选词','署名','评价身份','星级','评价时间','正文','点赞数','评论数'],{头像:1,评价照片:1.82,第二张照片:1.82}],
 weverse:['Weverse 帖子','Weverse · 艺人回复','MessagesSquare','社交',['社区名','署名','发帖日期','原文语言','正文','点赞数','评论数','商店横幅','横幅标题','横幅说明'],{头像:1,帖子图片:1.6,商店配图:3.58}],
 recorder:['语音备忘录','Voice Memos · 录音转写','AudioLines','界面',['录音名称','录音日期','录音进度','录音时长','署名','正文'],{头像:1,录音附件:1.86}],
 kindle:['Kindle 批注','Kindle · 阅读标注','BookMarked','界面',['书名','作者名','标注位置','阅读进度','正文','我的批注','标注日期'],{书籍封面:.68,书摘配图:1.72}],
 naver:['NAVER 博客','네이버 블로그 · 韩系博客','NotebookText','社交',['博客名','栏目名','标题','署名','博客日期','正文','文章标签','点赞数','评论数'],{头像:1,文章头图:1.77,文末配图:1.25}],
 pinboard:['Pinterest 图钉','Pinterest · 灵感收藏','Pin','社交',['画板名','标题','署名','粉丝数','正文','点赞数','评论数'],{灵感图片:.84,头像:1,细节照片:1.6}]
}
export const archiveSeeds={
 相册名:'Recently Deleted',相册日期:'Saturday, Dec 19',照片信息:'Photo · Just now',剩余天数:'29',
 搜索词:'Love',结果数量:'About 1,280,000 results (0.42 seconds)',摘要栏名:'AI Overview',笔记外框:false,外层标题:'',笔记说明:'',笔记话题:'',笔记评论:'11',
 题记:'',题记出处:'',章节号:'1',语音角标:true,
 店名:'',筛选词:'环境 32 / 服务 26 / 甜品 19 / 排队 15',评价身份:'1 条评价',星级:'5',评价时间:'2 个月前',
 社区名:'前往社区',发帖日期:'09. 22. 21:55',原文语言:'한국어',商店横幅:true,横幅标题:'Weverse Shop',横幅说明:'Official Store',
 评论weverse1昵称:'Artist',评论weverse1时间:'09. 22. 21:58',评论weverse1点赞:'10K+',评论weverse1回复数:'1.2K',
 录音名称:'新录音',录音日期:'12月19日  23:16',录音进度:'00:27',录音时长:'01:42',
 标注位置:'位置 128–132',阅读进度:'38%',我的批注:'',标注日期:'12月19日',
 博客名:'My Archive',栏目名:'일상 기록',博客日期:'12. 19.  21:17',文章标签:'',画板名:'Moodboard'
}
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const clock=t=>{
 const m=/^(\d+):([0-5]\d)$/.exec(t)
 return m?Number(m[1])*60+Number(m[2]):NaN
}
const clamp=(n,max)=>Math.min(max,Math.max(0,Number(n)||0))

export function composeArchive(s,c,has,{d,row,fill,glyph:g,img,text,word:w}){
 const {id,values:v,night}=s
 const {bg,fg}=c
 const accent=(day,dark=day)=>s.tint?c.accent:night?dark:day
 const gray=mix(fg,bg,.44),pale=mix(fg,bg,.89),sub=mix(bg,fg,night?.13:.054)
 const rule='2px solid '+pale
 const font=(n,content,style='')=>d('font-size:'+n+'px;line-height:1.38;'+style,content)
 const quiet=(str,css='')=>font(33,str,'color:'+gray+';'+css)
 const field=(key,n,style='')=>v[key]?font(n,w(key),style):''
 const body=(n=41,css='')=>v.正文?text(n,css):''
 const flex=html=>d('flex:1;min-width:0',html)
 const line=(a,b,css='')=>row(a+fill+b,css)
 const circle=(icon,n=78,color=sub)=>d('display:grid;place-items:center;width:'+n+'px;height:'+n+'px;flex:none;background:'+color+';border-radius:50%',g(icon,Math.round(.54*n)))
 const chip=(inside,css='')=>row(inside,'border-radius:65px;gap:13px;padding:16px 31px;background:'+sub+';font-size:33px;'+css)
 const pad=(inside,style='')=>d('padding:36px 44px;'+style,inside)
 const card=(inside,style='')=>d('padding:45px 48px;background:'+mix(bg,fg,night?.105:0)+';border-radius:68px;box-shadow:0 4px 36px #0a101613;'+style,inside)
 const picture=(k,width,r=26,css='margin-top:28px')=>has(k)?d(css,img(k,width,Math.round(width/archive[id][5][k]),r)):''
 const face=(width=88,k='头像')=>d('background:#f7f7f8;border-radius:50%;flex:none',img(k,width,width,width/2))
 const user=(note,n=85)=>row(face(n)+flex(font(38,w('署名'))+quiet(note))+g('Ellipsis',44))
 const actions=(color=gray)=>row(g('Heart',41)+w('点赞数')+g('MessageCircle',41)+w('评论数')+fill+g('Share',43),'font-size:34px;gap:17px;color:'+color)
 const stars=(k)=>d('position:relative;width:max-content;white-space:nowrap;color:'+pale+';font-size:40px','★★★★★'+d('position:absolute;inset:0;overflow:hidden;color:'+accent('#eaa931','#f6c661')+';width:'+clamp(v[k]??5,5)*20+'%','★★★★★'))
 const labels=(items,current,color=fg)=>row(items.map((item,i)=>font(34,item,'padding:22px 0;color:'+(i===current?color:gray)+';border-bottom:7px solid '+(i===current?color:'transparent'))).join(''),'gap:15px;justify-content:space-between;border-bottom:'+rule)
 const repliesHTML=()=>commentsOn(s)?replies(s).map(n=>{
  const p=prefix(n,s)
  const artWidth=id==='weverse'?841:id==='reviews'?976:878
  const keys=[1,2].slice(0,v[p+'配图数量']||0).map(i=>p+'配图'+i).filter(has)
  const photos=keys.length?row(keys.map(k=>{
   const width=Math.floor((artWidth-14*(keys.length-1))/keys.length*(v[k+'大小']??100)/100)
   return img(k,width,Math.round(width/(parseRatio(v[k+'比例'])||4/3)),23)
  }).join(''),'margin:23px 0;gap:14px;justify-content:center'):''
  const comment=field(p+'发言',39,'margin-top:14px;line-height:1.58')+photos
  const who=w(p+'昵称'),at=w(p+'时间'),heart=g('Heart',39)+w(p+'点赞')
  if(id==='reviews')return d('padding:40px 52px;border-top:'+rule,row(face(86,p+'头像')+flex(font(39,who)+quiet('本地向导'))+g('Ellipsis',43))+row(stars(p+'星级')+quiet(at),'margin:18px 0')+comment+row(heart,'margin-top:24px;font-size:34px'))
  if(id==='weverse'){
   const name=row(font(38,who)+d('color:'+accent('#00abb3','#69e0e6'),g('BadgeCheck',35))+quiet(at)+fill+g('EllipsisVertical',39),'gap:15px')
   const footer=row(heart+g('MessageCircle',39)+w(p+'回复数'),'gap:17px;margin-top:20px;font-size:35px')
   return row(face(94,p+'头像')+flex(d('border:'+rule+';padding:32px;border-radius:43px',name+comment+field(p+'翻译',36,'margin-top:16px;line-height:1.5;color:'+gray)+footer)),'margin:20px 40px 36px;align-items:flex-start;gap:16px')
  }
  return row(face(74,p+'头像')+flex(row(font(34,who)+quiet(at)+fill+g('Ellipsis',36))+comment+row(heart+quiet('Reply'),'margin-top:18px;color:'+gray+';font-size:32px')),'margin:0 46px;padding:34px 0;border-top:'+rule+';align-items:flex-start')
 }).join(''):''
 if(id==='deleted'){
  const top=row(circle('ChevronLeft',92,pale)+flex(font(47,w('相册名'))+quiet(w('相册日期')))+chip('Select','padding:22px 39px;background:'+pale),'text-align:center;margin-bottom:52px')
  const thumb=has('缩略图')?img('缩略图',155,155,34):d('display:grid;place-items:center;width:155px;height:155px;background:'+sub+';border-radius:34px;color:'+gray,g('Image',72))
  const meta=row(thumb+flex(field('标题',47)+quiet(w('照片信息')))+chip(w('剩余天数')+' days','color:'+gray),'gap:28px')
  const story=card(meta+body(41,'margin-top:36px;padding-top:37px;border-top:'+rule+';line-height:'+(s.leading??1.72))+picture('详情照片',906,32))
  const days=clamp(v.剩余天数,99999)
  const faded=times(Math.max(0,Math.min(3,Math.ceil(days)-1)),i=>card(row(d('background:'+pale+';width:120px;height:120px;border-radius:29px','')+flex(d('height:22px;border-radius:22px;width:48%;background:'+pale,'')+d('height:18px;margin-top:18px;border-radius:22px;width:29%;background:'+pale,''))+quiet((Math.ceil(days)-1-i)+' days'),'gap:31px'),'padding:30px 44px;margin-top:28px;opacity:'+(0.57-i*.19)))
  return d('background:'+mix(bg,fg,night?.036:.032)+';padding:52px 39px 62px',top+quiet('DAYS REMAINING','margin:0 17px 29px;font-size:28px;letter-spacing:7px')+story+faded)
 }
 if(id==='overview'){
  const bar=row(g('Search',48)+flex(font(45,w('搜索词')))+g('CircleX',43)+d('height:48px;border-left:'+rule,'')+g('Mic',45),'padding:40px 46px;background:'+mix(bg,fg,night?.12:0)+';border-radius:80px;box-shadow:0 2px 25px #0001;gap:26px')
  const tabs=labels(['All','Images','News','Videos','More'],0)
  const result=card(row(g('Sparkles',42)+font(39,w('摘要栏名')),'color:'+gray)+body(42,'margin-top:41px')+picture('摘要配图',904,26)+line(quiet('Show more'),g('ChevronDown',39),'margin-top:38px;border-top:'+rule+';padding-top:28px;color:'+gray))
  const page=d('padding:45px 40px 54px;background:'+mix(bg,fg,night?.03:.033),bar+d('margin:28px 16px 38px',tabs+quiet(w('结果数量'),'margin-top:31px'))+result)
  if(!v.笔记外框)return page
  const rail=pad(row(g('ChevronLeft')+face(89)+flex(font(38,w('署名')))+chip('关注','border:2px solid currentColor;background:none;color:#ed4861')+g('Share',49)))
  const under=pad(row(times(5,i=>d('width:15px;height:15px;border-radius:50%;background:'+(i?pale:'#ea465b'),'')),'justify-content:center;gap:12px;margin-bottom:36px')+field('外层标题',46)+field('笔记说明',40,'line-height:1.62;margin-top:23px')+field('笔记话题',36,'color:'+accent('#385476','#abc7fc')+';margin-top:22px'))
  return rail+page+under+pad(row(chip(g('PenLine',33)+'说点什么…','color:'+gray)+fill+g('Heart',49)+w('点赞数')+g('Star',48)+w('收藏数')+g('MessageCircle',45)+w('笔记评论'),'font-size:34px;gap:16px'),'border-top:'+rule)
 }
 if(id==='leaf'){
  const title=field('标题',91,'letter-spacing:4px;margin-bottom:25px')
  const by=v.署名?font(31,'by: '+w('署名'),'margin:0 0 48px 9px'):''
  const quote=v.题记||v.题记出处?font(32,w('题记')+(v.题记出处?'　—— '+w('题记出处'):''),'text-align:center;line-height:1.8;margin:42px 28px 0')+d('width:64px;height:2px;border-top:2px solid currentColor;margin:61px auto',''):''
  const sound=v.语音角标?d('position:absolute;bottom:22px;right:22px;opacity:.54;color:'+bg,circle('Volume2',70,fg)):''
  return d('position:relative;padding:117px 76px 106px;min-height:1440px',title+by+quote+field('章节号',36,'margin:52px 0 46px 2em')+text(34,'line-height:'+(s.leading??1.78)+';letter-spacing:inherit')+sound)
 }
 if(id==='reviews'){
  const green=accent('#126d79','#88dfeb'),aqua=mix(bg,green,.17)
  const head=row(flex(font(48,v.店名?w('店名'):'地点详情'))+circle('Bookmark')+circle('Share')+circle('X'),'padding:29px 43px 18px')
  const tabs=labels(['概览','菜单','评价','照片','商家一览','最新动态'],2,green)
  const filters=String(v.筛选词||'').split('/').filter(a=>a.trim()).map(a=>{
   const el=document.createElement('span');el.dataset.field='筛选词';el.textContent=a.trim()
   return chip(el.outerHTML.replaceAll('{','&#123;'),'border-radius:19px;font-size:30px;padding:16px 21px')
  }).join('')
  const tools=row(filters+font(30,'更多过滤条件','color:'+green),'flex-wrap:wrap;gap:15px;padding:26px 0')
  const info=user(w('评价身份'))+row(stars('星级')+quiet(w('评价时间')),'margin-top:26px')+body(38,'margin-top:19px;line-height:'+(s.leading??1.56))
  const pictures=picture('评价照片',976,47)+picture('第二张照片',976,47)
  const actionsBar=row(circle('Navigation',94,green)+['Phone','Bookmark','Share2','Globe'].map((k,i)=>chip(d('color:'+green,g(k,39))+['致电','保存','分享','网站'][i],'color:'+green+';background:'+aqua+';padding:20px 30px')).join(''),'justify-content:space-between;gap:10px;color:'+bg)
  return head+d('padding:0 44px;border-bottom:'+rule,tabs+tools)+d('padding:40px 52px',info+pictures+d('margin-top:36px',actions()))+repliesHTML()+pad(actionsBar,'border-top:'+rule+';padding:25px 30px')
 }
 if(id==='weverse'){
  const header=row(g('ChevronLeft',60)+flex(font(48,'帖子')+quiet(w('社区名')+' 〉'))+g('Share',54),'text-align:center;padding:35px 41px 9px')
  const main=pad(user(w('发帖日期'))+quiet('查看原文 ('+w('原文语言')+')','margin:44px 0 0;text-decoration:underline')+body(43,'margin-top:35px')+picture('帖子图片',992,32)+d('margin:44px 0 16px',actions()))
  const ad=has('商店配图')?img('商店配图',1080,302):row(flex(field('横幅标题',54)+field('横幅说明',38,'opacity:.8;margin-top:13px'))+d('padding:40px;border-radius:46px;background:linear-gradient(134deg,#52efe6,#04b1cf);box-shadow:inset 5px 6px 12px #fff6',g('ShoppingBag',85)),'background:linear-gradient(145deg,#07bbc5,#082676 90%);padding:64px 60px;color:white')
  const list=commentsOn(s)&&replies(s).length?d('border-top:22px solid '+sub+';margin-top:53px',pad(line(font(43,'艺人的评论 '+replies(s).length),g('ListFilter',42)),'border-bottom:'+rule)+repliesHTML()):''
  return header+main+(v.商店横幅?ad:'')+list
 }
 if(id==='recorder'){
  const red=accent('#c73240','#ff6974')
  const duration=clock(v.录音时长),elapsed=clock(v.录音进度)
  const t=duration>0&&Number.isFinite(elapsed)?clamp(elapsed/duration,1):.35
  const head=line(row(g('ChevronLeft',50)+'所有录音','font-size:36px'),row(g('Share',45)+circle('Ellipsis',74),'gap:33px'))
  const header=d('text-align:center;margin:58px 0 46px',field('录音名称',62)+quiet(w('录音日期'),'margin-top:12px'))
  const waves=times(136,i=>{
   const x=i*7.3+3
   const h=9+Math.abs(Math.sin(i*1.7)*Math.cos(i*.44)*Math.sin(i*.128+.27))*266
   return '<rect x="'+x+'" y="'+(157-h/2)+'" width="4.8" height="'+h+'" rx="2.4" fill="'+(i/136<=t?fg:pale)+'"/>'
  })
  const ticks=times(81,i=>'<path d="M'+(i*12.3+4)+' 310v'+(i%10===0?21:9)+'" stroke="'+gray+'" stroke-width="2"/>')
  const inkHead='<path d="M'+(t*968+12)+' 12V333" stroke="'+red+'" stroke-width="4"/><circle cx="'+(t*968+12)+'" cy="12" r="11" fill="'+red+'"/>'
  const waveform='<svg xmlns="http://www.w3.org/2000/svg" width="992" height="336" viewBox="0 0 992 336">'+waves+ticks+inkHead+'</svg>'
  const counters=line(font(31,w('录音进度'),'color:'+red),quiet(w('录音时长')))
  const keys=row(g('SlidersHorizontal',47)+g('RotateCcw',58)+circle('Play',128,sub)+g('RotateCw',58)+g('Captions',51),'justify-content:space-between;margin:31px 14px 56px')
  const transcript=card(line(row(g('AudioLines',47)+font(44,'录音转写')),g('Search',40),'padding-bottom:30px;border-bottom:'+rule)+row(face(71)+font(36,w('署名'))+fill+chip(w('录音进度'),'font-size:27px;padding:10px 23px'),'margin-top:32px')+body(41,'margin-top:24px')+picture('录音附件',896),'border-radius:43px;box-shadow:none;border:'+rule)
  const tools=line(g('Trash2',47),row(g('Bookmark',45)+g('Folder',46)+chip('完成','background:'+fg+';color:'+bg),'gap:47px'),'margin:49px 12px 10px')
  return pad(head+header+waveform+counters+keys+transcript+tools)
 }
 if(id==='kindle'){
  const tone=accent('#867654','#d8c7a4'),mark=mix(bg,tone,.24)
  const title=line(row(g('ChevronLeft',52)+font(38,'笔记本')),row(g('Search',46)+g('Share',43)+g('Ellipsis',46),'gap:36px'))
  const cover=has('书籍封面')?img('书籍封面',164,241,5):d('width:164px;height:232px;box-shadow:inset 12px 0 8px #0002,4px 6px 12px #0002;background:'+mark+';display:grid;place-items:center;border-radius:5px 12px 12px 5px',g('BookOpen',64))
  const book=row(cover+flex(field('书名',54)+field('作者名',34,'color:'+gray+';margin-top:15px')+quiet(w('阅读进度')+' 已读','margin-top:24px'))+g('ChevronRight',42),'padding:56px 0;gap:40px')
  const nav=labels(['全部','标注','笔记','书签'],1,tone)
  const menu=row(g('Highlighter',40)+font(32,w('标注位置'))+fill+g('Copy',38)+g('Ellipsis',40),'color:'+gray+';margin:49px 0 36px')
  const quote=d('padding:0 0 0 33px;border-left:6px solid '+tone,
    d('line-height:'+(s.leading??1.98)+';text-align:'+(s.align||'left')+';font-size:44px','<span style="background:'+mark+';padding:6px 2px;box-decoration-break:clone;-webkit-box-decoration-break:clone"><span data-copy="">{{正文}}</span></span>'))
  const note=row(g('PenLine',39)+font(34,'我的笔记')+fill+quiet(w('标注日期')))+field('我的批注',38,'line-height:1.68;margin-top:30px')
  const footer=line(row(g('SlidersHorizontal',42)+'筛选'),row('在书中查看'+g('ArrowUpRight',42)),'margin-top:62px;border-top:'+rule+';padding:35px 0 5px;font-size:34px')
  return d('padding:43px 55px',title+book+nav+menu+quote+picture('书摘配图',970,12)+d('padding:31px 36px;background:'+sub+';margin-top:59px;border-radius:23px',note)+footer)
 }
 if(id==='naver'){
  const green=accent('#067c4b','#63d899')
  const head=line(row(g('ChevronLeft',49)+font(43,w('博客名'))),row(g('Search',44)+g('Menu',48),'gap:38px'))
  const mast=pad(head,'border-bottom:'+rule)
  const by=row(face(79)+flex(font(36,w('署名'))+quiet(w('博客日期')))+chip(g('Plus',30)+'이웃추가','color:'+green+';background:transparent;border:2px solid '+green)+g('EllipsisVertical',39))
  const topic=row(font(33,w('栏目名'))+g('ChevronDown',29),'color:'+green+';gap:10px;margin-bottom:29px')
  const start=d('padding:54px 48px 44px',topic+field('标题',60,'line-height:1.45;margin-bottom:35px')+by)
  const prose=d('padding:0 55px',body(41,'margin:40px 0;line-height:'+(s.leading??1.95))+picture('文末配图',970,19)+field('文章标签',34,'color:'+green+';margin-top:43px'))
  const author=row(face(102)+flex(font(40,w('博客名'))+quiet(w('署名')))+circle('ArrowUpRight',77,bg),'background:'+sub+';padding:38px 41px;border-radius:28px;margin:54px 44px 36px')
  const bar=pad(row(g('Heart',44)+'공감 '+w('点赞数')+g('MessageCircle',42)+'댓글 '+w('评论数')+fill+g('Bookmark',42)+g('Share',44),'font-size:33px'),'border-top:'+rule)
  return mast+start+picture('文章头图',1080,0,'')+prose+author+bar+repliesHTML()
 }
 if(id==='pinboard'){
  const red=accent('#c50b27','#ef435c')
  const nav=row(circle('ArrowLeft',82)+flex(font(40,w('画板名'),'text-align:center'))+circle('Ellipsis',82),'padding:30px 41px')
  const photo=picture('灵感图片',1000,53,'margin:0 40px')
  const save=row(g('Heart',53)+w('点赞数')+g('MessageCircle',51)+w('评论数')+g('Share',47)+fill+chip('Save','color:white;background:'+red+';padding:25px 49px;font-size:41px'),'padding:34px 45px 23px;font-size:35px;gap:22px')
  const by=row(face(88)+flex(font(38,w('署名'))+quiet(w('粉丝数')+' followers'))+chip('Follow'))
  const copy=field('标题',52,'margin:0 0 23px')+body(40)
  const note=photo?pad(copy):d('margin:0 40px;padding:58px;background:'+sub+';border-radius:48px',line(g('Quote',57),g('Maximize2',42),'margin-bottom:62px')+copy+line(quiet(w('署名')),g('Pin',39),'margin-top:66px'))
  const bottom=pad(line(font(38,'More like this'),row(g('LayoutGrid',41)+g('SlidersHorizontal',41))),'border-top:'+rule)
  return nav+(photo?photo+save+note:note+save)+pad(by)+picture('细节照片',992,37,'margin:0 44px 36px')+repliesHTML()+bottom
 }
}
