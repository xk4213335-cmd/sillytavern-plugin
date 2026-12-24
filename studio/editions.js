import {cloud,cloudSeeds,composeCloud} from './cloud.js?v=23'
import {mono,monoSeeds,composeMono} from './mono.js?v=23'
import {pages,pageSeeds,composePage} from './pages.js?v=23'
import {prints,printSeeds,printInk,composePrint} from './prints.js?v=23'
import {archive,archiveSeeds,composeArchive} from './archive.js?v=23'
import {screens,screenSeeds,composeScreen} from './screens.js?v=20'
import {screen as interfacePage} from './interfaces.js?v=16'
import {editionRatio} from './aspects.js?v=20'
import {lounge,loungeSeeds,loungePage} from './lounge.js?v=16'
import {issues,issueColors,issueSeeds,composeIssue} from './issues.js?v=16'
import {collection,moreSeeds,paperColors,composeEdition} from './collection.js?v=16'
import {commentsOn,illustrate} from './paper.js?v=23'
// title, subheading, Lucide mark, group, editable keys and image aspect ratios
export const editions={
 ...cloud,...mono,...pages,...prints,...archive,...screens,...lounge,...issues,...collection,
 magazine:['杂志内页','经典版 · 横幅 / 副标题 / 标题','BookOpen','杂志',['刊名','期号','标题','副标题','正文','署名','页码'],{插图:1.64}],
 wx:['微信聊天','WeChat · 对话','MessageCircle','聊天',['对方昵称','聊天时间'],{头像:1,对方头像:1}],
 qq:['QQ 聊天','QQ · 对话','MessagesSquare','聊天',['对方昵称','在线状态','聊天时间'],{头像:1,对方头像:1}],
 youtube:['YouTube 视频','YouTube · 视频详情','Play','图文',['视频标题','浏览量','时间','署名','订阅人数','点赞数','评论数','正文','精选评论'],{视频封面:16/9,头像:1,留言头像:1}],
 icity:['iCity 日记','iCity · 生活片段','CloudSun','图文',['日记名','署名','用户名','标题','正文','地点','天气','日期','星期','日记时间','第二条昵称','第二条账号','第二条正文'],{头像:1,日记配图:1.46,对方头像:1,第二条配图:1.46}],
 garnet:['绯红书摘','摘录 · 竖排旁注','Quote','文字',['标题','章节','正文','出处','英文出处','旁注'],{}],
 newsprint:['靛蓝扉页','纸感 · 大字引题','Newspaper','文字',['标题','章节','正文','补记','页脚'],{}],
 verse:['蓝墨双语','诗行 · 双语对照','Languages','文字',['章节','标题','正文','译文','出处'],{}],
 novel:['小说章节','长文 · 章节排版','BookText','文字',['书名','章节','标题','正文','页码'],{}]
}
export const isChat=s=>['wx','qq','glass','sms'].includes(s.id)
export const extra=s=>Object.hasOwn(editions,s.id)
export const inkPaper={
 ...printInk,leaf:['#fffefa','#232322'],...paperColors,...issueColors,music:['#846957','#ffffff'],glass:['#c1ccdd','#171a24'],
 garnet:['#ffffff','#aa263c'],newsprint:['#f6f6f3','#44557d'],verse:['#ffffff','#123cac'],novel:['#faf9f6','#25262a'],magazine:['#fcfbf8','#202021'],wx:['#ededed','#181818'],qq:['#f2f5fa','#1b2131']
}
export const seeds={
 ...cloudSeeds,...monoSeeds,...pageSeeds,...printSeeds,...archiveSeeds,...screenSeeds,...moreSeeds,...loungeSeeds,...issueSeeds,
 刊名:'Sunday Journal',期号:'VOL. 08    /    SUMMER',标题:'',副标题:'',页码:'024',对方昵称:'小满',在线状态:'手机在线',聊天时间:'今天 17:20',等级:'Lv. 8',歌单名:'我喜欢的音乐',曲目:'',视频标题:'日常影像｜把夏天留在这一帧里',订阅人数:'1.2 万',精选评论:'画面里的风好像也吹到了这里。',日期:'2026 / 07 / 19',星期:'星期日',天气:'晴，微风',章节:'',出处:'',英文出处:'',旁注:'',补记:'',页脚:'p a p e r l y',作者名:'佚名',译文:'',书名:'夏日来信',对话2:'后来呢？',对话3:'后来，我们一起去看了海。',方向1:'left',方向2:'right',方向3:'left'
}
export const chatIds=s=>s.messages??[1,2,3]
export const lineKey=n=>n===1?'正文':'对话'+n
const word=k=>'{{'+k+'}}'
const d=(style,inside)=>'<div style="'+style+'">'+inside+'</div>'
const row=(body,css='')=>d('display:flex;align-items:center;gap:23px;'+css,body)
const fill='<div style="flex:1"></div>'
const glyph=(key,n=53)=>lucide.createElement(lucide.icons[key],{width:n,height:n,'stroke-width':1.8,style:'flex:none'}).outerHTML
const image=(key,w,h,r=0)=>'<img src="'+word(key)+'" data-photo="'+key+'" data-radius="'+r+'" style="display:block;flex:none;width:'+w+'px;height:'+h+'px;border-radius:'+r+'px">'
const span=k=>'<span data-copy="">'+word(k)+'</span>'
export function edition(s,c,has){
 const img=(key,w,h,r=0)=>{
  const aspect=editionRatio(s,key)
  return image(key,w,aspect?Math.max(1,Math.round(w/aspect)):h,r)
 }
 const {id,values:v}=s
 const {fg,bg,muted,line,soft,accent}=c
 const light=!s.night
 const hair='2px solid '+line
 const small=(str,css='')=>d('font-size:32px;color:'+muted+';line-height:1.6;'+css,str)
 const big=(str,px=62,css='')=>d('font-size:'+px+'px;line-height:1.3;'+css,str)
 const optional=(key,css,html=word(key))=>v[key]?d(css,html):''
 const text=(size,css='')=>d('font-size:'+size+'px;line-height:'+(s.leading??1.82)+';text-align:'+(s.align||'left')+';'+css,span('正文'))
 const chapter=optional('章节','font-size:35px;letter-spacing:6px;margin-bottom:24px')
 const title=optional('标题','font-size:60px;line-height:1.4;margin-bottom:50px')
 const divider=d('height:2px;background:currentColor;opacity:.5;margin:52px 0','')
 const fixed=(css,html)=>d('display:flex;flex-direction:column;justify-content:center;min-height:'+(s.auto?1380:s.height)+'px;'+css,html)
 const foot=optional('出处','text-align:right;font-size:42px;margin-top:76px')
 const avatar=(key='头像',size=104)=>img(key,size,size,size/2)
 let html
 if(cloud[id])html=composeCloud(s,c,has,{d,row,fill,glyph,img,text,word,span})
 else if(mono[id])html=composeMono(s,c,has,{d,row,fill,glyph,img,text,word,span})
 else if(pages[id])html=composePage(s,c,has,{d,row,fill,glyph,img,text,word,span})
 else if(prints[id])html=composePrint(s,c,has,{d,row,fill,glyph,img,text,word,span})
 else if(archive[id])html=composeArchive(s,c,has,{d,row,fill,glyph,img,text,word,span})
 else if(screens[id])html=composeScreen(s,c,has,{d,row,fill,glyph,img,text,word})
 else if(['wiki','press','letter','icity'].includes(id))html=interfacePage(s,c,has,{d,row,fill,glyph,img,text,word,span})
 else if(lounge[id])html=loungePage(s,c,has,{d,row,fill,glyph,img,text,word,span,chatIds,lineKey})
 else if(issues[id])html=composeIssue(s,c,has,{d,row,fill,glyph,img,text,word})
 else if(collection[id])html=composeEdition(s,c,has,{d,row,fill,big,small,glyph,img,text,word})
 else if(id==='garnet'){
  const side=optional('旁注','position:absolute;right:15px;top:24px;writing-mode:vertical-rl;letter-spacing:4px;font-size:30px;line-height:1.4')
  html=fixed('padding:158px 117px 132px 98px;position:relative',side+chapter+title+text(54,'')+foot+optional('英文出处','text-align:right;font-size:34px;margin-top:12px'))
 }else if(id==='newsprint'){
  const grain='background-image:radial-gradient(circle at 50% 50%,rgba(80,87,111,.11) .7px,transparent 1.5px);background-size:5px 7px;'
  const lead=optional('标题','font-size:124px;line-height:1.32;letter-spacing:3px;margin-bottom:46px','“'+word('标题')+'”')
  html=fixed(grain+'padding:120px 55px 74px;justify-content:space-between',d('',chapter+lead+text(45)+optional('补记','font-size:27px;line-height:1.8;margin-top:50px;opacity:.88'))+row(d('letter-spacing:15px;font-size:28px',word('页脚'))+d('flex:1;height:2px;background:currentColor',''),'margin-top:100px'))
 }else if(id==='verse'){
  html=fixed('padding:160px 125px',chapter+title+text(76,'line-height:'+(s.leading??1.53)+';')+optional('译文','font-size:35px;line-height:1.65;margin-top:120px',span('译文'))+foot)
 }else if(id==='novel'){
  html=fixed('padding:85px 103px;justify-content:space-between',d('',row(d('letter-spacing:5px;font-size:31px',word('书名'))+fill+word('页码'))+divider+d('text-align:center;margin:90px 0 76px',chapter+title)+text(44,'line-height:'+(s.leading??2.05)+';text-indent:2em;'))+d('text-align:center;margin-top:80px;opacity:.65','✦'))
 }else if(id==='magazine'){
  const hero=has('插图')?img('插图',940,573):''
  html=d('padding:65px 70px 68px',row(big(word('刊名'),62,'letter-spacing:-2px')+fill+small(word('期号'),'font-size:24px;letter-spacing:3px;max-width:33%;text-align:right'),'padding-bottom:24px;margin-bottom:30px;border-bottom:4px solid currentColor')+hero+optional('副标题','font-size:36px;line-height:1.4;margin:48px 0 18px;color:'+accent)+(v.标题?big(word('标题'),78,'margin-bottom:38px;letter-spacing:2px'):'')+text(40)+row(small('文 / '+word('署名'))+fill+big(word('页码'),32),'margin-top:65px;padding-top:20px;border-top:'+hair))
 }else if(isChat(s)){
  const wx=id==='wx'
  const head=wx?row(glyph('ChevronLeft',66)+fill+big(word('对方昵称'),51)+fill+glyph('Ellipsis',58),'padding:40px 36px;border-bottom:'+hair):row(glyph('ChevronLeft',66)+d('flex:1',big(word('对方昵称'),47)+small('● '+word('在线状态')))+glyph('Phone',51)+glyph('Menu',58),'padding:29px 40px;background:'+soft)
  const messages=chatIds(s).map(n=>{
   const self=v['方向'+n]==='right'
   const face=img(self?'头像':'对方头像',111,111,wx?15:56)
   const color=self?(s.tint?accent:wx?'#95ec69':'#0099ff'):(light?'#ffffff':soft)
   const ink=self?(s.tint?bg:wx?'#121412':'#fff'):(light?'#202024':fg)
   const tail=wx?d('position:absolute;top:39px;'+(self?'right':'left')+':-10px;width:24px;height:24px;transform:rotate(45deg);background:'+color,''):''
   const photo='消息图片'+n
   const bubble=has(photo)?img(photo,480,360,26):d('position:relative;max-width:715px;padding:27px 35px;border-radius:'+(wx?17:48)+'px;background:'+color+';color:'+ink+';font-size:46px;line-height:1.5',tail+span(lineKey(n)))
   return optional('消息时间'+n,'text-align:center;margin-bottom:32px;font-size:32px;color:'+muted)+row(face+bubble,'align-items:flex-start;gap:33px;margin-bottom:58px;flex-direction:'+(self?'row-reverse':'row'))
  }).join('')
  const input=row(glyph(wx?'AudioLines':'Mic',63)+d('height:97px;flex:1;background:'+(light?'white':bg)+';border-radius:'+(wx?18:50)+'px','')+glyph('Smile',66)+glyph('CirclePlus',66),'padding:27px 37px 44px;background:'+soft+';border-top:'+hair)
  html=d('display:flex;flex-direction:column;min-height:'+(s.auto?1300:s.height)+'px',head+small(word('聊天时间'),'text-align:center;margin:44px 0')+d('padding:0 37px;flex:1',messages)+input)
 }else if(id==='youtube'){
  const screen=has('视频封面')?img('视频封面',1080,608):d('height:608px;display:grid;place-items:center;background:'+soft,d('background:#f03;color:white;border-radius:38px;padding:21px 61px',glyph('Play',88)))
  const buttons=row(d('padding:18px 35px;border-radius:80px;background:'+soft,row(glyph('ThumbsUp',42)+word('点赞数')+'　│ '+glyph('ThumbsDown',42)))+row(glyph('MessageCircle',45)+word('评论数'),'gap:12px')+row(glyph('Share2',43)+'分享')+row(glyph('Download',43)+'下载'),'justify-content:space-between;font-size:38px;margin:40px 0')
  html=screen+d('padding:40px',big(word('视频标题'),55)+small(word('浏览量')+' 次观看　'+word('时间'),'margin-top:14px')+row(avatar()+d('flex:1',big(word('署名'),42)+small(word('订阅人数')+' 位订阅者'))+d('background:'+fg+';color:'+bg+';border-radius:70px;padding:20px 48px','订阅'),'margin:48px 0')+buttons+text(39)+(commentsOn(s)?d('padding:36px;background:'+soft+';border-radius:30px;margin-top:42px',big('评论　'+word('评论数'),41)+row(avatar('留言头像',76)+word('精选评论'),'margin-top:25px')):'') )
 }
 return [editions[id][0],bg,fg,illustrate(s,html)]
}
