import {panels,panelInk,panelSeeds,composePanel} from './panels.js?v=23'

export const prints={
 tilt:['斜光书摘','暖纸 · 斜拍引句','Quote','文字',['正文','出处'],{}],
 mistlake:['雾湖留白','横幅 · 双语引句','Image','艺术',['正文','译文','署名','英文署名'],{湖景:3}],
 ripple:['泪的涟漪','水纹 · 概念海报','Droplet','艺术',['主字','边题','题记','正文','译文','水纹注脚','索引词'],{}],
 contents:['翻页目录','斜拍书页 · 双章节','BookOpen','文字',['目录名','目录英文','上篇标题','上篇页码','正文','下篇标题','下篇页码','下篇摘要','页码'],{目录插图:2.76}],
 petals:['花枝扉页','花卉线描 · 竖题 / 首字下沉','Flower2','文字',['标题','章节','题记','正文'],{花枝:1.86}],
 stitched:['手缝诗集','棉线装订 · 书口与藏书印','BookMarked','文字',['书名','章节','标题','正文','署名','印文','页码'],{小插画:1.85}],
 librarycard:['借阅卡','图书馆 · 旧纸与日期戳','Library','文字',['馆藏栏','藏书编号','书名','署名','借阅人','借阅日期','归还日期','正文','馆藏印'],{}],
 ...panels
}
export const printSeeds={
 英文署名:'',主字:'泪',边题:'[ colorless tears ]',水纹注脚:'一 圈 又 一 圈',索引词:'RIPPLE',
 目录名:'目录',目录英文:'CONTENTS',上篇标题:'第一章',下篇标题:'第二章',上篇页码:'001',下篇页码:'055',下篇摘要:'',
 印文:'藏書',馆藏栏:'市立图书馆',藏书编号:'No. 0148',借阅人:'',借阅日期:'06. 12',归还日期:'JUN 26',馆藏印:'阅览室',
 ...panelSeeds
}
export const printInk={
 tilt:['#e8dfcb','#38332b'],mistlake:['#ffffff','#302e2d'],ripple:['#fefefe','#373739'],
 contents:['#ffffff','#26262b'],petals:['#ffffff','#262624'],stitched:['#faf6eb','#232b33'],librarycard:['#f5e9ce','#383329'],
 ...panelInk
}
export const stockDefaults={leaf:[32,29],tilt:[83,0],contents:[26,22],petals:[10,0],stitched:[46,9],librarycard:[67,4]}

const path=points=>'<path d="'+points+'"/>'
function pool(){
 const rings=Array.from({length:10},(_,i)=>{
  const rx=10+13*i+1.5*i*i,ry=rx*(.17+i*.017)
  return '<ellipse cx="278" cy="'+(153+i*i*.38)+'" rx="'+rx+'" ry="'+ry+'" stroke-dasharray="'+
   [rx*1.24,rx*.3,rx*2.9,rx*.06,rx*1.4,rx*2].join(' ')+'" stroke-dashoffset="'+(i%4)*rx*.26+'" opacity="'+(.38+i*.05)+'"/>'
 }).join('')
 return '<svg width="570" height="390" viewBox="0 0 570 390" stroke="currentColor" stroke-width="1.45" fill="none">'+
  path('M278 39 C278 53 257 82 278 82 C298 82 278 54 278 39 Z M273 71 Q272 76 277 77')+
  rings+'<g opacity=".56" stroke-dasharray="8 7">'+path('M22 268 C54 312 128 277 204 326 M322 367 C426 312 502 366 552 249')+'</g></svg>'
}
export function composePrint(s,c,has,helpers){
 if(panels[s.id])return composePanel(s,c,has,helpers)
 const {d,row,fill,img,text,word:w,span}=helpers
 const {id,values:v,night}=s
 const fg=s.color||c.fg
 const f=(key,size,css='')=>v[key]?d('font-size:'+size+'px;line-height:1.5;'+css,w(key)):''
 const art=(k,width)=>s.hiddenArt?.[id+':'+k]?'':img(k,width,Math.round(width/prints[id][5][k]))
 const angled=(deg,css,html)=>d('position:relative;'+css,html).replace('<div ','<div data-turn="'+deg+'" ')
 const edge=(css)=>d('position:absolute;pointer-events:none;'+css,'')
 const wax=s.tint?c.accent:night?'#e9a49a':'#9b3c2d'
 if(id==='tilt'){
  const desk=edge('bottom:0;left:0;width:100%;height:148px;background:repeating-linear-gradient(65deg,#322c27aa,#322c2766 2px,#c9bba5aa 4px);clip-path:polygon(0 15%,37% 100%,0 100%)')+
   edge('bottom:0;right:0;height:520px;width:138px;background:linear-gradient(102deg,#16161d 57%,#070912 58% 63%,#1b1c29 64%);clip-path:polygon(100% 0,100% 100%,22% 100%)')
  return d('position:relative;overflow:hidden;padding:470px 0 500px;min-height:1440px;background:linear-gradient(107deg,#ffeec432,transparent 36%,#17111b38)',desk+
   angled(18,'width:784px;margin:auto',text(36,'line-height:'+(s.leading??1.68))+f('出处',33,'text-align:right;margin:28px 0 0 50px')))
 }
 if(id==='mistlake'){
  const banner=art('湖景',960)
  const quote=d('position:relative;display:inline-block;max-width:100%;font-size:40px;line-height:'+(s.leading??1.42)+';text-align:'+(s.align||'left'),
   d('position:absolute;top:-41px;left:-65px;font-size:80px','“')+span('正文')+d('position:absolute;bottom:-62px;right:-55px;font-size:80px','”'))
  return d('display:flex;flex-direction:column;min-height:1440px;padding:330px 60px 84px',banner+
   d('margin:'+(banner?263:156)+'px 112px 148px 168px',quote+f('译文',29,'line-height:1.2;margin-top:44px;opacity:.8'))+fill+
   row(f('署名',36)+f('英文署名',15,'letter-spacing:2px;max-width:178px'),'justify-content:flex-end;gap:10px;padding-right:74px'))
 }
 if(id==='ripple'){
  const rule=edge('top:204px;left:0;width:100%;border-top:3px double currentColor;opacity:.45')
  const halo=edge('top:78px;left:116px;width:260px;height:271px;border:6px solid;border-radius:43% 56% 53% 48%;transform:rotate(31deg);filter:blur(5px);opacity:.12')+
   edge('top:264px;left:-74px;width:1043px;height:650px;border:7px solid;border-radius:50%;transform:rotate(-23deg);filter:blur(5px);opacity:.06')
  const dots=edge('right:0;top:230px;width:550px;height:550px;background:radial-gradient(currentColor 1.3px,transparent 2px) 0 0 / 33px 33px;opacity:.11')
  const label=f('边题',23,'text-align:right;letter-spacing:2px;font-style:italic;opacity:.65')+d('height:1px;width:95px;background:currentColor;margin:9px 0 0 auto','')
  const glyph=f('主字',204,'line-height:1.16;margin-bottom:106px;text-shadow:12px 31px 16px '+fg+'51,-11px -18px 8px '+fg+'2f;opacity:.83')
  return d('position:relative;overflow:hidden;min-height:748px;padding:82px 63px 72px 125px',rule+halo+dots+
   row(d('width:300px;position:relative',glyph+f('译文',16,'font-style:italic;margin-left:8px')+text(23,'margin:38px 0 44px')+f('索引词',13,'letter-spacing:23px;opacity:.7'))+
    d('flex:1;min-width:0;position:relative',label+f('题记',16,'margin:129px 0 -26px -49px;width:280px;opacity:.7')+
     d('margin:24px 0 0 -18px',pool())+f('水纹注脚',16,'margin:-126px 25px 45px auto;width:210px;transform:rotate(-13deg);text-align:right;letter-spacing:4px')),
   'gap:32px;align-items:flex-start'))
 }
 if(id==='contents'){
  const chapter=(title,num,body)=>d('margin:54px 0 0;text-align:center',f(title,31)+
   d('height:1px;width:74px;background:currentColor;margin:8px auto;opacity:.7','')+f(num,19,'margin-bottom:19px')+
   (body==='正文'?text(25,'line-height:'+(s.leading??1.76)):f(body,25,'text-align:left;line-height:'+(s.leading??1.76))))
  const shelf=edge('top:-169px;right:-98px;width:122%;height:272px;transform:rotate(12deg);background:linear-gradient(180deg,#7d797433,#312e2b44),repeating-linear-gradient(178deg,#b5ada5,#c1bdb7 4px,#bab1a9 7px);border-bottom:4px solid #332f2c;box-shadow:0 56px 21px #0006')
  const curl=edge('top:-235px;left:-680px;bottom:-196px;width:620px;border-radius:0 168px 0 0;background:linear-gradient(97deg,#888,'+(night?'#343436,#151515':'#eeeeee 45%,#d1d1d1')+');box-shadow:10px 0 11px #0007,38px 0 56px #0001')
  const sheet=edge('top:-102px;left:-76px;bottom:-96px;right:-83px;background:linear-gradient(92deg,#0004,transparent 7%,#00000005 85%,#0001);box-shadow:0 0 8px #0002,3px 4px 0 #888,6px 6px 0 #ddd,9px 9px 0 #999,14px 12px 0 #ccc,24px 20px 17px #0003')
  const wide=art('目录插图',384)
  return d('position:relative;overflow:hidden;padding:325px 0 185px;min-height:1440px',shelf+edge('left:0;bottom:0;height:192px;width:590px;background:#191918;clip-path:polygon(0 0,95% 100%,0 100%)')+
   angled(18,'margin:auto;width:662px',sheet+curl+
    d('position:relative;text-align:center',wide?d('width:384px;margin:0 auto 19px',wide):'')+
    f('目录名',34,'letter-spacing:13px;text-align:center')+d('width:54px;height:1px;background:currentColor;margin:26px auto 12px','')+f('目录英文',20,'text-align:center;letter-spacing:1px')+
    chapter('上篇标题','上篇页码','正文')+chapter('下篇标题','下篇页码','下篇摘要')+f('页码',19,'text-align:center;margin-top:81px')))
 }
 if(id==='petals'){
  const title=row(f('标题',53,'width:1.1em;line-height:1.17')+f('章节',21,'width:1.1em;line-height:1.28;margin-top:80px'),'align-items:flex-start;gap:36px;max-width:250px')
  const cap='<style>.opening [data-copy]{display:block}.opening [data-copy]::first-letter{float:left;line-height:1;margin:0.05em .12em 0 0;font-size:2.9em}</style>'
  return d('padding:92px 110px 117px;min-height:1080px',row(title+fill+d('width:610px',art('花枝',610)+f('题记',25,'padding-left:84px;line-height:1.99;margin-top:12px')),'align-items:flex-start;margin:0 0 88px 35px')+
   cap+'<div class="opening">'+text(30,'line-height:'+(s.leading??1.98))+'</div>')
 }
 if(id==='stitched'){
  const seam=edge('left:0;top:0;bottom:0;width:91px;background:linear-gradient(90deg,#0003,transparent 7%,#0001 72%,#0003 88%,transparent);border-right:1px solid #0002')+
   edge('left:0;width:91px;top:111px;bottom:111px;border-right:6px double '+wax+';background:radial-gradient(circle at 87px 7px,#352318 5px,transparent 9px) 0 0 / 90px 210px,linear-gradient(179deg,transparent 5px,'+wax+' 6px 9px,transparent 11px) 0 0 / 90px 210px')
  const stamp=f('印文',32,'width:1.6em;line-height:1.14;padding:8px 3px;transform:rotate(-6deg);text-align:center;border:4px double;border-radius:6px;color:'+wax)
  return d('position:relative;min-height:1410px;display:flex;flex-direction:column;padding:95px 105px 94px 196px;box-shadow:inset -14px 0 8px #0001',seam+
   row(f('书名',26,'letter-spacing:6px')+fill+f('章节',24),'border-bottom:4px double;padding-bottom:19px')+
   f('标题',66,'margin-top:135px;letter-spacing:6px')+
   (has('小插画')?d('margin-top:70px',img('小插画',510,276)):'')+
   text(37,'margin:94px 0 120px;line-height:'+(s.leading??2.1))+fill+row(f('页码',29)+fill+f('署名',32)+stamp))
 }
 if(id==='librarycard'){
  const line='2px solid '+fg+'52'
  const date=f('归还日期',40,'letter-spacing:3px;color:'+wax+';transform:rotate(-6deg);border:4px solid;border-radius:9px;padding:0 18px;opacity:.87')
  const meta=(x,y,z)=>row([x,y,z].map((item,i)=>d('width:'+([26,34,40][i])+'%;padding:24px 12px;'+(i?'border-left:'+line:''),item)).join(''),'gap:0;border-bottom:'+line+';text-align:center;font-size:29px')
  return d('min-height:1330px;padding:77px 79px;box-shadow:inset 0 0 91px #84612d40',
   row(f('馆藏栏',47,'letter-spacing:6px')+fill+f('藏书编号',30),'padding-bottom:22px;border-bottom:6px double')+
   row(d('width:176px;font-size:26px;letter-spacing:5px','TITLE')+f('书名',42),'padding:38px 0 18px;border-bottom:'+line)+
   row(d('width:176px;font-size:26px;letter-spacing:5px','AUTHOR')+f('署名',35),'margin:30px 0 59px;padding-bottom:18px;border-bottom:'+line)+
   d('border:2px solid;border-bottom:0',meta('借出日期','读者签名','应还日期')+meta(f('借阅日期',32),f('借阅人',34),date))+
   d('font-size:23px;margin:82px 0 35px;letter-spacing:6px','READING NOTES   /   摘录')+
   text(35,'min-height:370px;line-height:'+(s.leading??2.08)+';background:repeating-linear-gradient(transparent 0 calc('+(s.leading??2.08)+'em - 2px),'+fg+'42 calc('+(s.leading??2.08)+'em - 2px) '+(s.leading??2.08)+'em)')+
   row(d('height:59px;width:200px;background:repeating-linear-gradient(90deg,currentColor 0 2px,transparent 2px 7px,currentColor 7px 13px,transparent 13px 15px,currentColor 15px 18px,transparent 18px 26px)','')+fill+f('馆藏印',31,'border:7px double;color:'+wax+';padding:5px 24px;transform:rotate(-9deg);letter-spacing:5px'),'margin-top:65px'))
 }
}
