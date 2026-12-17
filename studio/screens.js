import {mix} from './colors.js?v=16'

export const screens={
 onair:['深夜电台','심야 라디오 · 韩文音乐直播','Radio','界面',['电台名','频率','播放曲目','艺人','播放时间','总时长','署名','正文'],{头像:1,专辑封面:1}],
 transfer:['沿线换乘','乗換案内 · 日本铁道路线','TrainFront','界面',['出发站','到达站','线路','开车时间','到达时间','途经站','票价','乘车日期','正文'],{沿途照片:1.85}],
 cinelog:['电影手帐','Film Diary · 英文影评','Clapperboard','界面',['影片名','上映年份','片长','导演','影片标签','电影评分','观影日期','署名','正文'],{头像:1,电影海报:2/3,电影剧照:2.35}],
 weather:['天气日记','오늘의 날씨 · 韩文天气预报','CloudSun','界面',['城市','观测日期','气温','天气状况','最高温','最低温','降水概率','风速','湿度','署名','正文'],{头像:1,天空照片:1.8}]
}
export const screenSeeds={
 电台名:'달빛 라디오',频率:'91.9',播放曲目:'After Midnight',艺人:'새벽의 편지',播放时间:'01:26',总时长:'03:52',
 出发站:'鎌倉',到达站:'江ノ島',线路:'江ノ島電鉄線',开车时间:'16:08',到达时间:'16:31',途经站:'稲村ヶ崎',票价:'260',乘车日期:'7月19日 (日)',
 影片名:'Blue Hour',上映年份:'2025',片长:'107 min',导演:'S. Moon',影片标签:'Drama  /  Romance',电影评分:'4.5',观影日期:'19 Jul 2026',
 城市:'서울',观测日期:'7월 19일 일요일',气温:'24',天气状况:'구름 조금',最高温:'28',最低温:'19',降水概率:'10%',风速:'2.3 m/s',湿度:'62%'
}
const draw=(width,height,art)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" style="display:block;width:100%;height:auto">'+art+'</svg>'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const spark=(x,y,r)=>'<path transform="translate('+x+' '+y+') scale('+r/10+')" d="M0 -10 Q0 0 10 0 Q0 0 0 10 Q0 0 -10 0 Q0 0 0 -10" fill="currentColor"/>'
const disc=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>'
const time=str=>{
 const part=/^(\d+):([0-5]\d)$/.exec(str)
 return part?Number(part[1])*60+Number(part[2]):NaN
}

export function composeScreen(s,c,has,{d,row,fill,glyph:g,img,text,word:w}){
 const {id,values:v,night}=s
 const {fg,bg,muted,line}=c
 const tone=(day,dark)=>s.tint?c.accent:night?dark:day
 const size=(n,content,css='')=>d('font-size:'+n+'px;line-height:1.32;'+css,content)
 const label=(content,css='')=>size(30,content,'color:'+muted+';'+css)
 const body=()=>v.正文?text(41,'margin-top:28px'):''
 const pill=(content,css='')=>row(content,'font-size:30px;gap:12px;border-radius:80px;padding:13px 26px;'+css)
 const dock=(items,active,accent)=>row(items.map(([icon,name],i)=>d('flex:1;text-align:center;color:'+(active===i?accent:muted),g(icon,49)+size(27,name,'margin-top:8px'))).join(''),'border-top:2px solid '+line+';padding:32px 22px 38px;background:'+bg)
 const author=(caption,icon)=>row(img('头像',88,88,44)+d('flex:1',size(38,w('署名'))+label(caption))+g(icon,43))
 if(id==='onair'){
  const rose=tone('#9a4165','#f7acc5'),blush=mix(bg,rose,.13)
  const head=row(g('ChevronDown')+fill+g('Radio',48)+w('电台名')+fill+g('MoreHorizontal'),'padding:46px 48px;font-size:41px')
  const scale=draw(940,72,repeat(57,i=>'<path stroke="currentColor" opacity=".45" stroke-width="3" d="M'+(10+i*16.4)+' 13v'+(i%7?17:36)+'"/>')+'<path d="M470 0v66" stroke="currentColor" stroke-width="6"/>'+disc(470,62,9,'currentColor'))
  const tuner=row(pill(d('width:17px;height:17px;background:currentColor;border-radius:50%','')+'ON AIR','background:'+rose+';color:'+bg)+fill+size(38,'FM '+w('频率')+' MHz')+fill+g('Headphones',39)+' STEREO','font-size:27px;margin-bottom:22px')
  const record=d('position:absolute;right:0;top:50%;transform:translateY(-50%);width:506px;border-radius:50%;background:conic-gradient(#151318,#504b51,#18151a,#100e13,#4a404b,#151318);box-shadow:8px 20px 42px #17061033',draw(506,506,repeat(35,i=>'<circle cx="253" cy="253" r="'+(110+i*4)+'" fill="none" stroke="#ffffff" opacity=".13" stroke-width="1.5"/>')+disc(253,253,107,'#d093a5')+disc(253,253,15,'#160e1a')))
  const art=draw(520,520,disc(247,241,157,'#fee4d7')+disc(302,201,149,'#663f5e')+repeat(18,i=>'<ellipse cx="258" cy="329" rx="235" ry="54" fill="none" stroke="#ffeddc" stroke-width="1.7" transform="rotate('+(-26+i*1.35)+' 258 329)"/>')+spark(378,143,45)+spark(319,194,18)+spark(127,76,19)+spark(81,412,28))
  const sleeve=d('position:relative;width:520px;border-radius:16px;overflow:hidden;color:#fff3dd;background:linear-gradient(138deg,#663f5e 58%,#e6959b);box-shadow:0 26px 60px #2b0d263b',has('专辑封面')?img('专辑封面',520,520,16):art)
  const album=d('position:relative;width:760px;min-height:506px;margin:56px auto 62px;display:flex;align-items:center',record+sleeve)
  const track=row(g('CirclePlus')+d('flex:1;text-align:center',size(65,w('播放曲目'))+label(w('艺人'),'margin-top:9px;font-size:36px'))+g('Heart'),'padding:0 32px')
  const ratio=time(v.播放时间)/time(v.总时长)
  const bars=draw(960,110,repeat(80,i=>{
   const h=15+75*Math.abs(Math.sin(i*.52)*Math.cos(i*1.81))
   return '<rect x="'+(i*12+2)+'" y="'+(55-h/2)+'" width="8" height="'+h+'" rx="4" fill="'+(i/80<(Number.isFinite(ratio)?ratio:.37)?rose:mix(bg,rose,.3))+'"/>'
  }))
  const keys=row(g('Shuffle',44)+g('SkipBack',66)+d('display:grid;place-items:center;width:148px;height:148px;color:'+bg+';background:'+rose+';border-radius:50%',g('Pause',70))+g('SkipForward',66)+g('Repeat',44),'justify-content:space-between;margin:12px 34px 58px')
  const post=d('padding:38px 42px;background:'+bg+';border-radius:38px;box-shadow:0 10px 50px #46152a0c',author('오늘의 사연  ·  FROM LISTENER','Mail')+body())
  return d('background:linear-gradient('+blush+','+bg+' 68%,'+blush+')',head+d('padding:12px 60px 50px',d('color:'+rose,tuner+scale)+album+track+d('margin-top:48px',bars)+row(w('播放时间')+fill+w('总时长'),'color:'+muted+';font-size:31px')+keys+post))+dock([['House','홈'],['Radio','라디오'],['ListMusic','선곡표'],['User','마이']],1,rose)
 }
 if(id==='transfer'){
  const green=tone('#007057','#67dcc2'),stock=mix(bg,green,.075)
  const ink=night?'#152726':'#173840'
  const head=row(g('ChevronLeft')+g('TrainFront',54)+'乗換案内'+fill+g('Search')+g('Menu'),'padding:43px;background:'+ink+';color:white;gap:34px;font-size:49px')
  const tab=row(['経路検索','時刻表','運行情報','路線図'].map((n,i)=>size(36,n,'text-align:center;flex:1;padding:31px 0;color:'+(i?muted:green)+';border-bottom:7px solid '+(i?'transparent':green))).join(''),'background:'+bg)
  const from=time(v.开车时间),to=time(v.到达时间),duration=(to-from+1440)%1440
  const trip=row(pill('経路 1','color:'+bg+';background:'+green)+size(40,w('乘车日期'))+fill+g('Share2',44)+g('Star',45))
  const summary=row(size(56,w('开车时间'))+g('ArrowRight',52)+size(56,w('到达时间'))+fill+size(40,'IC  '+w('票价')+' 円'),'margin:32px 0 14px')
  const detail=row(g('Clock',36)+(Number.isFinite(duration)?duration+'分':'所要時間')+'　 │　乗換 0 回'+fill+g('CircleCheck',37)+'通常運転','color:'+green+';font-size:32px')
  // Schematic coast and rail line. Station labels stay in HTML for font and privacy controls.
  const path='M118 242 L243 242 Q272 242 299 215 L353 161 Q372 142 398 142 L609 142 Q634 142 663 113 L694 82 Q715 61 740 61 H890'
  const map=draw(996,332,'<rect width="996" height="332" fill="'+(night?'#263a3c':'#e8ecdf')+'"/><g stroke="'+(night?'#485254':'white')+'" stroke-width="7" fill="none">'+repeat(14,i=>'<path d="M'+(80*i)+' -10l-130 356"/>')+repeat(6,i=>'<path d="M0 '+(i*56)+'l500 25 500 -74"/>')+'</g><path d="M0 296Q165 248 242 281T464 238T681 206Q764 207 832 161T1000 140V345H0Z" fill="'+(night?'#1d5064':'#b2deeb')+'"/><path d="'+path+'" fill="none" stroke="'+bg+'" stroke-width="25"/><path d="'+path+'" fill="none" stroke="'+green+'" stroke-width="13"/>'+[ [118,242],[222,242],[339,175],[471,142],[596,142],[703,73],[890,61] ].map(([x,y],i)=>disc(x,y,i%6?13:24,green)+disc(x,y,i%6?7:14,bg)).join(''))
  const pin=(key,pos)=>d('position:absolute;'+pos+';max-width:39%;background:'+bg+';padding:10px 18px;border-radius:13px;box-shadow:0 4px 10px #09243225;font-size:33px',w(key))
  const route=d('position:relative;overflow:hidden;border-radius:28px 28px 0 0',map+pin('到达站','left:38px;bottom:128px')+pin('出发站','right:40px;top:110px')+d('position:absolute;bottom:21px;right:24px;background:'+bg+';padding:17px;border-radius:15px',g('Maximize',36)))
  const station=(start)=>row(size(43,w(start?'开车时间':'到达时间'),'width:144px')+d('border-radius:50%;width:38px;height:38px;border:10px solid '+green+';background:'+bg+';flex:none','')+size(54,w(start?'出发站':'到达站'),'flex:1')+pill(start?'発':'着','color:'+green+';border:2px solid '+green)+g('ChevronRight',45),'padding:22px 0;gap:31px')
  const stops=row(d('width:144px;color:'+green+';text-align:center',g('TrainFront',64))+d('flex:1;border-left:13px solid '+green+';padding:24px 48px;margin-left:12px',size(41,w('线路'))+label(w('途经站')+' 経由　・　各駅停車','margin-top:10px'))+g('ChevronDown',40),'gap:31px;margin:-40px 0;padding:0')
  const card=d('background:'+bg+';border-radius:28px',route+d('padding:24px 40px',station(true)+stops+station(false)))
  const note=d('background:'+bg+';border-radius:28px;padding:35px 43px;margin-top:25px',row(g('Ticket',49)+'旅のメモ'+fill+label('TRIP LOG')+g('Pencil',38),'border-bottom:3px dashed '+line+';padding-bottom:24px;color:'+green)+(has('沿途照片')?d('margin-top:27px',img('沿途照片',910,492,18)):'')+body())
  return head+tab+d('padding:40px 42px;background:'+stock,d('padding:0 8px 38px',trip+summary+detail)+card+note)+dock([['Route','経路'],['Clock','履歴'],['Map','地図'],['Bookmark','保存'],['User','マイページ']],0,green)
 }
 if(id==='cinelog'){
  const mint=tone('#126e5b','#83dfbf'),paper=mix(bg,mint,.06)
  const head=row(g('Menu')+row(['#fcab52','#6ac7a8','#88addc'].map(color=>d('height:41px;width:41px;border-radius:50%;background:'+color+';margin-right:-8px','')).join(''),'gap:0')+size(46,'Film Diary')+fill+g('Search')+g('Share2',48),'padding:40px 44px;gap:36px')
  const art=draw(320,480,'<rect width="320" height="480" fill="#122840"/>'+disc(160,215,116,'#ffbc77')+repeat(14,i=>'<path d="M0 '+(252+i*16)+'q70 -30 155 0t170 -8" stroke="#599ea9" stroke-width="'+(18-i)+'" fill="none"/>')+spark(92,75,13)+spark(221,60,8)+spark(261,93,15))
  const poster=d('width:320px;flex:none;border-radius:15px;overflow:hidden;box-shadow:0 9px 30px #12284044;color:#fff4d1',has('电影海报')?img('电影海报',320,480,15):art)
  const holes=d('height:30px;background:repeating-linear-gradient(to right,transparent 0 14px,#ffffffb5 14px 39px,transparent 39px 52px);border-block:6px solid #181a1e','')
  const film=has('电影剧照')?d('background:#181a1e',holes+img('电影剧照',1080,460)+holes):''
  const score=Math.max(0,Math.min(5,Number.parseFloat(v.电影评分)||0))
  const stars=d('position:relative;width:max-content;white-space:nowrap;color:'+mix(fg,bg,.82)+';font-size:58px;line-height:1.1','★★★★★'+d('position:absolute;inset:0;overflow:hidden;color:'+mint+';width:'+score*20+'%','★★★★★'))
  const plot=row([8,17,12,34,38,66,77,97,78,59].map(h=>d('width:17px;border-radius:5px 5px 0 0;height:'+h+'px;background:'+mint+';opacity:.73','')).join(''),'gap:5px;align-items:flex-end')
  const details=d('flex:1',label('FILM   /   '+w('上映年份')+'　·　'+w('片长'),'letter-spacing:2px')+size(74,w('影片名'),'margin:15px 0')+size(37,'Directed by '+w('导演'))+label(w('影片标签'),'margin-top:14px')+row(d('',size(61,w('电影评分'))+stars)+plot,'margin-top:35px;justify-content:space-between;flex-wrap:wrap'))
  const actions=row([['Eye','Watched',mint],['Heart','Liked','#df7653'],['Bookmark','Watchlist',muted],['ListPlus','Add to list',muted]].map(([key,title,color])=>d('text-align:center;flex:1;color:'+color,g(key,54)+size(29,title,'margin-top:9px'))).join(''),'border-block:2px solid '+line+';padding:36px 0')
  const review=label('REVIEW','letter-spacing:5px;margin-bottom:24px')+author('Watched on '+w('观影日期'),'MoreHorizontal')+body()+row(g('Heart',41)+label('Like review')+fill+g('Bookmark',40)+g('Share2',40),'margin-top:42px;color:'+muted)
  return head+film+row(poster+details,'padding:52px 48px;gap:52px;background:'+paper)+actions+d('padding:44px 52px',review)+dock([['House','Home'],['Search','Search'],['CirclePlus','Log'],['Activity','Activity'],['User','Profile']],2,mint)
 }
 if(id==='weather'){
  const blue=tone('#364b88','#b8cfff'),sky=mix(bg,blue,night?.22:.37)
  const cloud=(x,y,z,alpha)=>'<g transform="translate('+x+' '+y+') scale('+z+')" fill="white" opacity="'+alpha+'"><path d="M50 152a49 49 0 1 1 8-97 68 68 0 0 1 134-5 51 51 0 1 1 7 102Z"/></g>'
  const scene=draw(460,346,disc(245,144,142,'#fffbe238')+disc(245,144,118,'#fffbe26e')+disc(245,144,94,'#ffda89')+(night?disc(283,111,83,sky):'')+spark(67,99,27)+spark(417,161,18)+spark(383,42,29)+cloud(180,158,1.03,.58)+cloud(28,138,1.19,.94))
  const top=row(g('Menu')+fill+g('MapPin',40)+size(48,w('城市'))+fill+g('CirclePlus'),'padding:48px 54px 0')
  const weather=d('flex:1',size(33,w('观测日期'))+size(150,w('气温')+'°','letter-spacing:-6px;line-height:1.18;margin:14px 0')+size(45,w('天气状况'))+row(g('ArrowUp',33)+w('最高温')+'°　'+g('ArrowDown',33)+w('最低温')+'°','margin-top:24px;font-size:34px;gap:10px'))
  const card=content=>d('background:'+mix(bg,blue,.035)+';border:2px solid '+mix(bg,blue,.16)+';padding:38px;border-radius:44px;margin-top:25px',content)
  const title=(icon,name,detail)=>row(g(icon,44)+size(36,name)+fill+label(detail)+g('ChevronRight',34),'color:'+blue+';border-bottom:2px solid '+line+';padding-bottom:25px;margin-bottom:30px')
  const hours=night?['지금','21시','22시','23시','0시','1시']:['지금','14시','16시','18시','20시','22시']
  const skies=night?['CloudMoon','Moon','Moon','CloudMoon','Cloud','Moon']:['CloudSun','Sun','Sun','Sunset','CloudMoon','Moon']
  const hourly=(fn)=>row(repeat(6,i=>d('flex:1;text-align:center',fn(i))),'gap:0;font-size:34px;color:'+blue)
  const start=Number.parseFloat(v.气温)
  const temperatures=night?[0,-1,-1,-2,-3,-3]:[0,1,3,2,0,-2]
  const dots=temperatures.map((offset,i)=>[75+i*150,77-offset*17])
  const graph=draw(900,148,'<path stroke="'+line+'" stroke-width="3" stroke-dasharray="8 9" d="M0 77H900"/><polyline points="'+dots.join(' ')+'" stroke="'+blue+'" stroke-width="5" fill="none"/>'+dots.map(([x,y])=>disc(x,y,11,blue)+disc(x,y,6,bg)).join(''))
  const forecast=card(title('Clock','시간별 예보','24 HOURS')+hourly(i=>size(31,hours[i])+d('margin-top:20px',g(skies[i],59)))+graph+hourly(i=>(Number.isFinite(start)?Math.round(start)+temperatures[i]:'–')+'°'))
  const stats=card(row([['CloudRain','강수 확률','降水概率'],['Wind','바람','风速'],['Droplets','습도','湿度']].map(([icon,ko,key],i)=>d('text-align:center;flex:1;'+(i?'border-left:2px solid '+line:''),row(g(icon,39)+ko,'justify-content:center;font-size:30px;gap:13px;color:'+blue)+size(42,w(key),'margin-top:15px'))).join(''),'gap:0'))
  const diary=card(author('오늘의 날씨 일기','Pencil')+(has('天空照片')?d('margin-top:25px',img('天空照片',908,505,28)):'')+body())
  return d('background:linear-gradient('+sky+','+mix(bg,blue,.09)+' 62%);padding:0 46px 38px',top+row(weather+d('width:460px;color:white',scene),'margin:58px 22px')+forecast+stats+diary)+dock([['CloudSun','오늘'],['CalendarDays','주간'],['Map','지도'],['BookOpen','일기']],0,blue)
 }
}
