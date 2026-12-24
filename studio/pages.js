// One editorial composition per template. Image slots never share an upload.
import {mix,readable} from './colors.js?v=16'
const page=(name,sub,keys,photos)=>[name,sub,'BookOpen','文稿',keys,photos]
const frames=['画面一','画面二','画面三','画面四']
const group=(num,ratio)=>Object.fromEntries(frames.slice(0,num).map(k=>[k,ratio]))
export const pages={
 springfilm:page('春信四格','Letter from Spring · 横向底片',['春信抬头','春信尾词','正文','页脚'],group(4,1.78)),
 springfile:page('春日资料卡','竖排侧记 / 手札',['春信抬头','春信尾词','署名','资料标签','侧记','段首符号','正文'],{小景:1.78}),
 bloomstory:page('年少无名','雾面花影 / 三格横幅',['标题','花影落款','正文','译文'],group(3,1.84)),
 marginphoto:page('花序旁注','角标与细线 / 横版图文',['段首符号','正文','题记','图注'],{旁注照片:1.69}),
 windowcut:page('初遇取景框','First · 方形画页',['扉页英文','标题','题记','正文','译文','底部题签'],{取景照片:1.55}),
 stackprint:page('四季叠照','四张相纸 / 时间轴',['年表一','年表二','年表三','年表四','正文'],group(4,1.77)),
 skybirds:page('飞鸟三联画','竖幅底片 / 双侧题签',['标题','英文署名','左题签','右题签','画面注释','正文','译文'],group(3,.7)),
 coastbook:page('沿海长卷','纵向刊名 / 海岸札记',['长卷刊名','段首符号','标题','正文','译文','图注'],{海岸照片:.8}),
 cutfilm:page('未央切片','三段错位 / 右栏文字',['题记','章节','段首符号','正文','日期'],{切片上:4.5,切片中:4.5,切片下:4.5}),
 keepsake:page('黑白剪贴簿','留白书页 / 影像索引',['剪贴刊名','标题','题记','正文','译文','印字','图注'],{主照片:.67,小照片:1})
}
export const pageSeeds={
 春信抬头:'Letter from',春信尾词:'Spring',资料标签:'17 · ENFP · 火象狮子',侧记:'',段首符号:'J:',花影落款:'',图注:'',扉页英文:'First,',底部题签:'',
 年表一:'初春',年表二:'长夏',年表三:'秋分',年表四:'冬至',左题签:'',右题签:'',画面注释:'鳥會   /   離開   /   天空嗎',长卷刊名:'Young and unknown',剪贴刊名:'YOUNG AND UNKNOWN',印字:'夏'
}
export function composePage(s,c,has,{d,row,fill,word:w,img,text}){
 const {id,values:v}=s
 const fg=s.color||c.fg,bg=s.bg||c.bg
 const soft=mix(bg,fg,.075),muted=mix(fg,bg,.42),line='2px solid '+mix(fg,bg,.23),fine='2px solid '+mix(fg,bg,.58)
 const spring=s.tint?c.accent:readable('#8da54c',bg,3.1)
 const f=(n,value,css='')=>d('font-size:'+n+'px;line-height:1.55;'+css,value)
 const field=(k,n,css)=>v[k]?f(n,w(k),css):''
 const body=(size=34,css='')=>text(size,'line-height:'+(s.leading??1.83)+';'+css)
 const center=(size,css='')=>body(size,'text-align:'+(s.align||'center')+';'+css)
 const pic=(k,width,r=0)=>s.hiddenArt?.[id+':'+k]?'':img(k,width,Math.round(width/pages[id][5][k]),r)
 const flex=x=>d('flex:1;min-width:0',x)
 const hair=()=>d('flex:1;height:2px;background:currentColor;opacity:.45','')
 const tag=k=>field(k,25,'width:fit-content;max-width:100%;background:'+fg+';color:'+bg+';padding:4px 18px;letter-spacing:4px')
 const side=(k,n=22,h=340)=>{
  const length=Array.from(v[k]||'').length
  const height=Math.max(h,Math.ceil(length/2)*(n+4)*s.size/100)
  return field(k,n,'writing-mode:vertical-rl;max-height:'+height+'px;line-height:1.83;letter-spacing:3px')
 }
 const stem=d('width:15px;height:43px;background:'+spring+'4a','')
 const title=row(stem+f(35,'– '+w('春信抬头')+' <span style="color:'+spring+'">'+w('春信尾词')+'</span> –')+stem,'gap:14px;justify-content:center')
 const slices=(num,width,r=0)=>frames.slice(0,num).map(k=>pic(k,width,r)).join('')
 if(id==='springfilm'){
  const cell=k=>d('padding:23px;border-left:'+line+';border-right:'+line,pic(k,155,8))
  return d('padding:116px 61px 87px',title+center(31,'margin:64px 35px 76px')+
   row(frames.map(cell).join(''),'min-height:132px;justify-content:center;gap:0;border:'+line+';box-shadow:inset 3px 0 26px #0001')+
   field('页脚',20,'text-align:right;letter-spacing:5px;color:'+muted+';margin-top:47px;padding-top:27px;border-top:'+line))
 }
 if(id==='springfile'){
  const box=(left,right)=>row(d('border-right:'+line+';width:284px;display:grid;place-items:center;padding:23px 0;flex:none',left)+flex(right),'align-items:stretch;gap:0')
  const meta=row(f(31,'≫ '+w('署名'),'color:'+spring)+field('资料标签',28),'gap:12px;justify-content:flex-end;margin:27px 0 0')
  const heading=box(pic('小景',230,11),d('padding:24px 35px',title+meta))
  const aside=side('侧记',24,350)||side('春信尾词',24,350)
  const article=field('段首符号',25,'width:fit-content;max-width:100%;background:'+spring+'39;padding:0 30px 0 7px')+body(33,'margin-top:32px;line-height:'+(s.leading??2.1))
  return d('margin:88px 61px;border:'+line,heading+d('border-top:'+line,box(aside,d('padding:33px 34px 65px;min-height:390px',article))))
 }
 if(id==='bloomstory'){
  const shadow=d('position:absolute;left:0;right:0;top:0;height:400px;background:radial-gradient(ellipse at 23% 44%,#fff6,transparent 50%),linear-gradient(165deg,'+fg+'27,transparent);pointer-events:none','')
  const flower=(x,y,n)=>d('position:absolute;left:'+x+'px;top:'+y+'px;opacity:.19',
   '<svg width="'+n+'" height="'+n+'" viewBox="-90 -90 180 180" fill="currentColor">'+Array.from({length:13},(_,i)=>'<ellipse cx="0" cy="-46" rx="11" ry="35" transform="rotate('+i*360/13+')"/>').join('')+'</svg>')
  return d('position:relative;padding:190px 0 74px;text-align:center',shadow+flower(98,4,194)+flower(755,34,143)+
   field('标题',28,'letter-spacing:22px;margin-left:22px')+field('花影落款',19,'display:inline-block;background:'+fg+';color:'+bg+';padding:3px 14px')+
   row(slices(3,247),'gap:68px;justify-content:center;background:'+fg+'1d;padding:23px 44px;margin:12px auto 41px;border-block:'+line)+
   center(27,'padding:0 80px 18px;border-bottom:'+fine)+field('译文',23,'margin:17px 58px;letter-spacing:6px;color:'+muted))
 }
 if(id==='marginphoto'){
  const note=tag('段首符号')+d('position:relative;padding:32px 25px 32px 41px;border-left:'+fine+';background:linear-gradient(90deg,transparent,'+soft+');margin:20px 0',
   d('position:absolute;width:13px;height:13px;top:50%;left:-8px;border-radius:50%;background:currentColor;box-shadow:0 0 0 13px '+bg,'')+
   body(29)+field('题记',22,'margin-top:23px;color:'+muted))
  const frame=d('width:371px;border-right:'+fine+';padding:20px 18px 0 0',d('width:288px;border-top:'+fine+';margin:-21px 0 19px auto;height:1px','')+pic('旁注照片',351)+field('图注',20,'text-align:right;margin-top:13px'))
  return row(flex(d('border-block:'+fine+';padding:29px 12px 15px 40px',note))+frame,'padding:107px 30px 107px 0;gap:58px')
 }
 if(id==='windowcut'){
  const head=row(field('扉页英文',84,'font-style:italic')+field('标题',54)+hair()+[1,2,3].map(()=>d('width:23px;height:23px;flex:none;background:'+muted,'')).join(''),'gap:18px')
  const bracket='linear-gradient('+fg+','+fg+')'
  const frame=d('padding:23px 35px;margin:56px auto;width:798px;border-inline:3px solid;background:'+['left top','right top','left bottom','right bottom'].map(p=>bracket+' '+p+'/42px 3px no-repeat').join(','),pic('取景照片',722))
  return d('border-left:42px solid;padding:66px 56px 80px 43px',d('border-top:3px solid;border-right:2px solid;padding:13px 60px 44px 0',head+
   field('题记',27,'margin:18px 0;max-width:710px')+frame+tag('底部题签')+body(33,'margin:29px 0 20px')+field('译文',25,'color:'+muted)))
 }
 if(id==='stackprint'){
  const marks=['年表一','年表二','年表三','年表四']
  const cards=frames.map((key,i)=>{
   const a=[10,-12,6,-2][i],photo=pic(key,487)
   if(!photo)return ''
   return d('position:relative;width:487px;margin:'+(i?'-65px':'0')+' 0 0 '+[100,28,107,84][i]+'px;transform:rotate('+a+'deg);box-shadow:0 17px 31px #0004',photo.replace('<img ','<img data-tilt="'+a+'" '))
  }).join('')
  const timeline=d('width:198px;border-left:'+fine+';display:flex;flex-direction:column;justify-content:space-around;align-self:stretch',marks.map(k=>row(d('width:20px;height:20px;flex:none;background:'+fg+';border-radius:50%','')+field(k,26),'margin-left:-11px;gap:19px')).join(''))
  return d('padding:36px 28px;background:'+mix(bg,fg,.76),d('padding:0 0 57px;background:linear-gradient(90deg,'+bg+' 20%,'+edgeTone()+' 20% 58%,'+bg+' 58%)',
   row(flex(d('margin:89px 0 94px 66px;min-height:675px',cards))+timeline,'align-items:stretch')+body(30,'padding:45px 54px;background:'+bg+';border-top:'+fine+';margin:0 39px')))
 }
 function edgeTone(){return mix(bg,fg,.36)}
 if(id==='skybirds'){
  const centerPanel=d('width:649px',field('标题',47,'letter-spacing:9px')+field('英文署名',19,'margin:8px 0 50px;letter-spacing:3px')+
   row(slices(3,176),'gap:23px;border:2px solid;padding:30px 35px;justify-content:center')+
   field('画面注释',21,'letter-spacing:8px;margin-top:23px'))
  const margin=(key)=>d('width:132px;display:grid;place-items:center',side(key,21,316))
  return d('padding:65px 40px;text-align:center;background:linear-gradient(111deg,transparent 58%,'+fg+'27)',row(margin('左题签')+centerPanel+margin('右题签'),'justify-content:space-between')+center(29,'margin:46px 88px 12px')+field('译文',20,'letter-spacing:5px;opacity:.7'))
 }
 if(id==='coastbook'){
  const spine=d('padding:24px 23px;width:146px;border-left:2px solid;border-right:10px double;align-self:stretch;display:grid;place-items:center',
   field('长卷刊名',49,'writing-mode:vertical-rl;letter-spacing:2px;font-style:italic;line-height:1.33'))
  const article=tag('段首符号')+field('标题',42,'margin:26px 0')+body(29,'margin-top:28px')+field('译文',23,'border-top:'+fine+';margin-top:36px;padding-top:28px;opacity:.74')
  const frame=d('padding:23px 0 0 23px;border-left:'+fine+';border-top:'+fine+';width:303px',d('box-shadow:16px 15px 0 '+edgeTone(),pic('海岸照片',276))+field('图注',20,'margin-top:32px;text-align:right'))
  return row(spine+flex(article)+frame,'min-height:766px;gap:41px;padding:0 55px 0 70px;background:linear-gradient(90deg,'+fg+'18,transparent 20%)')
 }
 if(id==='cutfilm'){
  const strips=['切片上','切片中','切片下'].map((k,i)=>d('margin:21px 0 21px '+[38,0,61][i]+'px',pic(k,342))).join('')
  return d('padding:95px 42px',row(hair()+field('题记',23,'max-width:760px')+hair())+
   row(d('width:405px',strips)+side('章节',25,346)+flex(d('padding:20px 32px;border-right:'+fine,tag('段首符号')+body(26,'margin:18px 0')+field('日期',22,'opacity:.67'))),
   'padding:25px 22px 25px 0;margin-top:39px;gap:24px;background:linear-gradient(90deg,transparent 19%,'+soft+' 19%);border-bottom:'+fine))
 }
 if(id==='keepsake'){
  const note=d('background:'+bg+';padding:43px 31px;width:424px;border-top:5px solid',tag('剪贴刊名')+field('标题',42,'margin-top:53px')+body(29,'margin-top:21px')+
   field('译文',21,'border-top:'+fine+';padding-top:35px;margin-top:33px')+field('题记',22,'margin-top:41px'))
  const seal=field('印字',52,'width:fit-content;max-width:131px;padding:3px 21px;background:'+fg+';color:'+bg+';transform:rotate(-11deg);text-align:center;margin:25px 0 0 auto')
  const photo=d('border:2px solid;width:332px;padding:0 12px 20px 0',d('margin:-34px 0 0 21px',pic('主照片',303)))
  const inset=d('width:167px',field('图注',22,'text-align:right;margin-bottom:43px')+f(49,'↘')+pic('小照片',157))
  return row(d('border-right:2px solid;padding:70px 24px 51px 29px',note+seal)+photo+inset,'background:linear-gradient(123deg,'+fg+'49,'+fg+'0a 49%,'+fg+'42);padding:44px 21px;gap:24px')
 }
}
