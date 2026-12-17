const covers=['歌单一','歌单二','歌单三','歌单四','歌单五']
const paired={头像:1,对方头像:1}
export const lounge={
 music:['网易云 · 玻璃主页','Cloud Music · 私人歌单','AudioLines','主页',['署名','简介','关注数','粉丝数','等级','听歌时长',...covers,'歌单名','收藏说明','歌单二说明','歌单三说明','歌名','歌手','正文'],{背景图:.49,头像:1,...Object.fromEntries(covers.map(k=>[k+'封面',1])),收藏封面:1,专辑封面:1}],
 glass:['液态玻璃对话','Messages · Glass','MessagesSquare','聊天',['对方昵称','聊天时间'],{背景图:.52,...paired}],
 sms:['苹果短信','Messages · SMS','MessageCircle','聊天',['对方昵称','聊天时间'],paired]
}
export const loungeSeeds={听歌时长:'4061 小时',歌单一:'Destiny',歌单二:'Sympathy',歌单三:'Devil',歌单四:'Melancholy',歌单五:'Sorrow',收藏说明:'192 首　·　4,345 次播放',歌单二说明:'歌单　·　57 首',歌单三说明:'歌单　·　103 首'}
export function loungePage(s,c,has,u){
 const {id,values:v}=s
 const {row,d,fill,word:w,glyph:g,img,span,text,chatIds,lineKey}=u
 const alpha=(s.frost??17)/100
 const frost=(inside,style,r=36,paint='rgba(255,255,255,'+alpha+')')=>'<div data-frost="'+r+'" style="border:2px solid #ffffff40;background:'+paint+';box-shadow:inset 0 2px 3px #ffffff28,0 8px 30px #0000000b;border-radius:'+r+'px;'+style+'">'+inside+'</div>'
 const flex='display:flex;align-items:center;'
 const size=(str,n,css='')=>d('font-size:'+n+'px;line-height:1.45;'+css,str)
 const center=(str,n,css='')=>size(str,n,'text-align:center;'+css)
 const quiet=(str,n=32)=>size(str,n,'opacity:.8')
 if(id==='music'){
  const cover=(key,n,r,icon='Music')=>has(key)?img(key,n,n,r):d('width:'+n+'px;height:'+n+'px;border-radius:'+r+'px;background:#ffffff23;display:grid;place-items:center;flex:none',g(icon,n*.35))
  const top=row(g('Menu',62)+fill+quiet('＋ 添加状态',31)+fill+g('Plus',60)+g('EllipsisVertical',50),'padding:53px 46px 0')
  const stats=row([w('关注数')+' 关注',w('粉丝数')+' 粉丝',w('等级'),w('听歌时长')].map(t=>size(t,33)).join(''),'justify-content:center;gap:39px;margin-top:34px;flex-wrap:wrap')
  const profile=d('padding:66px 50px 47px;text-align:center',row(img('头像',209,209,105),'justify-content:center;margin-bottom:32px')+center(w('署名'),58)+(v.简介?center(w('简介'),35,'opacity:.88;margin-top:14px'):'')+stats)
  const shortcuts=row(['最近','本地','装扮','收藏'].map((label,i)=>frost(g(['Clock','Download','Shirt','Star'][i],36)+label,flex+'justify-content:center;gap:12px;font-size:32px;height:91px;flex:1',18)).join('')+frost(g('LayoutGrid',43),'display:grid;place-items:center;height:91px;width:88px',18),'margin:0 34px 55px;gap:18px')
  const strip=row(covers.map((k,i)=>frost(cover(k+'封面',188,12,['Disc3','Feather','CloudMoon','Flower2','Sparkles'][i])+center(w(k),27,'padding:11px 3px 13px'),'width:192px;overflow:hidden;align-self:stretch',15,'#231c2438')).join(''),'gap:16px;justify-content:center;padding:0 24px 55px')
  const nav=row(['音乐','播客','评论','笔记'].map((name,i)=>size(name,44,'padding:8px 0 16px;'+(i?'opacity:.67':'border-bottom:6px solid currentColor'))).join(''),'justify-content:space-around;padding:0 30px;border-bottom:2px solid #ffffff28')
  const lines=[['收藏封面','歌单名','收藏说明'],['歌单二封面','歌单二','歌单二说明'],['歌单三封面','歌单三','歌单三说明']].map(([k,name,info],i)=>row(cover(k,126,19,i?'Music':'Heart')+d('flex:1',size(w(name),40)+quiet(w(info),30))+g('EllipsisVertical',40),'gap:28px;margin-top:34px')).join('')
  const shelf=frost(nav+row(g('LockKeyhole',32)+size('近期',31)+quiet('创建　7',29)+fill+g('ListMusic',39)+g('EllipsisVertical',38),'margin:38px 0 12px')+lines+(v.正文?text(36,'margin:36px 0 12px;'):'<span hidden="">{{正文}}</span>'),'padding:35px 48px 61px;flex:1',54,'rgba(30,24,30,'+alpha+')')
  const player=frost(cover('专辑封面',106,53,'Disc3')+d('flex:1',size(w('歌名')+' · '+w('歌手'),36))+g('CirclePause',56)+g('ListMusic',53),flex+'gap:25px;margin:24px 39px 9px;padding:10px 35px 10px 13px',94)
  const bottom=row(['首页','发现','漫游','笔记','我的'].map((k,i)=>center(g(['House','Compass','AudioLines','NotebookPen','UserRound'][i],52)+center(k,28),31,'opacity:'+(i===4?1:.7))).join(''),'justify-content:space-around;margin:35px 0 50px')
  return d('display:flex;flex-direction:column;min-height:'+(s.auto?2180:s.height)+'px;text-shadow:0 2px 9px #0002',top+profile+shortcuts+strip+shelf+player+bottom)
 }
 const glass=id==='glass'
 const pill=(str,css,r=52)=>glass?frost(str,css,r):d(css+';border-radius:'+r+'px;background:'+c.soft,str)
 const head=row(pill(g('ChevronLeft',58),'padding:22px;display:flex')+fill+row(img('对方头像',157,157,79)+pill(w('对方昵称')+'  ›','padding:9px 24px;font-size:37px'),'flex-direction:column;gap:10px;max-width:650px')+fill+pill(g('Video',54),'display:flex;padding:24px'),'align-items:flex-start')
 const messages=chatIds(s).map(n=>{
  const self=v['方向'+n]==='right',key='消息图片'+n
  const paint=self?(glass?'#1878e9d9':'#29ac52'):glass?'rgba(255,255,255,'+alpha+')':s.night?'#303034':'#e9e9ee'
  const content='max-width:742px;padding:24px 41px;font-size:47px;line-height:1.42;color:'+(self?'#fff':c.fg)
  const bubble=has(key)?img(key,480,360,46):glass?frost(span(lineKey(n)),content,62,paint):d(content+';background:'+paint+';border-radius:'+(self?'58px 58px 12px 58px':'58px 58px 58px 12px'),span(lineKey(n)))
  return (v['消息时间'+n]?center(w('消息时间'+n),32,'margin:34px 0'):'')+row((has(self?'头像':'对方头像')?img(self?'头像':'对方头像',77,77,39):'')+bubble,'align-items:flex-end;margin-bottom:26px;flex-direction:'+(self?'row-reverse':'row'))
 }).join('')
 const bar=row(pill(g('Plus',53),'display:flex;padding:21px')+pill((glass?'iMessage':'短信')+fill+g('Mic',48),flex+'padding:24px 35px;flex:1;font-size:43px;opacity:.82;border:2px solid #8885'))
 return d('display:flex;flex-direction:column;padding:50px 36px 65px;min-height:'+(s.auto?1760:s.height)+'px',head+center(w('聊天时间'),34,'margin:43px 0;opacity:.77')+messages+fill+bar)
}
