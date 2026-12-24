import {mix} from './colors.js?v=16'
import {screenPhoto} from './screen-art.js?v=23'

const template=(name,sub,icon,fields,pics={})=>[name,sub,icon,'界面',fields,pics]
export const mono={
 talkroom:template('KakaoTalk · 私聊','카카오톡 / 收藏消息','MessagesSquare',['署名','聊天日期','消息时刻','正文','回信','已读时间'],{头像:1,聊天照片:1.45}),
 voom:template('LINE VOOM · 动态','タイムライン / 个人动态','MessageCircle',['署名','动态时间','正文','话题','点赞数','评论数','转发数'],{头像:1,动态照片:1.42}),
 locks:template('专注锁屏','iOS / 月相与通知','Moon',['锁屏日期','锁屏时钟','专注模式','通知应用','署名','消息时刻','正文'],{头像:1,通知缩图:1}),
 callsheet:template('最近通话','Phone / 연락처','Phone',['署名','用户名','通讯分组','通话类型','通话日期','通话时长','正文'],{头像:1}),
 workspace:template('Notion · 页面','工作区 / 属性和批注','PanelsTopLeft',['空间名','页面分组','标题','署名','页面状态','标签','页面日期','正文','批注'],{头像:1,页首照片:3.72}),
 issuebox:template('GitHub · 议题','Issue / 讨论记录','CircleDot',['用户名','项目名','标题','议题编号','议题状态','署名','动态时间','标签','正文','点赞数','评论数'],{头像:1,议题附件:1.86}),
 channel:template('Discord · 置顶','频道 / Pinned Messages','Hash',['频道名','聊天日期','署名','身份组','消息时刻','正文','点赞数','收藏数'],{头像:1,频道图片:1.68}),
 quicklook:template('访达 · 快速查看','macOS / Quick Look','Folder',['文档名','文件夹','文件类型','修改日期','正文','页码'],{文档插图:2.5}),
 reader:template('Safari · 阅读页','Browser / 阅读器','Compass',['域名','站点名','标题','署名','发布日期','阅读时长','正文'],{文章照片:1.88}),
 flight:template('航班实况','Wallet / 登机牌','Plane',['航班','起点代码','终点代码','起飞时间','抵达时间','出行日期','登机口','座位号','署名','正文'],{}),
 photoinfo:template('相册 · 拍摄详情','Photos / EXIF','Camera',['照片日期','照片时间','相机','照片编号','镜头','拍摄参数','地点','正文'],{相册主图:1.4}),
 bookstore:template('首尔书店 · 订单','주문 내역 / 包装留言','ShoppingBag',['订单号','订单状态','书名','作者名','订单金额','署名','正文','配送日期'],{图书封面:.69})
}
export const monoSeeds={
 聊天日期:'2026년 12월 19일 토요일',消息时刻:'오후 11:08',回信:'',已读时间:'오후 11:09',动态时间:'2h',锁屏日期:'12月19日 星期六',锁屏时钟:'11:08',专注模式:'勿扰模式',通知应用:'信息',
 通讯分组:'个人 · 手机',通话类型:'呼入电话',通话日期:'Saturday, Dec 19',通话时长:'17 分 02 秒',
 空间名:'Private',页面分组:'Journal',页面状态:'In progress',标签:'Daily',页面日期:'Dec 19, 2026',批注:'',
 项目名:'memories',议题编号:'128',议题状态:'Open',频道名:'after-hours',身份组:'MOD',
 文档名:'未命名.txt',文件夹:'Documents',文件类型:'纯文本文稿',修改日期:'12月19日  23:08',
 域名:'letter.example',站点名:'THE SUNDAY LETTER',发布日期:'DEC 19, 2026',阅读时长:'3 min read',
 航班:'OZ 108',起点代码:'ICN',终点代码:'NRT',起飞时间:'18:40',抵达时间:'21:00',出行日期:'19 DEC',登机口:'A12',座位号:'07A',
 照片日期:'12月19日',照片时间:'17:26',照片编号:'IMG_0412',相机:'iPhone 16 Pro',镜头:'主摄像头 · 24 mm   ƒ1.78',拍摄参数:'ISO 80   /   24 mm   /   0 ev   /   1/240 s',
 订单号:'NO. 2412-0318',订单状态:'배송 준비 중',订单金额:'₩ 18,000',配送日期:'12. 21 (월)'
}
export function composeMono(s,c,has,{d,row,fill,glyph:g,word:w,img,text}){
 const {id,values:v,night}=s
 const fg=s.color||c.fg,bg=s.bg||c.bg
 const sub=mix(bg,fg,night?.115:.05),gray=mix(fg,bg,.43),edge=mix(bg,fg,.16),line='2px solid '+edge
 const f=(n,str,css='')=>d('font-size:'+n+'px;line-height:1.41;'+css,str)
 const field=(key,n,css)=>v[key]?f(n,w(key),css):''
 const quiet=(x,n=32)=>f(n,x,'color:'+gray)
 const body=(n=39,css='')=>text(n,'line-height:'+(s.leading??1.65)+';'+css)
 const flex=x=>d('flex:1;min-width:0',x)
 const face=(n=93)=>img('头像',n,n,n/2)
 const card=(x,css='')=>d('background:'+bg+';padding:40px;border-radius:43px;'+css,x)
 const stack=(x,css='')=>d('padding:45px 50px;'+css,x)
 const picture=(k,n,r=0,css='')=>(has(k)||screenPhoto(id,k))&&!s.hiddenArt?.[id+':'+k]?d(css,img(k,n,Math.round(n/mono[id][5][k]),r)):''
 const bar=(x,css='')=>row(x,'padding:31px 42px;font-size:41px;'+css)
 const pill=(x,css='')=>row(x,'gap:12px;width:max-content;max-width:100%;border-radius:90px;padding:14px 30px;font-size:30px;background:'+sub+';'+css)
 const action=(icon,k)=>row(g(icon,43)+(field(k,33)||f(33,'0')),'gap:12px')
 const dots=g('Ellipsis',50),back=g('ChevronLeft',56),next=g('ChevronRight',36)
 const spacer='justify-content:space-between;gap:15px'
 const circle=(icon,n=77)=>d('display:grid;place-items:center;width:'+n+'px;height:'+n+'px;border-radius:50%;background:'+sub,g(icon,Math.round(.51*n)))
 const author=label=>row(face()+flex(field('署名',41)+quiet(label))+dots)
 if(id==='talkroom'){
  const head=bar(back+field('署名',42)+fill+g('Search')+g('Menu'),'gap:39px')
  const message=d('max-width:685px;background:'+bg+';padding:27px 37px;border-radius:0 39px 39px 39px',body())
  const main=row(face(98)+flex(field('署名',35,'margin-bottom:21px')+picture('聊天照片',620,34,'margin-bottom:15px')+row(message+quiet(w('消息时刻'),26),'align-items:flex-end;gap:14px')),'align-items:flex-start')
  const reply=v.回信?row(fill+quiet(w('已读时间'),26)+field('回信',38,'background:'+fg+';color:'+bg+';border-radius:36px 0 36px 36px;padding:27px 34px;max-width:676px'),'align-items:flex-end;margin-top:54px'):''
  return d('background:'+sub,head+stack(pill(w('聊天日期')+g('ChevronDown',27),'margin:0 auto 68px;background:'+edge+';font-size:26px')+main+reply,'min-height:880px')+
   bar(g('CirclePlus',54)+flex(row('메시지 입력'+fill+g('Smile',53)+g('Hash',47),'background:'+sub+';border:'+line+';color:'+gray+';padding:17px 34px;border-radius:58px;font-size:32px'))+g('Mic',53),'background:'+bg))
 }
 if(id==='voom'){
  return bar(back+f(51,'VOOM')+fill+g('Search')+g('UserRound'))+
   bar('おすすめ'+quiet('フォロー中',37)+fill+g('Plus',45),'gap:64px;border-bottom:'+line)+
   stack(author('友だち　·　'+w('动态时间'))+body(41,'margin:36px 0')+field('话题',32,'color:'+gray+';margin:20px 0')+
    picture('动态照片',980,36,'margin-top:28px')+
    row(action('Smile','点赞数')+action('MessageCircle','评论数')+action('Share2','转发数')+fill+g('Bookmark',44),'gap:53px;margin:43px 0 8px'))+
   bar(['House','MessageCircle','Play','Newspaper','Wallet'].map(x=>g(x,51)).join(''),spacer+';padding-inline:74px;border-top:'+line)
 }
 if(id==='locks'){
  const glass=bg+'be'
  const head=row(g('LockKeyhole',39)+fill+g('ChartNoAxesColumnIncreasing',42)+g('Wifi',42)+g('BatteryFull',54))
  const moon=d('width:207px;height:207px;border-radius:50%;background:radial-gradient(circle at 39% 31%,#fafafa,#b0b0b0 53%,#333 70%);box-shadow:inset -45px 4px 15px #171717;opacity:.83','')
  const widgets=row(moon+d('border-left:2px solid;padding-left:36px',row(g('Moon',40)+field('专注模式',31))+quiet('FOCUS    /    ON',24)),'justify-content:center;gap:53px;margin:38px auto 123px')
  const notice=card(row(face(107)+flex(row(field('通知应用',31)+fill+quiet(w('消息时刻'),28))+field('署名',38,'margin:12px 0')+body(35))+
   picture('通知缩图',126,22),'align-items:flex-start'),'background:'+glass+';text-align:left;box-shadow:0 15px 54px #0001,inset 0 2px #fff5')
  return d('padding:61px 42px 38px;text-align:center;background:radial-gradient(ellipse at 83% 35%,'+edge+',transparent 54%),linear-gradient(138deg,'+sub+' 12%,'+mix(bg,fg,.28)+' 68%,'+sub+')',head+
   field('锁屏日期',43,'margin-top:115px')+field('锁屏时钟',188,'line-height:1.17;letter-spacing:-6px')+widgets+notice+
   row(circle('Flashlight',103)+fill+circle('Camera',103),'margin:128px 30px 55px')+d('margin:auto;width:361px;height:11px;border-radius:11px;background:'+fg,''))
 }
 if(id==='callsheet'){
  const acts=['MessageCircle','Phone','Video','Mail'].map((icon,i)=>flex(d('text-align:center;padding:25px 0;border-radius:34px;background:'+bg,g(icon,47)+f(28,['信息','电话','视频','邮件'][i],'margin-top:7px')))).join('')
  return d('background:'+sub,bar(back+'Recents'+fill+'Edit')+stack(d('width:208px;margin:auto',face(208))+field('署名',69,'text-align:center;margin:24px 0 48px')+
   row(acts,'gap:18px')+card(quiet(w('通话日期'))+row(g('PhoneIncoming',45)+field('通话类型',39)+fill+quiet(w('通话时长')),'border-top:'+line+';margin-top:22px;padding-top:27px'),'margin:43px 0 29px')+
   card(quiet(w('通讯分组'))+field('用户名',41,'margin-top:12px')+d('margin-top:25px;border-top:'+line+';padding-top:32px',quiet('备注')+body(38,'margin-top:14px')))+
   card(row(g('Star',40)+'添加到个人收藏'+fill+next),'margin:27px 0 19px')))
 }
 if(id==='workspace'){
  const prop=(i,t,x)=>row(d('width:305px;color:'+gray,row(g(i,37)+t,'font-size:33px'))+flex(x),'margin:25px 0')
  return bar(g('Menu',46)+quiet(w('空间名')+'  /  '+w('页面分组'))+fill+g('Share',44)+dots)+picture('页首照片',1080)+
   stack(g('NotebookText',86)+field('标题',70,'margin:23px 0 44px')+
    prop('UserRound','Owner',row(face(51)+field('署名',35)))+prop('CircleDot','Status',pill(g('CircleDot',27)+w('页面状态')))+
    prop('Calendar','Date',field('页面日期',34))+prop('Tags','Tags',field('标签',31))+
    d('margin:47px 0 31px;padding:46px 0;border-top:'+line+';border-bottom:'+line,body(40))+
    row(g('MessageSquare',37)+(field('批注',32)||quiet('Add a comment…')),'align-items:flex-start'),'padding:57px 73px 92px')
 }
 if(id==='issuebox'){
  const tab=(icon,name)=>row(g(icon,37)+name,'gap:14px;font-size:34px')
  const tabs=row(tab('Code','Code')+tab('CircleDot','Issues')+tab('GitPullRequest','Pull requests')+dots,'gap:52px;padding:21px 41px 38px;border-bottom:'+line)
  const entry=d('border:'+line+';border-radius:23px;overflow:hidden',row(face(63)+field('署名',34)+quiet('commented '+w('动态时间'),29)+fill+dots,'padding:26px;background:'+sub)+
   d('padding:38px',body(38)+picture('议题附件',900,18,'margin-top:28px')+row(circle('Smile',60)+pill(action('ThumbsUp','点赞数'))+fill+action('MessageSquare','评论数'),'margin-top:40px')))
  return bar(back+g('GitBranch',48)+field('用户名',35)+' / '+field('项目名',35)+fill+g('Star',45))+tabs+
   stack(field('标题',63)+quiet('#'+w('议题编号'),45)+row(pill(g('CircleDot',34)+w('议题状态'),'background:'+fg+';color:'+bg)+pill(w('标签'))+fill+g('Settings',38),'margin:30px 0 51px')+entry+
    row(g('ArrowUpFromLine',35)+quiet('Subscribe')+fill+next,'margin:48px 0 30px'))
 }
 if(id==='channel'){
  const head=bar(back+g('Hash',50)+field('频道名',40)+fill+g('Search',48)+g('UsersRound',46),'border-bottom:'+line)
  return head+bar(g('Pin',39)+'Pinned Messages'+fill+g('X',44),'background:'+sub+';font-size:33px')+
   stack(row(fill+quiet(w('聊天日期'),28)+fill,'margin:24px 0 57px')+
    row(face(102)+flex(row(field('署名',41)+pill(w('身份组'),'font-size:22px;padding:4px 17px;border-radius:8px;background:'+fg+';color:'+bg)+quiet(w('消息时刻'),28),'flex-wrap:wrap')+
     body(39,'margin-top:12px')+picture('频道图片',850,27,'margin-top:30px')+row(pill(action('Heart','点赞数'))+pill(action('Star','收藏数'))+circle('Smile',65),'margin-top:28px')),'align-items:flex-start')+
     row(circle('Plus')+flex(pill(quiet('Message #'+w('频道名'))+fill+g('Smile',43),'width:100%;padding:20px 36px'))+circle('Mic'),'margin:135px 0 25px'))
 }
 if(id==='quicklook'){
  const traffic=row([1,2,3].map(()=>d('width:24px;height:24px;background:'+gray+';border-radius:50%','')).join(''),'gap:12px')
  return d('background:'+edge+';padding:112px 53px',card(bar(traffic+fill+field('文档名',34)+fill+g('Share',39)+g('Maximize2',38),'background:'+sub+';padding:30px 32px')+
   d('padding:64px 62px;min-height:771px',row(g('FileText',66)+flex(field('文档名',45)+quiet(w('文件类型'),29)))+picture('文档插图',850,7,'margin-top:46px')+body(37,'margin-top:47px'))+
   bar(g('Folder',36)+field('文件夹',29)+fill+quiet(w('修改日期'),26)+fill+field('页码',28),'background:'+sub),'padding:0;overflow:hidden;box-shadow:0 25px 96px #0003'))
 }
 if(id==='reader'){
  return bar(g('BookOpen',49)+fill+g('LockKeyhole',30)+field('域名',35)+fill+g('RotateCw',46),'background:'+sub+';margin:37px;border-radius:36px')+
   stack(field('站点名',28,'letter-spacing:7px;padding-bottom:29px;border-bottom:4px double')+field('标题',70,'margin:52px 0 33px')+
    row(field('署名',34)+fill+quiet(w('发布日期')+'    ·    '+w('阅读时长'),26),'margin-bottom:45px')+
    picture('文章照片',934,0,'margin-bottom:40px')+body(40,'margin-bottom:55px'),'padding:40px 73px')+
   bar(['ChevronLeft','ChevronRight','Share','BookOpen','Copy'].map(i=>g(i,51)).join(''),spacer+';padding:40px 75px;border-top:'+line)
 }
 if(id==='flight'){
  const stop=(a,b)=>d('text-align:center',field(a,89)+field(b,43))
  const meta=(label,key)=>d('',quiet(label,23)+field(key,38,'margin-top:13px'))
  const stub=d('height:111px;background:repeating-linear-gradient(90deg,currentColor 0 2px,transparent 2px 5px,currentColor 5px 11px,transparent 11px 17px,currentColor 17px 20px,transparent 20px 23px,currentColor 23px 32px,transparent 32px 39px)','')
  return d('background:'+sub+';padding:69px 58px 116px',row(back+'Wallet'+fill+circle('Ellipsis',62),'margin-bottom:70px')+
   card(bar(g('Plane',46)+field('航班',39)+fill+f(26,'BOARDING PASS','letter-spacing:5px'),'background:'+fg+';color:'+bg)+
    stack(row(stop('起点代码','起飞时间')+fill+g('Plane',71)+fill+stop('终点代码','抵达时间'))+row(meta('PASSENGER','署名')+meta('DATE','出行日期')+meta('GATE','登机口')+meta('SEAT','座位号'),spacer+';margin:75px 0 49px')+
    d('border-top:3px dashed '+edge+';padding-top:37px',row(g('Bell',34)+quiet('登机提醒',30))+body(37,'margin:23px 0 56px')+stub)),'padding:0;overflow:hidden;box-shadow:0 21px 56px #0001'))
 }
 if(id==='photoinfo'){
  return bar(back+fill+d('text-align:center',field('照片日期',41)+quiet(w('照片时间')))+fill+dots)+picture('相册主图',1080)+
   stack(body(38)+row(g('Camera',42)+field('照片编号',34)+fill+quiet('调整'),'margin:50px 0 26px')+
    d('padding:33px 42px;border-radius:30px;background:'+sub,field('相机',39)+quiet(w('镜头'))+field('拍摄参数',30,'border-top:'+line+';margin-top:29px;padding-top:23px'))+
    row(g('MapPin',41)+field('地点',36)+fill+next,'margin:38px 0 16px'))+
   bar(['Share','Heart','Info','SlidersHorizontal','Trash2'].map(i=>g(i,48)).join(''),spacer+';border-top:'+line+';padding-inline:75px')
 }
 if(id==='bookstore'){
  const cover=picture('图书封面',174,5)||d('border-left:9px solid '+gray+';width:174px;min-height:251px;padding:22px 17px;color:'+bg+';background:'+fg,f(17,'SEOUL\nBOOKS')+field('书名',25,'margin-top:54px'))
  return bar(back+fill+'주문 내역'+fill+g('ShoppingBag',48),'border-bottom:'+line)+stack(
   row(quiet(w('订单号'))+fill+field('订单状态',34)+next)+
   row(cover+flex(field('书名',49)+quiet(w('作者名'))+field('订单金额',37,'margin-top:53px')),'margin:41px 0;gap:52px')+
   row(g('Truck',43)+field('配送日期',36)+fill+quiet('도착 예정'),'padding-block:34px;border-block:'+line)+
   d('margin-top:53px;padding:40px;background:'+sub+';border-radius:28px',row(g('Gift',44)+'선물 메시지'+fill+g('Pencil',37))+body(37,'margin:42px 0 56px')+field('署名',33,'text-align:right'))+
   f(37,'배송 조회','text-align:center;background:'+fg+';color:'+bg+';padding:27px;margin:52px 0;border-radius:16px'))
 }
}
