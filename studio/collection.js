// New designs describe their geometry and editable slots only. Type belongs to the document.
const issue=['刊名','期号','标题','副标题','正文','署名','页码']
const diary=['日期','地点','标题','正文','署名']
export const collection={
 front:['刊首特写','Cover · 封面故事','BookOpenText','杂志',issue,{主视觉:1.08}],
 spread:['双页专栏','Column · 双栏特辑','Columns2','杂志',issue,{左页:0.7}],
 index:['影像目录','Index · 影像目录','GalleryHorizontal','杂志',issue,{近景:1.05,远景:1.05}],
 notes:['备忘录','Notes · 随手写','NotebookPen','界面',['日期','标题','正文'],{附件:1.5}],
 letter:['Gmail 邮件','未寄邮件 · 收件箱','Mail','界面',['标题','署名','邮箱','收件人','时间','正文','附件名'],{邮件附件:1.6,头像:1}],
 player:['正在播放','Player · 歌词','Headphones','界面',['歌名','歌手','专辑','进度','时长','正文'],{唱片:1}],
 instant:['拍立得日记','Instant · 随身相纸','Camera','INS',diary,{相片:1}],
 journal:['留白手记','Silence · 清冷留白','Flower2','INS',diary,{肖像:.8}],
 strip:['胶片连拍','Film · 两格底片','Film','INS',diary,{第一帧:1.66,第二帧:1.66}],
 ticket:['午夜票根','Ticket · 纪念票','Ticket','艺术',['片名','场次','座位','日期','正文','署名'],{剧照:1.9}],
 gallery:['展览标签','Museum · 小型个展','Frame','艺术',['展名','编号','标题','日期','署名','正文'],{展品:1.18}]
}
export const moreSeeds={邮箱:'hello@example.com',收件人:'未来的我',歌名:'听海的日子',歌手:'Sunday Club',专辑:'Somewhere in July',进度:'01:28',时长:'03:56',片名:'蓝色时刻',场次:'21:30',座位:'B  ·  08',展名:'The Quiet Room',编号:'No. 017'}
export const paperColors={
 front:['#faf8f3','#2d2a29'],spread:['#f3efe7','#302e2a'],index:['#ffffff','#1b1b1b'],
 instant:['#ebe8e3','#463c36'],journal:['#f9fafb','#384451'],strip:['#19191b','#f7f3eb'],
 ticket:['#efe4ce','#7c3325'],gallery:['#f6f3ef','#282522'],
 player:['#23232a','#f9f9ff']
}
export function composeEdition(s,c,has,ui){
 const {d,row,fill,big,small,glyph,img,text,word}=ui
 const {fg,bg,muted,accent,soft,line}=c
 const {id}=s
 const w=k=>word(k)
 const title=(size=74)=>big(w('标题'),size,'letter-spacing:1px')
 const deck=(key='副标题',size=31)=>d('font-size:'+size+'px;letter-spacing:4px;line-height:1.6',w(key))
 const rule=(margin=32)=>d('height:2px;background:currentColor;margin:'+margin+'px 0','')
 const space=n=>d('height:'+n+'px','')
 const spread=(a,b,css='')=>row(a+fill+b,'justify-content:space-between;'+css)
 const frame=(body,style='')=>d('padding:65px 62px;line-height:1.45;'+style,body)
 const art=(key,width,r=0)=>has(key)?img(key,width,Math.round(width/collection[id][5][key]),r):''
 const signature=spread(deck('署名'),deck('页码'))
 const footer=spread(deck('日期',29),deck('署名'))
 const stamp=()=>row(glyph('MapPin',33)+deck('地点',28))
 const bars=()=>d('background:repeating-linear-gradient(90deg,currentColor 0 3px,transparent 3px 9px,currentColor 9px 16px,transparent 16px 20px,currentColor 20px 21px,transparent 21px 24px);width:220px;height:65px','')
 if(id==='front')return frame(
  spread(deck('期号'),deck('页码'))+rule(16)+big(w('刊名'),129,'line-height:1.04;letter-spacing:-4px;text-align:center')+space(31)+art('主视觉',976)+space(38)+
  spread(d('flex:1',title(81)+deck()),bars())+rule()+text(42)+space(55)+deck('署名'),'padding:56px 52px')
 if(id==='spread')return frame(
  spread(big(w('刊名'),50),deck('期号'))+rule(20)+space(45)+row(
   d('width:416px;flex:none',big(w('页码'),110,'line-height:1.1')+space(33)+art('左页',416)+space(35)+deck())+
   d('min-width:0;flex:1;border-left:2px solid;padding-left:39px',title(69)+space(52)+text(38)+space(70)+deck('署名')),
   'align-items:flex-start;gap:39px'))
 if(id==='index')return frame(
  spread(big(w('刊名'),69),deck('期号'))+space(83)+title(89)+rule(24)+deck()+
  row(['近景','远景'].map((k,i)=>d('width:470px',art(k,470)+space(12)+d('font-size:26px;letter-spacing:4px','FIG. 0'+(i+1)))).join(''),'gap:16px;margin:58px 0 83px')+text(43)+rule(48)+signature,'padding:60px 62px')
 if(id==='notes')return frame(
  spread(row(glyph('ChevronLeft',62)+'备忘录'),row(glyph('Share')+glyph('CircleEllipsis')),'color:'+(s.tint?accent:s.night?'#ffce44':'#99690c')+';font-size:43px')+small(w('日期'),'text-align:center;margin:64px 0 44px')+title(64)+space(28)+text(47)+space(48)+art('附件',956,20)+fill+
  row(glyph('ListChecks')+glyph('Paperclip')+glyph('PenTool')+glyph('SquarePen'),'justify-content:space-between;padding-top:86px;color:'+accent),
  'display:flex;flex-direction:column;min-height:'+(s.auto?1330:s.height)+'px')
 if(id==='player'){
  const times=['进度','时长'].map(k=>String(s.values[k]).split(':').reduce((a,b)=>a*60+Number(b),0))
  const percent=Math.max(0,Math.min(100,100*times[0]/times[1]||0))
  return frame(spread(glyph('ChevronDown',65),deck('专辑'))+space(62)+
   (art('唱片',890,32)||d('width:760px;height:760px;background:repeating-radial-gradient(#16161a,#16161a 6px,#34343c 8px);margin:auto;border-radius:50%;display:grid;place-items:center',d('background:'+accent+';width:210px;height:210px;border-radius:50%;display:grid;place-items:center;color:'+bg,glyph('Music',80))))+
   space(65)+spread(big(w('歌名'),65),glyph('Heart',60))+deck('歌手',39)+d('margin:65px 0 14px;background:currentColor;height:8px;border-radius:12px;position:relative',d('width:26px;height:26px;position:absolute;top:-9px;left:'+percent+'%;background:currentColor;border-radius:50%',''))+spread(deck('进度',27),deck('时长',27))+
   row(glyph('Shuffle')+glyph('SkipBack',76)+glyph('CirclePause',132)+glyph('SkipForward',76)+glyph('Repeat'),'justify-content:space-between;margin:48px 0 80px')+text(46),'padding:74px 95px')
 }
 if(id==='instant'){
  const head=spread(row(glyph('Camera',54)+d('font-size:31px;letter-spacing:6px','INSTANT')) ,deck('日期',29))
  const mat=s.night?'#efeeea':'#fffefa'
  const tape=d('position:absolute;left:320px;top:-28px;width:256px;height:60px;background:repeating-linear-gradient(65deg,#b9ac977d 0 11px,#cbbda879 11px 22px);transform:rotate(-5deg)','')
  const print=has('相片')?art('相片',810):d('height:370px;display:grid;place-items:center;background:radial-gradient(ellipse at 68% 28%,#fdfaf1 0 7%,#dedace 7.5%,transparent 29%),linear-gradient(163deg,#989b9f,#e6ded3 53%,#74736d 54%,#292e32 84%);color:#f8f5ef',glyph('Scan',150))
  const instant=d('position:relative;color:#353330;background:'+mat+';padding:35px 35px 52px;margin:82px 0 70px;box-shadow:0 17px 34px #0002,0 1px 4px #0003',tape+print+space(43)+spread(stamp(),glyph('Heart',46))+(s.values.标题?space(32)+title(58):''))
  return frame(head+instant+text(41)+space(58)+spread(d('height:2px;flex:1;background:currentColor;opacity:.4',''),deck('署名')),'padding:76px 100px')
 }
 if(id==='journal')return frame(
  row(d('writing-mode:vertical-rl;font-size:30px;letter-spacing:9px;align-self:flex-start',w('日期'))+fill+art('肖像',694),'margin:35px 0 65px')+
  stamp()+space(24)+title(69)+space(54)+d('margin-left:118px;padding-left:45px;border-left:2px solid',text(43)+space(84)+deck('署名')),'padding:80px 90px')
 if(id==='strip'){
  const holes=d('height:28px;background:repeating-linear-gradient(90deg,currentColor 0 32px,transparent 32px 54px);opacity:.7','')
  return frame(spread(stamp(),deck('日期',29))+space(48)+holes+['第一帧','第二帧'].map((k,i)=>has(k)?space(24)+art(k,996)+d('font-size:26px;margin:14px 0 22px;letter-spacing:5px','▶　0'+(i+1)):'' ).join('')+space(18)+holes+space(63)+title(66)+space(40)+text(43)+space(58)+deck('署名'),'padding:65px 42px')
 }
 if(id==='ticket')return frame(
  d('border:4px solid;padding:42px',spread(deck('日期'),bars())+rule()+big(w('片名'),98)+space(46)+art('剧照',864)+space(40)+spread(deck('场次',55),deck('座位',55))+d('border-bottom:4px dashed;margin:58px 0','')+text(42)+space(52)+spread(deck('署名'),glyph('Ticket',64))),'padding:76px 62px')
 return frame(spread(big(w('展名'),52),deck('编号'))+space(100)+d('padding:46px;border:2px solid',art('展品',792)||d('height:500px;background:radial-gradient(ellipse at 30% 34%,currentColor 0 20%,transparent 20.2%),linear-gradient(132deg,transparent 50%,currentColor 50.2%)',''))+
  space(96)+title(69)+space(18)+footer+rule(35)+text(40),'padding:94px 96px')
}
