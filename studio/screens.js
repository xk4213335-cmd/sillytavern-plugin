import {mix} from './colors.js?v=16'

export const screens={
 onair:['深夜电台','심야 라디오 · 韩文音乐直播','Radio','界面',['电台名','频率','播放曲目','艺人','播放时间','总时长','署名','用户名','关注数','粉丝数','正文','听众昵称','听众留言'],{电台横幅:3,黑胶唱片:1,专辑封面:1,头像:1,对方头像:1}],
 transfer:['沿线换乘','乗換案内 · 日本铁道路线','TrainFront','界面',['出发站','到达站','线路','开车时间','到达时间','途经站','票价','乘车日期','署名','正文'],{路线地图:1200/418,沿途照片:1.85,头像:1}],
 cinelog:['电影手帐','Film Diary · 英文影评','Clapperboard','界面',['影片名','上映年份','片长','导演','影片标签','电影评分','观影日期','署名','正文'],{头像:1,电影海报:2/3,电影剧照:2.35}],
 weather:['天气日记','오늘의 날씨 · 韩文天气预报','CloudSun','界面',['城市','观测日期','气温','天气状况','最高温','最低温','降水概率','风速','湿度','署名','正文'],{天气主图:1200/462,天空照片:1.8,头像:1}]
}
export const screenSeeds={
 电台名:'달빛 라디오',频率:'91.9',播放曲目:'After Midnight',艺人:'새벽의 편지',播放时间:'01:26',总时长:'03:52',听众昵称:'Guest',听众留言:'',
 出发站:'鎌倉',到达站:'江ノ島',线路:'江ノ島電鉄線',开车时间:'16:08',到达时间:'16:31',途经站:'稲村ヶ崎',票价:'260',乘车日期:'7月19日 (日)',
 影片名:'Blue Hour',上映年份:'2025',片长:'107 min',导演:'S. Moon',影片标签:'Drama  /  Romance',电影评分:'4.5',观影日期:'19 Jul 2026',
 城市:'서울',观测日期:'12월 19일 토요일',气温:'2',天气状况:'첫눈',最高温:'5',最低温:'−3',降水概率:'10%',风速:'2.3 m/s',湿度:'62%'
}
const draw=(width,height,art)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" style="display:block;width:100%;height:auto">'+art+'</svg>'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const disc=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>'
const time=str=>{
 const part=/^(\d+):([0-5]\d)$/.exec(str)
 return part?Number(part[1])*60+Number(part[2]):NaN
}

export function composeScreen(s,c,has,{d,row,fill,glyph:g,img,text,word:w}){
 const {id,values:v,night}=s
 const {bg,fg}=c
 const line=mix(fg,bg,.84),quiet=mix(fg,bg,.4),soft=mix(bg,fg,.055)
 const edge='2px solid '+line,ink=s.tint?c.accent:fg
 const frost=night?'#232427c7':'#ffffffc9'
 const glass='background:'+frost+';border:2px solid '+(night?'#ffffff22':'#ffffffdd')+';box-shadow:0 15px 42px #10121a13,inset 1px 2px 3px #ffffff1a;'
 const haze='background:radial-gradient(ellipse 25% 800px at 18% 110px,'+mix(bg,fg,.15)+',transparent),radial-gradient(ellipse 30% 780px at 86% 400px,'+mix(bg,fg,.12)+',transparent),linear-gradient('+soft+','+bg+');'
 const size=(n,content,css='')=>d('font-size:'+n+'px;line-height:1.36;'+css,content)
 const label=(content,css='')=>size(30,content,'color:'+quiet+';'+css)
 const micro=str=>size(24,str,'letter-spacing:4px')
 const body=(css='')=>v.正文?text(40,css):''
 const visible=k=>!s.hiddenArt?.[id+':'+k]
 const art=(k,width,height,r=0)=>visible(k)?img(k,width,height,r):''
 const avatar=(n,k='头像')=>d('flex:none;border-radius:50%;background:#f6f6f7',img(k,n,n,n/2))
 const circle=(icon,n=74,invert=false)=>d('width:'+n+'px;height:'+n+'px;flex:none;display:grid;place-items:center;border-radius:50%;'+(invert?'color:'+bg+';background:'+ink:'border:'+edge+';background:'+frost),g(icon,Math.round(n*.5)))
 const tag=(str,css='')=>row(str,'font-size:27px;gap:10px;padding:9px 20px;border-radius:56px;background:'+soft+';'+css)
 const tabs=names=>row(names.map((t,i)=>size(35,t,'padding:22px 4px;color:'+(i?quiet:ink)+';border-bottom:6px solid '+(i?'transparent':ink))).join(''),'justify-content:space-between;border-bottom:'+edge)
 const flex=content=>d('flex:1;min-width:0',content)
 const dots=n=>row(repeat(n,i=>d('width:13px;height:13px;border-radius:50%;background:'+(i?line:ink),'')),'gap:11px;justify-content:center')
 const byline=(sub,icon)=>row(avatar(84)+flex(size(38,w('署名'))+label(sub))+g(icon,40))
 if(id==='onair'){
  const name=row(g('Radio',38)+size(39,w('电台名'))+fill+micro('FM '+w('频率'))+g('Search',40)+g('Menu',43),'padding:7px 0 33px')
  const banner=art('电台横幅',996,332,32)
  const user=row(d('border-radius:50%;padding:9px;background:'+bg,avatar(164))+fill+circle('Ellipsis')+circle('Mail')+circle('Bell')+tag('Follow','color:'+bg+';background:'+ink+';padding:18px 40px;font-size:33px'),'align-items:flex-end;gap:17px;margin:'+(banner?'-87':'8')+'px 10px 19px;position:relative')
  const profile=row(flex(size(55,w('署名'))+label('@'+w('用户名')))+size(30,w('关注数')+' Following　 '+w('粉丝数')+' Followers'),'margin:20px 15px 35px;align-items:flex-end;flex-wrap:wrap')
  const album=art('专辑封面',176,176,23)
  const disc=art('黑胶唱片',175,175,88)
  const artPair=row(disc+(album?d('position:relative;box-shadow:0 3px 18px #0002;border-radius:23px;'+(disc?'margin-right:-71px;':''),album):''),'flex-direction:row-reverse;gap:0')
  const progress=time(v.播放时间)/time(v.总时长)
  const waves=draw(480,58,repeat(55,i=>{
   const h=Math.round(7+46*Math.abs(Math.sin(i*.79)*Math.cos(i*.32)))
   return '<rect x="'+(i*8.7)+'" y="'+(29-h/2)+'" rx="3" width="5" height="'+h+'" fill="'+(i/55<(Number.isFinite(progress)?progress:.37)?ink:mix(bg,fg,.26))+'"/>'
  }))
  const track=flex(size(42,w('播放曲目'))+label(w('艺人'),'margin:4px 0 14px')+waves+row(w('播放时间')+fill+w('总时长'),'font-size:23px;color:'+quiet))
  const player=row(artPair+track+circle('Play',94,true),'background:'+mix(bg,fg,.085)+';padding:32px;border-radius:39px;gap:34px')
  const message=(other,copy)=>row(avatar(95,other?'对方头像':'头像')+flex(row(size(38,w(other?'听众昵称':'署名'))+tag(other?'Reply':'ON AIR','font-size:22px;letter-spacing:2px')+fill+g('Ellipsis',37))+copy+row(g('Heart',34)+g('MessageCircle',33)+g('Send',34)+fill+label(other?'방금 전':'심야 방송'),'margin-top:25px;gap:35px;color:'+quiet)),'align-items:flex-start;padding:35px 0;gap:25px')
  const log=message(false,body('margin-top:13px'))+(v.听众留言?d('border-top:'+edge,message(true,size(39,w('听众留言'),'margin-top:15px'))):'')
  const dock=row(g('AudioLines',54)+size(33,w('电台名'))+fill+g('SkipBack',40)+g('Pause',46)+g('SkipForward',40)+circle('Plus',73,true),glass+'border-radius:80px;padding:23px 24px 23px 43px;margin-top:30px;gap:34px')
  return d(haze+'padding:36px 42px 52px',name+banner+user+profile+player+d('padding:20px 15px 0',tabs(['Live','Archive','Letter','Message'])+log+dock))
 }
 if(id==='transfer'){
  const head=row(flex(micro('PINNED   /   01')+size(61,'乗換ノート','margin-top:10px'))+d('text-align:right',label(w('乘车日期'))+size(35,w('署名')))+img('头像',100,100,8))
  const nav=tabs(['経路検索','時刻表','保存済み','履歴'])
  const minutes=(time(v.到达时间)-time(v.开车时间)+1440)%1440
  const title=row(g('TrainFront',40)+micro('ROUTE INDEX')+fill+label(w('线路'))+g('ArrowUpRight',37),'padding:24px 28px;border-bottom:'+edge)
  const map=art('路线地图',969,338)
  const timetable=row(size(45,w('出发站'))+g('ArrowUpRight',41)+size(45,w('到达站'))+fill+label((Number.isFinite(minutes)?minutes+'分　':'')+'乗換 0 回'),'padding:26px 29px')
  const index=d('border:'+edge+';border-left:9px solid '+ink+';margin:39px 0 51px',title+map+timetable)
  function station(when,labelKey,icon,last=false){
   const timeMark=size(33,when,'color:'+quiet+';width:122px;text-align:right;flex:none')
   const point=d('width:20px;height:20px;border-radius:50%;border:4px solid '+ink+';background:'+(icon?ink:bg)+';position:absolute;top:16px;left:-12px','')
   const content=row(size(43,w(labelKey))+fill+g(icon||'MapPin',39))
   return row(timeMark+d('position:relative;flex:1;border-left:3px solid '+(last?'transparent':ink)+';padding-left:39px;padding-bottom:'+(last?0:36)+'px',point+content+(icon==='TrainFront'?row(g('Route',30)+w('线路')+'　各駅停車','margin-top:18px;padding:23px;background:'+soft+';font-size:32px'):'')),'align-items:baseline;gap:34px')
  }
  const timeline=row(size(47,'移動記録')+fill+micro('01   —   03')+g('Pin',34),'margin-bottom:36px')+station(w('开车时间'),'出发站','TrainFront')+station('経由','途经站','')+station(w('到达时间'),'到达站','Flag',true)
  const memo=row(g('NotebookPen',42)+size(37,'旅のメモ')+fill+micro('FIELD NOTES')+g('Ellipsis',39),'border-top:'+edge+';margin:48px 0 22px;padding-top:32px')+body()+(has('沿途照片')?d('margin-top:28px',img('沿途照片',980,530,21)):'')
  const bars=d('width:155px;height:53px;background:repeating-linear-gradient(90deg,currentColor 0 3px,transparent 3px 7px,currentColor 7px 14px,transparent 14px 18px,currentColor 18px 20px,transparent 20px 25px)','')
  const ticket=row(g('Ticket',53)+size(40,'IC　¥ '+w('票价'))+bars+fill+g('Bookmark',45)+g('Share2',44)+circle('ArrowUpRight',78,true),glass+'border-radius:27px;margin-top:46px;padding:24px 29px;gap:32px;outline:2px solid '+line)
  return d('padding:52px 50px',head+d('margin-top:24px',nav)+index+timeline+memo+ticket)
 }
 if(id==='cinelog'){
  const rail=d('width:129px;flex:none;display:flex;flex-direction:column;align-items:center;gap:57px;padding:0 0 20px;border-right:'+edge,
   avatar(89)+[['Clapperboard','Films'],['MessageCircle','Inbox'],['Heart','Likes'],['Bookmark','Saved']].map(([icon,label],i)=>d('text-align:center;color:'+(i?quiet:ink),g(icon,47)+size(24,label,'margin-top:8px'))).join('')+
   d(glass+'writing-mode:vertical-rl;padding:31px 17px;border-radius:50px;letter-spacing:7px;font-size:26px','CINEMA')+fill+g('Settings',46)+g('LogOut',43))
  const head=row(flex(micro('PERSONAL  /  ARCHIVE')+size(70,'Film Diary','margin:12px 0'))+circle('Plus',84,true))
  const search=row(g('Search',42)+label('Search films, people, lists')+fill+g('SlidersHorizontal',38),glass+'background:'+soft+';border-radius:70px;padding:25px 38px;margin:24px 0 44px')
  const cover=art('电影海报',318,477,23)
  const score=Math.max(0,Math.min(5,Number.parseFloat(v.电影评分)||0))
  const stars=d('position:relative;width:max-content;white-space:nowrap;color:'+line+';font-size:47px;line-height:1.1','★★★★★'+d('position:absolute;inset:0;overflow:hidden;color:'+ink+';width:'+score*20+'%','★★★★★'))
  const details=flex(label(w('上映年份')+'  /  '+w('片长'))+size(64,w('影片名'),'margin:19px 0')+size(33,'Dir. '+w('导演'))+label(w('影片标签'),'margin-top:9px')+row(stars+size(39,w('电影评分')),'margin-top:35px;flex-wrap:wrap'))
  const feature=row(cover+details,'gap:40px')
  const icons=row([['CircleCheck','Watched'],['Heart','Like'],['ListPlus','List']].map(([i,name])=>row(g(i,34)+size(29,name),'border:'+edge+';border-radius:15px;flex:1;justify-content:center;padding:21px 0;gap:13px')).join(''),'margin:33px 0 46px;gap:17px')
  const still=has('电影剧照')?d('margin-bottom:38px',img('电影剧照',850,362,25)):''
  const review=row(micro('REVIEW   /   01')+fill+g('PenLine',36),'padding:21px 0;border-block:'+edge)+d('margin:33px 0 20px',byline(w('观影日期'),'Ellipsis'))+body()
  const footer=row(g('MessagesSquare',45)+g('Star',45)+g('Share2',43)+fill+circle('ArrowDown',79,true),glass+'margin-top:49px;border-radius:77px;padding:21px 24px 21px 47px;gap:58px')
  return row(rail+d('width:850px;margin:0 50px',head+search+feature+icons+still+review+footer),'align-items:stretch;gap:0;padding:53px 0;background:linear-gradient(157deg,'+bg+' 45%,'+soft+')')
 }
 if(id==='weather'){
  const card=(content,css='')=>d(glass+'border-radius:51px;padding:38px;'+css,content)
  const top=row(avatar(104)+flex(size(42,w('署名'))+label('나의 날씨 기록'))+g('Bell',44)+circle('Plus',78),'margin:0 10px 38px;gap:28px')
  const place=row(g('MapPin',39)+size(42,w('城市'))+fill+label(w('观测日期'))+g('Ellipsis',39))
  const temp=row(size(109,w('气温')+'°','letter-spacing:-4px')+d('',size(41,w('天气状况'))+label('H '+w('最高温')+'°　L '+w('最低温')+'°'))+fill+g(night?'CloudMoon':'CloudSnow',99),'gap:36px;margin:4px 0 20px')
  const main=card(place+temp+art('天气主图',904,348,32))
  const stats=row([['CloudRain','降水概率'],['Wind','风速'],['Droplets','湿度']].map(([icon,key])=>row(g(icon,39)+size(34,w(key)),'justify-content:center;gap:17px')).join(''),'padding:36px 57px;justify-content:space-between')
  const hours=night?['지금','21시','22시','23시','0시','1시']:['지금','14시','16시','18시','20시','22시']
  const offsets=night?[0,-1,-1,-2,-3,-3]:[0,1,3,2,0,-2]
  const points=offsets.map((n,i)=>[75+i*150,77-n*16])
  const graph=draw(900,150,'<path stroke="'+line+'" stroke-width="2" stroke-dasharray="6 9" d="M0 77H900"/><polyline points="'+points.join(' ')+'" stroke="'+ink+'" stroke-width="3" fill="none"/>'+points.map(([x,y],i)=>disc(x,y,i?9:12,ink)+(i?disc(x,y,6,bg):'')).join(''))
  const base=parseFloat(String(v.气温).replace('−','-'))
  const series=fn=>row(repeat(6,i=>d('flex:1;text-align:center',fn(i))),'gap:0')
  const forecast=card(row(g('Clock',35)+size(34,'시간별 예보')+fill+micro('HOURLY')+g('ChevronRight',33),'padding-bottom:24px;margin-bottom:23px;border-bottom:'+edge)+series(i=>label(hours[i]))+graph+series(i=>size(34,(Number.isFinite(base)?Math.round(base)+offsets[i]:'–')+'°')))
  const notes=card(byline('오늘의 일기','Pencil')+(has('天空照片')?d('margin-top:25px',img('天空照片',904,502,25)):'')+body('margin-top:22px'))
  const dock=row(row(g('Cloud',43)+size(34,'Today')+fill+g('Map',43)+g('CalendarDays',43)+g('Bookmark',43),glass+'border-radius:83px;flex:1;padding:34px 45px;gap:44px')+circle('MessageCircle',117),'margin-top:48px')
  return d(haze+'padding:58px 48px',top+main+stats+forecast+d('margin:30px auto',dots(3))+notes+dock)
 }
}
