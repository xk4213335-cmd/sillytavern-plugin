import {mix,lum,readable} from './colors.js?v=16'
import {commentsOn} from './paper.js?v=23'
import {prefix,replies} from './discussions.js?v=23'
import {parseRatio} from './aspects.js?v=20'

export const cloud={
 cloudtalk:['网易云 · 热评','黑胶唱片 / 会员徽章 / 楼中楼','MessageCircle','界面',['云端曲名','云端歌手','笔记数','评论数','署名','昵称徽章','头像光环','热评日期','点赞数','正文'],{唱片封面:1,评论插图:1.6}],
 cloudlines:['网易云 · 歌词','逐行高亮 / 进度条 / 换色','AudioLines','界面',['手机状态栏','屏幕时间','云端曲名','云端歌手','制作信息','正文','高亮行','定位行','定位时间','播放进度','歌曲时长','收藏数','评论数','音质'],{}]
}
export const cloudSeeds={
 云端曲名:'New Memories',云端歌手:'Jasr / 油壶',笔记数:'39',热评日期:'09-04  越南',昵称徽章:'SVIP · 柒',头像光环:true,
 评论cloudtalk1昵称:'June',评论cloudtalk1时间:'09-05  越南',评论cloudtalk1点赞:'15',评论cloudtalk1徽章:'SVIP · 柒',评论cloudtalk1回复对象:'',
 手机状态栏:true,屏幕时间:'12:08',制作信息:'',高亮行:'',定位行:'',定位时间:'00:32',播放进度:'00:39',歌曲时长:'01:46',音质:'极高音质'
}
export const tones={'琥珀':'#a16b28','银灰':'#88898b','雾蓝':'#5175a5','松绿':'#497970','玫瑰':'#a4556c','暮紫':'#806797'}
export function cloudPalette(s){
 const talk=s.id==='cloudtalk',tone=s.tint||s.cloudTone||tones.琥珀
 const base=talk?'#160902':'#302e31'
 const bg=s.bg||(tone===tones.琥珀&&!s.night?base:mix(tone,s.night?'#040405':talk?'#070708':'#222226',s.night?.91:.84))
 const fg=s.color||(lum(bg)>.38?'#181818':'#fafafa')
 const accent=readable(mix(tone,fg,.34),bg)
 return {bg,fg,accent,muted:mix(fg,bg,.38),line:mix(bg,fg,.17),soft:mix(bg,fg,.075),tone}
}
const seconds=t=>{
 const m=/^(\d{1,4}):([0-5]\d)$/.exec(t)
 return m?Number(m[1])*60+Number(m[2]):0
}
// Split only after text binding. Style, privacy filtering and PNG export
// all operate on the same text nodes, never on user-authored HTML.
export function layoutLyrics(root,s){
 const area=root.querySelector('[data-verses]')
 const copy=area.querySelector('[data-field]')||area.querySelector('[data-copy]')
 const lines=copy.textContent.split(/\r?\n/)
 const index=(value,auto)=>Math.max(0,Math.min(lines.length-1,(parseInt(value,10)||auto)-1))
 // A prose selection may be a single paragraph. Preserve its characters
 // and split after sentence punctuation only when no lines were supplied.
 if(lines.length===1&&lines[0].length>26){
  const parts=lines[0].match(/[^。！？!?；]+[。！？!?；]*|[。！？!?；]+/gu)
  if(parts)lines.splice(0,1,...parts)
 }
 const active=index(s.values.高亮行,Math.ceil(lines.length*.68))
 const cursor=index(s.values.定位行,Math.max(1,active))
 const marker=root.querySelector('[data-marker]')
 marker.remove()
 const rows=lines.map((value,i)=>{
  const line=document.createElement('span')
  line.textContent=value||'\u200b'
  const focus=i===active,target=i===cursor
  const opacity=focus?1:target?.8:Math.max(.3,.64-Math.abs(i-active)*.075)
  line.style.cssText='display:block;position:relative;padding:21px 94px;font-size:'+(focus?'1.14em':'1em')+';color:inherit;opacity:'+opacity
  if(target){
   line.style.background='rgba(128,128,128,.19)'
   line.style.borderRadius='23px'
   line.append(...marker.childNodes)
  }
  return line
 })
 copy.style.display='block'
 copy.replaceChildren(...rows)
}
export function composeCloud(s,c,has,{d,row,fill,glyph:g,word:w,img,text,span}){
 const {fg,bg,accent,muted,soft,tone}=c,{values:v}=s
 const f=(n,str,style='')=>d('font-size:'+n+'px;line-height:1.38;'+style,str)
 const field=(k,n,style='')=>v[k]?f(n,w(k),style):''
 const flex=content=>d('flex:1;min-width:0',content)
 const spread='justify-content:space-between;gap:12px;'
 const track=field('云端曲名',40)
 const glow=mix(bg,tone,s.night?.29:.49)
 const thumb=g('ThumbsUp',47)
 if(s.id==='cloudtalk'){
  const record=has('唱片封面')?img('唱片封面',78,78,39):d('width:74px;height:74px;border-radius:50%;display:grid;place-items:center;background:'+accent+';color:'+bg,g('Music2',37))
  const disc=d('display:grid;place-items:center;flex:none;width:118px;height:118px;border-radius:50%;background:repeating-radial-gradient(#ffffff0d 0 1px,transparent 2px 5px),conic-gradient(#111,#474747,#111 31%,#090909 49%,#444 68%,#101010)',record)
  const nav=row(g('ChevronLeft',66)+fill+d('position:relative','评论'+d('position:absolute;bottom:-17px;height:8px;width:46px;left:calc(50% - 23px);border-radius:5px;background:'+accent,''))+
   row('笔记'+field('笔记数',26,'align-self:flex-start'),'gap:6px;opacity:.54;margin-left:62px')+fill+g('Camera',62)+g('Share',56),'padding:31px 43px;background:'+fg+'13;font-size:46px;gap:43px')
  const song=row(disc+flex(row(track+f(34,'– '+w('云端歌手'),'opacity:.76'),'gap:14px;flex-wrap:wrap')),'padding:28px 43px;border-bottom:22px solid '+fg+'0c')
  const sort=row(f(38,'评论 ('+w('评论数')+')')+fill+f(35,'推荐','color:'+muted)+f(35,'最热','padding:0 28px;border-inline:2px solid '+fg+'22')+f(35,'最新','color:'+muted),'padding:32px 44px 47px')
  const medal=k=>v[k]?row(d('border-radius:50%;width:37px;height:37px;display:grid;place-items:center;background:conic-gradient(#ffd889,#fff5ba,#aa7243,#f6c678,#fff8d2,#ffd889);color:#352116',g('Disc3',29))+
   field(k,21,'padding:0 14px 0 0;color:#ffe9b0'),'gap:8px;background:linear-gradient(115deg,#493327,#352e38);border-radius:37px;max-width:312px'):''
  function avatar(key,n){
   const ring=v.头像光环
   const halo=s.tint||s.cloudTone?accent:'#9be2ec'
   return d('flex:none;position:relative;padding:6px;border-radius:50%;'+(ring?'background:conic-gradient('+halo+',#fff,'+halo+',#d9daf9,#fff,'+halo+');box-shadow:0 0 14px '+halo+'88;outline:3px dotted #fffd':''),
    img(key,n,n,n/2)+(ring?d('position:absolute;right:-11px;top:0;color:white',g('Sparkles',25))+d('position:absolute;left:-12px;bottom:0;display:grid;place-items:center;background:#f6d59a;color:#74331e;border-radius:50%;width:31px;height:31px',g('Headphones',21)):''))
  }
  function item(p){
   const small=!!p
   const name=p?p+'昵称':'署名',time=p?p+'时间':'热评日期'
   const who=row(field(name,small?36:41)+medal(p?p+'徽章':'昵称徽章'),'flex-wrap:wrap;gap:10px')
   const author=row(flex(who+field(time,27,'opacity:.59;margin-top:5px'))+row(w(p?p+'点赞':'点赞数')+thumb,'gap:12px;opacity:.68;font-size:33px'))
   const mention=p&&v[p+'回复对象']?'回复 <span style="color:'+readable(mix(tone,'#99defe',.88),bg)+'">@'+w(p+'回复对象')+'</span>　':''
   const copy=p?f(39,mention+w(p+'发言'),'margin-top:15px;line-height:1.6'):text(42,'line-height:'+(s.leading??1.67)+';margin-top:26px')
   const keys=p?[1,2].slice(0,v[p+'配图数量']||0).map(i=>p+'配图'+i).filter(has):[]
   const photos=keys.map(k=>{
    const width=Math.floor((keys.length===1?770:376)*(v[k+'大小']??100)/100)
    return img(k,width,Math.round(width/(parseRatio(v[k+'比例'])||4/3)),23)
   }).join('')
   const media=p?(photos?row(photos,'gap:14px;margin-top:20px'):''):has('评论插图')?d('margin-top:28px',img('评论插图',862,539,25)):''
   return row(avatar(p+'头像',small?72:94)+flex(author+copy+media),'align-items:flex-start;gap:25px;padding:12px 44px 45px '+(small?160:42)+'px')
  }
  const thread=commentsOn(s)?replies(s).map(n=>item(prefix(n,s))).join(''):''
  return d('background:repeating-radial-gradient(circle at 62% 3%,transparent 0 184px,'+fg+'09 185px 186px,transparent 187px 202px),radial-gradient(ellipse 95% 860px at 50% -140px,'+glow+',transparent);padding-bottom:13px',nav+song+sort+item('')+thread)
 }
 const status=v.手机状态栏?row(field('屏幕时间',42)+g('Moon',39).replace('fill="none"','fill="currentColor"')+fill+g('ChartNoAxesColumnIncreasing',39)+g('Wifi',43)+g('BatteryFull',57),'gap:14px;margin:0 57px 46px'):''
 const head=row(g('ChevronDown',63)+flex(track+row(field('云端歌手',34)+g('ChevronRight',33),'justify-content:center;gap:4px;opacity:.66;margin-top:9px'))+g('Share',53),'margin:0 37px 60px')
 const tag=row(g('Info',34)+'歌曲百科','justify-content:center;gap:7px;border-radius:44px;width:max-content;padding:11px 20px;background:'+fg+'12;opacity:.6;margin:auto;font-size:32px')
 const mark='<span data-marker=""><span style="position:absolute;left:22px;top:50%;transform:translateY(-50%);font-size:24px">'+w('定位时间')+'</span><span style="position:absolute;right:28px;top:50%;transform:translateY(-50%);display:flex">'+g('Play',36).replace('fill="none"','fill="currentColor"')+'</span></span>'
 const lines='<div data-verses="" style="font-size:43px;line-height:'+(s.leading??1.5)+';text-align:'+(s.align||'center')+'">'+span('正文')+mark+'</div>'
 const stat=(icon,k)=>d('position:relative;display:flex',g(icon,65)+f(19,v[k]?w(k):'0','position:absolute;left:53px;top:-7px;white-space:nowrap'))
 const social=row(g('CircleEllipsis',55)+fill+stat('Heart','收藏数')+stat('MessageSquare','评论数')+g('MicVocal',62),'gap:91px;opacity:.66')
 const ratio=Math.min(1,seconds(v.播放进度)/Math.max(1,seconds(v.歌曲时长)))
 const bar=d('height:6px;background:'+fg+'55;border-radius:9px;margin:85px 0 28px',
  d('height:100%;position:relative;background:'+fg+';width:'+ratio*100+'%',d('position:absolute;right:-10px;top:-7px;border-radius:50%;width:20px;height:20px;background:'+fg,'')))
 const times=row(field('播放进度',28)+field('音质',28)+field('歌曲时长',28),spread+'opacity:.63')
 const keys=['Repeat','SkipBack','Pause','SkipForward','ListMusic']
 const controls=row(keys.map((k,i)=>g(k,i===2?96:62).replace('fill="none"',i>0&&i<4?'fill="currentColor"':'fill="none"')).join(''),spread+'margin:103px 0 134px;opacity:.85')
 const tools=row(['Smartphone','Lightbulb','Feather','Info','Ellipsis'].map(k=>g(k,48)).join(''),spread+'opacity:.53')
 return d('text-align:center;padding:41px 24px 76px;min-height:2060px;display:flex;flex-direction:column;background:radial-gradient(ellipse 65% 64% at 50% 0%,'+glow+',transparent 95%),linear-gradient(0deg,'+bg+','+soft+'40)',
  status+head+tag+field('制作信息',37,'opacity:.39;margin-top:100px')+d('flex:1;display:flex;flex-direction:column;justify-content:center;margin:42px 0',lines)+d('margin:0 48px',social+bar+times+controls+tools))
}
