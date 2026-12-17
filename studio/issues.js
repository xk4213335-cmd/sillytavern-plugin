// Graphic systems share field bindings, never a template-selected typeface.
const col=['刊名','期号','标题','副标题','正文','署名','页码']
const piece=['标题','副标题','正文','日期','署名']
export const issues={
 douban:['豆瓣 · 观影笔记','Douban · Film','Clapperboard','界面',['署名','日期','片名','原名','年份','评分','标题','正文','有用'],{头像:1,海报:.7,剧照:1.8}],
 zhihu:['知乎 · 回答','Zhihu · Q&A','CircleHelp','界面',['问题','关注数','浏览量','署名','简介','正文','日期','赞同'],{头像:1,配图:1.6}],
 press:['日本新闻','News · 速報','Newspaper','界面',['报头','栏目','日期','标题','副标题','图注','正文','署名','时间','関連記事'],{新闻图片:1.75}],
 blog:['私人博客','Blog · Archive','PanelsTopLeft','界面',['站名','署名','日期','标签','标题','副标题','正文'],{头像:1,博客配图:1.48}],
 wiki:['维基百科','Wiki · Article','BookOpen','界面',['词条','外文名','搜索词','图注','分类','别名','所在地','摘要','标题','正文','来源'],{条目图片:1.55}],
 definition:['Google 释义','Search · Dictionary','Search','界面',['搜索词','词条','音标','词性','正文','例句','近义词','来源'],{}],
 podcast:['苹果播客','Podcasts · Episode','Podcast','界面',['节目名','署名','日期','集数','标题','时长','正文','来源'],{播客封面:1}],
 atelier:['画室札记','Atelier · 01','Palette','艺术',piece,{画稿:.78}],
 specimen:['花标档案','Specimen · 02','Flower2','艺术',piece,{标本:1,细节:1}],
 echo:['镜面余韵','Reflection · 03','Waves','艺术',piece,{上片:2.2,下片:2.2}],
 folio:['跨页特刊','Folio · Edition','BookOpenText','杂志',col,{特写:.72,局部:.9}],
 negative:['银盐画刊','Silver · Portfolio','Aperture','杂志',col,{横幅:1.68,侧影:.88}],
 interview:['人物访谈','Profile · Portrait','Contact','杂志',[...col,'引言'],{肖像:.87}]
}
export const issueColors={douban:['#fff','#20241f'],zhihu:['#fff','#17191b'],press:['#fff','#17191b'],blog:['#fcfbfa','#2f3034'],wiki:['#fff','#202122'],definition:['#fff','#202124'],podcast:['#f5f3f7','#211c25'],atelier:['#f2eee9','#583e38'],specimen:['#eef0ed','#334039'],echo:['#e6ecf3','#23354e'],folio:['#fdfbf8','#242121'],negative:['#242424','#f6f5f1'],interview:['#f5f2ed','#442e2e']}
export const issueSeeds={评分:'4',有用:'120',赞同:'256',报头:'日刊通信',栏目:'カルチャー',站名:'Archive',词性:'名词',集数:'01'}
export function composeIssue(s,c,has,u){
 const {id,values:v}=s
 const {fg,bg,muted,line,soft,accent}=c
 const {row,d,fill,glyph:g,img,text,word:w}=u
 const ink=col=>s.tint?accent:col
 const tag=(a,n=32,css='')=>d('font-size:'+n+'px;line-height:1.42;'+css,a)
 const f=(k,n,css='')=>v[k]?tag(w(k),n,css):''
 const tiny=(k,n=30)=>f(k,n,'letter-spacing:2px;opacity:.74')
 const mast=(k,n=76)=>f(k,n,'line-height:1.22;margin:24px 0')
 const gap=n=>d('height:'+n+'px','')
 const rule=(my=36,width=2,color=fg)=>d('height:'+width+'px;margin:'+my+'px 0;background:'+color,'')
 const flow=(a,b,css='')=>row(a+fill+b,css)
 const frame=(content,pad=58,css='')=>d('padding:'+pad+'px;line-height:1.5;'+css,content)
 const image=(k,n,r=0)=>has(k)?img(k,n,Math.round(n/issues[id][5][k]),r):''
 const avatar=(n=100)=>img('头像',n,n,n/2)
 const journal=flow(f('刊名',48),tiny('期号'))
 const sign=flow(tiny('署名'),tiny('页码'))
 const end=flow(tiny('日期'),tiny('署名'))
 const top=flow(g('ChevronLeft',58),row(g('Share',47)+g('Ellipsis',49),'gap:38px'),'margin-bottom:48px')
 const imageBlock=(k,n,r=0)=>has(k)?d('margin:32px 0',image(k,n,r)):''
 const body=(n=43)=>text(n)
 const logo=(word,color)=>tag(word,52,'color:'+ink(color)+';letter-spacing:2px')
 const label=(t,col=muted)=>tag(t,32,'color:'+col)
 if(id==='douban'){
  const green=ink(s.night?'#7ee195':'#168141')
  const score=Math.round(Math.min(5,Math.max(0,Number(v.评分)||0)))
  const stars=d('display:flex;gap:6px;color:#eda938',Array.from({length:5},(_,i)=>d('opacity:'+(i<score?1:.26),g('Star',40))).join(''))
  const film=row(image('海报',167,11)+d('flex:1',f('片名',48)+tiny('原名')+tiny('年份'))+g('ChevronRight',40),'background:'+soft+';border-radius:18px;padding:24px;margin:45px 0')
  return frame(flow(logo('豆瓣电影',green),row(g('Search')+g('Ellipsis')))+rule(35,2,line)+row(avatar()+d('flex:1',f('署名',44)+tiny('日期'))+stars)+film+mast('标题',62)+imageBlock('剧照',964,10)+body()+rule(48,2,line)+flow(row(g('ThumbsUp',42)+label('有用　'+w('有用'))),g('Bookmark',43)))
 }
 if(id==='zhihu'){
  const blue=ink(s.night?'#71acff':'#1663c6')
  return frame(flow(logo('知乎',blue),row(g('Search')+g('Ellipsis')))+rule(31,2,line)+mast('问题',65)+flow(label(w('关注数')+' 关注　·　'+w('浏览量')+' 浏览'),tag('＋ 关注问题',36,'color:'+blue))+rule(45,16,soft)+row(avatar(106)+d('flex:1',f('署名',44)+tiny('简介')))+imageBlock('配图',964,15)+gap(26)+body(45)+gap(52)+tiny('日期')+rule(30,2,line)+flow(row(g('Triangle',35)+' 赞同 '+w('赞同'),'border-radius:40px;color:'+blue+';padding:13px 35px;background:'+blue+'17'),row(g('Heart')+g('Star')+g('Share'),'gap:50px')))
 }
 if(id==='blog')return frame(flow(f('站名',55),row(g('Search',47)+g('Menu',47)))+rule(32,2,line)+row(avatar(84)+d('flex:1',f('署名',38)+tiny('日期',27))+tiny('标签'))+gap(48)+mast('标题',74)+tiny('副标题',35)+imageBlock('博客配图',944,16)+gap(29)+body()+rule(54,2,line)+flow(label('←　PREV'),label('NEXT　→')),68)
 if(id==='definition'){
  const hues=['#4285f4','#ea4335','#fbbc05','#4285f4','#34a853','#ea4335']
  const brand=[...'Google'].map((x,i)=>'<span style="color:'+ink(hues[i])+'">'+x+'</span>').join('')
  return frame(tag(brand,89,'text-align:center;letter-spacing:-4px')+row(g('Search',47)+d('flex:1',w('搜索词'))+g('Mic',48)+g('ScanLine',49),'padding:27px 38px;border:2px solid '+line+';border-radius:90px;box-shadow:0 5px 18px #0001;margin:48px 0')+tag('全部　　 图片　　 视频　　 新闻　　 更多',35)+rule(32,2,line)+flow(label('词典'),g('EllipsisVertical',42))+flow(mast('词条',88),g('Volume2',60))+tiny('音标',40)+rule(42,2,line)+f('词性',36,'color:'+accent+';margin-bottom:29px')+body(48)+(v.例句?f('例句',41,'color:'+muted+';margin:40px 0;border-left:5px solid '+line+';padding-left:34px'):'')+(v.近义词?tag('近义词　'+w('近义词'),37,'color:'+accent+';margin-top:48px'):'')+rule(43,2,line)+tiny('来源'))
 }
 if(id==='podcast'){
  const violet=ink(s.night?'#d58bfe':'#8833a0')
  return frame(top+d('display:flex;justify-content:center',image('播客封面',550,44)||d('width:440px;height:440px;background:linear-gradient(135deg,#dfbde9,#825395);border-radius:50px;display:grid;place-items:center;color:white',g('Podcast',217)))+d('text-align:center',mast('节目名',61)+tiny('署名',38))+gap(69)+flow(tiny('日期'),tiny('集数'))+mast('标题',59)+row(g('CirclePlay',64)+w('时长')+fill+g('Plus')+g('Ellipsis'),'color:'+violet+';margin:42px 0')+body()+rule(50,2,line)+tiny('来源'))
 }
 if(id==='atelier')return frame(flow(tag('A　 /　 01',31),tiny('日期'))+rule(25,2)+mast('标题',97)+row(d('writing-mode:vertical-rl;letter-spacing:9px',f('副标题',34))+fill+image('画稿',736),'align-items:flex-start;margin:58px 0')+d('margin-right:120px',body(44))+gap(82)+flow(g('Asterisk',67),tiny('署名')),82)
 if(id==='specimen')return frame(flow(tag('FIG. 02',33),tiny('日期'))+gap(70)+row((image('标本',630,315)||d('width:630px;height:630px;border:2px solid;border-radius:50%;display:grid;place-items:center',g('Flower2',233)))+d('width:235px',image('细节',235)+rule(21)+tiny('副标题',32)),'align-items:flex-end;justify-content:space-between')+gap(72)+mast('标题',82)+d('margin-left:103px',body(40))+rule(55,1)+tiny('署名'),84)
 if(id==='echo')return frame(flow(tiny('日期'),tag('E C H O',30))+gap(46)+image('上片',964)+gap(12)+image('下片',964)+gap(73)+mast('标题',89)+f('副标题',33,'letter-spacing:5px')+rule(43,1)+body(51)+gap(75)+f('署名',32,'text-align:right'))
 if(id==='folio')return frame(journal+rule(31)+row(image('特写',570)+d('flex:1',tag('01',117)+tiny('副标题',35)+imageBlock('局部',289)),'gap:51px;align-items:flex-end')+gap(52)+mast('标题',86)+body(43)+rule(48)+sign)
 if(id==='negative'){
  const tick=d('height:19px;background:repeating-linear-gradient(90deg,currentColor 0 2px,transparent 2px 16px);opacity:.5','')
  const tone=d('display:flex;width:268px;height:48px',Array.from({length:8},(_,i)=>d('flex:1;background:currentColor;opacity:'+(i+1)/8,'')).join(''))
  const header=flow(row(g('Aperture',59)+tag('SILVER   /   35',30,'letter-spacing:6px')),tiny('期号',28))
  const caption=flow(tag('NEG.   01 — 02',26,'letter-spacing:5px'),tone,'margin:26px 0 36px')
  const plate=has('横幅')?image('横幅',964):d('height:244px;position:relative;background:linear-gradient(125deg,#111 6%,#bdbdbd 38%,#505050 54%,#171717 78%);overflow:hidden',
   d('position:absolute;inset:-180px 190px;border-radius:50%;background:repeating-radial-gradient(circle,#080808 1px,#303030 3px,#080808 6px);box-shadow:0 3px 22px #0008;display:grid;place-items:center',d('border-radius:50%;width:220px;height:220px;background:linear-gradient(150deg,#f7f6f3,#85817b);border:7px solid #333;display:grid;place-items:center',d('background:#111;width:28px;height:28px;border-radius:50%',''))))
  const side=image('侧影',282)+tag('+' ,58,'line-height:1;margin-top:12px')+rule(22,1)+tiny('署名',30)+gap(47)+tag('N° '+w('页码'),45)
  return frame(header+rule(28,3)+mast('刊名',99)+tick+gap(15)+plate+caption+row(d('min-width:0;flex:1',mast('标题',63)+f('副标题',34,'margin-bottom:33px')+body(41))+d('width:282px;flex:none',side),'align-items:flex-start;gap:55px')+gap(48)+tick)
 }
 if(id==='interview'){
  const accent=ink(s.night?'#f2a496':'#983329')
  const banner=flow(tag('IN CONVERSATION',29,'letter-spacing:6px;color:'+accent),tiny('期号',28))
  const monogram=tag('“',245,'line-height:.87;color:'+accent+';height:120px')
  const feature=has('肖像')?row(image('肖像',540)+d('min-width:0;flex:1',monogram+mast('标题',64)+tiny('副标题',33)+gap(34)+f('署名',35)),'align-items:flex-end;gap:45px'):row(monogram+d('flex:1',mast('标题',69)+tiny('副标题')+f('署名',39)),'align-items:center;gap:42px')
  const pull=f('引言',51,'margin:48px 28px 0 116px;color:'+accent+';line-height:1.6')
  const track=d('width:74px;flex:none;text-align:center;color:'+accent,g('AudioLines',64)+d('width:2px;height:105px;margin:23px auto;background:currentColor','')+tag('01',31))
  const end=flow(tag('END   /   INTERVIEW',26,'letter-spacing:6px'),row(g('ArrowUpRight',43)+f('页码',36)))
  return frame(banner+rule(22,2)+mast('刊名',90)+gap(34)+feature+pull+rule(48,2,line)+row(track+d('flex:1;min-width:0',body(43)),'gap:42px;align-items:flex-start')+rule(45,2)+end)
 }
}
