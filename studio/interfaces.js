// Each screen is a printable composition. Values are bound later as text nodes.
export function screen(s,c,has,u){
 const {values:v,id,night}=s
 const {d,row,fill,glyph:g,img,text,word:w,span}=u
 const {bg,line,soft,muted,fg,accent}=c
 const hair='2px solid '+line
 const ink=(day,dark)=>s.tint?accent:night?dark:day
 const tag=(body,size=36,css='')=>d('font-size:'+size+'px;line-height:1.45;min-width:0;'+css,body)
 const field=(key,size,css)=>v[key]?tag(w(key),size,css):''
 const dim=(body,n=32,css='')=>tag(body,n,'color:'+muted+';'+css)
 const spread=(body,css='')=>row(body,'justify-content:space-between;'+css)
 const inset=(body,css='')=>d('padding:0 48px;'+css,body)
 const face=(k,size)=>img(k,size,size,size/2)
 const photo=(key,width,ratio,r=0)=>has(key)?img(key,width,Math.round(width/ratio),r):''
 const pill=(body,css='')=>row(body,'border-radius:90px;gap:14px;padding:15px 29px;font-size:34px;'+css)
 const clock=g('Clock3',34)
 const item=(icon,label,active=false)=>d('display:flex;flex-direction:column;align-items:center;gap:12px;color:'+(active?fg:muted),g(icon,48)+tag(label,27))
 const count=Array.from(v.正文||'').length

 if(id==='wiki'){
  const blue=ink('#315fa8','#91b9ff')
  const sky=ink('#f1f5fa','#172231')
  const globe=d('position:relative;display:grid;place-items:center;width:96px;height:96px;border:2px solid '+line+';border-radius:50%;background:radial-gradient(circle at 32% 21%,'+bg+','+line+')',tag('W',60,'line-height:1;letter-spacing:-4px')+d('position:absolute;right:-2px;top:3px;color:'+blue,g('Languages',30)))
  const brand=row(g('Menu',51)+globe+d('min-width:0',tag('WIKIPEDIA',46,'letter-spacing:3px;line-height:1.18')+dim('自由的百科全书',24,'letter-spacing:6px'))+fill+g('Search',51)+g('CircleUserRound',53),'padding:32px 43px;gap:31px')
  const search=row(g('Search',37)+tag(v.搜索词?w('搜索词'):v.词条?w('词条'):'搜索维基百科',34,'flex:1;color:'+muted)+tag('搜索',34,'border-left:'+hair+';padding:14px 30px;background:'+soft),'border:2px solid '+muted+';border-radius:8px;padding-left:24px;overflow:hidden')
  const tabs=row(tag('条目',36,'border-bottom:6px solid '+blue+';padding:26px 0 21px;color:'+blue)+dim('讨论',36)+fill+g('Languages',45)+g('Star',43)+g('History',44)+g('Ellipsis',45),'gap:39px;border-bottom:'+hair+';margin:12px 0 41px')
  const name=row(tag(v.词条?w('词条'):v.标题?w('标题'):'条目',73,'line-height:1.25;flex:1')+d('color:'+blue,g('Pencil',42)))
  const heading=inset(search+tabs+name+field('外文名',36,'color:'+muted+';margin-top:8px')+row(g('Globe',34)+tag('中文',32)+g('ChevronDown',31)+fill+g('Headphones',39)+g('Share2',38),'margin:26px 0 41px;color:'+blue+';gap:13px'))
  const facts=[['分类','分类'],['别名','别名'],['所在地','所在地']].filter(([,k])=>v[k]).map(([label,k])=>row(tag(label,33,'width:170px;color:'+muted)+field(k,35,'flex:1;color:'+blue),'padding:18px 31px;border-top:'+hair)).join('')
  const box=(has('条目图片')||facts||v.图注)?d('border:'+hair+';border-radius:12px;overflow:hidden;margin:0 48px 39px',photo('条目图片',980,1.55)+field('图注',30,'padding:20px 28px;text-align:center;color:'+muted+';background:'+soft)+facts):''
  const lead=field('摘要',42,'padding-left:32px;border-left:7px solid '+blue+';margin-bottom:40px;line-height:1.72')
  const navigator=row(g('List',46)+tag('目录',37)+g('ChevronDown',34)+fill+tag('01',31,'color:'+blue)+tag(v.标题&&v.词条?w('标题'):'概述',33,'max-width:560px;color:'+blue),'padding:25px 29px;background:'+(s.tint?soft:sky)+';border:'+hair+';border-radius:10px')
  const section=(key)=>row(g('ChevronDown',42)+tag(key,53,'flex:1')+d('color:'+blue,g('Pencil',38)),'border-bottom:2px solid '+muted+';padding:44px 0 18px;margin-bottom:28px')
  const notes=v.来源?section('参考资料')+row(tag('[1]',31,'color:'+blue)+field('来源',34,'flex:1')+g('ExternalLink',32),'align-items:flex-start'):''
  const end=row(g('History',43)+tag('修订历史',35)+fill+g('ChevronRight',40),'padding:32px 48px;background:'+soft+';border-top:'+hair)
  return brand+heading+box+inset(lead+navigator+section(v.标题&&v.词条?w('标题'):'概述')+text(42)+notes,'padding-bottom:60px')+end
 }

 if(id==='press'){
  const red=ink('#bd202a','#ff727a')
  const logo=d('width:76px;height:76px;display:grid;place-items:center;flex:none;border:3px solid '+red,d('width:49px;height:49px;border-radius:50%;background:'+red,''))
  const head=spread(g('Menu',54)+row(logo+tag(v.报头?w('报头'):'日刊通信',61,'letter-spacing:8px'))+row(g('Search',48)+g('Bell',47)),'padding:37px 40px 27px;border-top:12px solid '+red)
  const date=spread(dim(w('日期'),30)+tag('DIGITAL  EDITION',25,'letter-spacing:5px')+row(g('Newspaper',34)+tag('朝刊',31)),'padding:12px 43px 25px')
  const tabs=spread(['トップ','国内','国際','経済','文化','スポーツ'].map((k,i)=>tag(k,35,'padding:20px 0 15px;border-bottom:7px solid '+(i===4?red:'transparent'))).join(''),'background:'+(night?soft:'#19232f')+';color:white;padding:0 43px')
  const crumb=row(tag('速報',31,'padding:6px 20px;background:'+red+';color:'+bg)+tag(v.栏目?w('栏目'):'文化',33)+g('ChevronRight',27)+dim('記事',32)+fill+g('Bookmark',40)+g('Share2',40),'margin:41px 0 30px;gap:18px')
  const title=field('标题',71,'line-height:1.35;letter-spacing:1px;margin-bottom:22px')+field('副标题',42,'color:'+muted+';margin-bottom:30px')
  const byline=row(clock+dim(w('时间'),31)+fill+field('署名',34)+tag('記者',28,'border:'+hair+';padding:3px 12px;color:'+muted),'padding:15px 0 30px;gap:15px')
  const figure=photo('新闻图片',1080,1.75)+inset(field('图注',30,'margin-top:18px;color:'+muted))
  const listen=row(pill(g('Volume2',39)+'音声で聴く','color:'+red+';border:2px solid '+red)+dim('約 '+Math.max(1,Math.ceil(count/450))+' 分',31)+fill+dim('文字サイズ',28)+g('Minus',30)+tag('あ',37)+g('Plus',30),'padding:28px 0;border-block:'+hair+';margin:30px 0 37px;gap:17px')
  const related=v.関連記事?row(tag('関連記事',32,'color:'+red)+field('関連記事',36,'flex:1')+g('ChevronRight',40),'border-top:'+hair+';padding-top:34px;margin-top:47px'):''
  const dock=spread(item('Newspaper','ニュース',true)+item('Radio','速報')+item('TrendingUp','ランキング')+item('Bookmark','保存')+item('CircleUserRound','マイページ'),'border-top:'+hair+';padding:31px 69px 38px')
  return head+date+tabs+inset(crumb+title+byline)+figure+inset(listen+text(44)+related,'padding-bottom:57px')+dock
 }

 if(id==='letter'){
  const tint=ink('#d7e6ff','#334867'),blue=ink('#1952a3','#adccff')
  const logo='<svg width="61" height="48" viewBox="0 0 60 48"><path fill="#4285f4" d="M2 14L14 22V46H6Q2 46 2 42Z"/><path fill="#34a853" d="M46 22L58 14V42Q58 46 54 46H46Z"/><path fill="#ea4335" d="M2 14V8Q3 0 11 4L30 19 49 4Q57 0 58 8V14L30 35Z"/><path fill="#c5221f" d="M2 14V8Q3 0 11 4L14 6V23Z"/><path fill="#fbbc04" d="M46 6L49 4Q57 0 58 8V14L46 23Z"/></svg>'
  const head=row(g('Menu',49)+logo+tag('Gmail',47)+fill+g('Search',48)+face('头像',76),'padding:25px 42px;background:'+soft)
  const actions=row(g('ArrowLeft',54)+fill+g('Archive',47)+g('Trash2',47)+g('Mail',48)+g('Ellipsis',49),'gap:50px;padding:35px 45px;border-bottom:'+hair)
  const title=row(tag(v.标题?w('标题'):'（无主题）',60,'flex:1')+tag('收件箱',28,'border-radius:10px;background:'+soft+';padding:6px 15px')+g('Star',51),'margin:46px 0 59px')
  const sender=row(face('头像',116)+d('flex:1;min-width:0',row(field('署名',44)+dim(w('时间'),32),'align-items:baseline')+row(dim('收件人　'+w('收件人'),33)+g('ChevronDown',33),'gap:8px;color:'+muted))+row(g('Smile',44)+g('Reply',48)+g('EllipsisVertical',43),'gap:35px'))
  const meta=v.邮箱?row(g('Lock',31)+dim(w('邮箱'),31)+fill+tag('查看详情',29,'color:'+blue),'background:'+soft+';border-radius:15px;gap:17px;padding:21px 25px;margin:30px 0'):''
  const attachment=has('邮件附件')?d('margin-top:52px;border:'+hair+';border-radius:22px;overflow:hidden',photo('邮件附件',980,1.6)+row(g('Paperclip',41)+tag(v.附件名?w('附件名'):'附件',35,'flex:1')+g('Download',44)+g('HardDrive',43),'padding:25px 31px;background:'+soft)):''
  const respond=row(['回复','全部回复','转发'].map((k,i)=>pill(g(['Reply','ReplyAll','Forward'][i],42)+k,'flex:1;justify-content:center;border:2px solid '+muted+';padding:25px 0')).join('')+g('Smile',58),'margin:87px 0 58px')
  const dock=spread(d('text-align:center',pill(g('Mail',49),'background:'+tint+';color:'+blue+';padding:9px 54px')+tag('邮件',27,'margin-top:7px'))+item('Video','Meet'),'background:'+soft+';padding:23px 212px 32px')
  return head+actions+inset(title+sender+meta+text(43,'margin-top:47px')+attachment+respond)+dock
 }

 if(id==='icity'){
  const ground=s.tint?soft:night?'#1b1b1d':'#efeeee'
  const card=s.tint?bg:night?'#272729':'#fff'
  const ink=s.tint?fg:night?'#d7d7da':'#414145'
  const note=s.tint?muted:night?'#99999f':'#92939a'
  const head=row(g('ChevronLeft',56)+tag((v.日记名?w('日记名'):w('署名'))+' · 日记',45,'flex:1;text-align:center')+d('width:56px',''),'padding:34px 35px 37px;border-bottom:'+hair)
  const two=!!v.第二条正文?.trim()
  const entry=(second)=>{
   const key=second?'第二条正文':'正文',n=second?2:1
   const author=second?'第二条昵称':'署名',user=second?'第二条账号':'用户名'
   const profile=row(face(second?'对方头像':'头像',105)+d('flex:1',field(author,43)+(v[user]?tag('@'+w(user),31,'color:'+note):''))+d('color:'+note,g('Heart',40)),'margin-bottom:30px;gap:27px')
   const art=photo(second?'第二条配图':'日记配图',972,1.46,13)
   const weather=!second&&(v.地点||v.天气)?row(g('CloudSun',40)+tag([v.地点&&w('地点'),v.天气&&w('天气')].filter(Boolean).join('　'),33),'gap:12px;color:'+note+';margin-top:27px'):''
   const stamp=two?'Token: '+Array.from(v[key]||'').length+'t  •  #'+n+' Floor':['日期','星期','日记时间'].filter(k=>v[k]).map(w).join('  ')
   const meta=stamp?row(clock+tag(stamp,32),'margin:23px 0 29px;gap:12px;color:'+note):''
   const divider=d('width:2px;height:54px;background:'+line,'')
   const tools=spread(row(g('Heart',46)+'喜欢','gap:15px')+divider+row(g('BookmarkPlus',46)+'小纸条','gap:15px')+divider+row(g('Share',46)+'存为图片','gap:15px')+divider+g('Ellipsis',52),'font-size:39px;border-top:'+hair+';padding:31px 27px 0;color:'+note+';margin-top:29px;gap:10px')
   const copy=second?tag(span(key),41,'line-height:'+(s.leading??1.65)+';text-align:'+(s.align||'left')):field('标题',49,'margin-bottom:19px')+text(41,'line-height:'+(s.leading??1.65))
   return d('background:'+card+';padding:39px 38px 33px;margin:16px;border-radius:5px',profile+copy+(art?d('margin-top:25px',art):'')+(two?'':weather)+meta+tools)
  }
  const bar=row(d('border:'+hair+';border-radius:9px;flex:1;height:94px','')+d('border:'+hair+';border-radius:9px;padding:20px;color:'+note,g('Send',47)),'margin-top:64px;background:'+card+';padding:28px 38px 38px')
  return d('background:'+ground+';color:'+ink+';display:flow-root;padding-bottom:'+(two?0:18)+'px',head+entry(false)+(two?entry(true)+bar:''))
 }
}
