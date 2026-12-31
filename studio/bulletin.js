// Keep first-use acknowledgement independent of the active artwork and login.
export function setupBulletin(scope,tavern=false){
 const key='paperly:notice:'+scope
 const button=document.getElementById('bulletinButton')
 const sheet=document.createElement('dialog')
 sheet.id='paperlyBulletin'
 sheet.setAttribute('aria-labelledby','bulletinTitle')
 sheet.innerHTML=`
  <div class="bulletinBrand"><span>Paperly</span><small>NOTICE</small>
   <button type="button" aria-label="关闭通知" data-dismiss><i data-lucide="x"></i></button>
  </div>
  <h2 id="bulletinTitle">使用须知</h2>
  <div class="bulletinRule"><i data-lucide="bookmark"></i><div><b>严禁商用</b>
   <p>网页与酒馆插件的产图仅供自用、自玩。</p></div></div>
  <h3>模板参考与致谢</h3>
  <p>部分模板参考了以下小红书创作者的作品，以及 iOS 原生界面和 App 真实界面。</p>
  <div class="bulletinCredit"><span>🍠 Toumsil0867</span><span>🍠 49966985751　上善若水</span></div>
  <h3>图片与隐私</h3>
  <p>成图在你的手机或电脑上生成。Paperly 不会把导出的图片上传到云端。</p>
  <p>${tavern?'酒馆插件只在本机浏览器保留最近一份文字排版，含原文、配图及打码设置。可在「酒馆身份」中清空。':'访客作品仅存在当前浏览器。登录后主动保存作品时，文字、配图和排版设置会同步到你的账号云端。'}</p>
  <button class="primary" data-dismiss autofocus>我知道了</button>`
 document.body.append(sheet)
 lucide.createIcons()
 button.onclick=()=>sheet.showModal()
 for(const b of sheet.querySelectorAll('[data-dismiss]'))b.onclick=()=>sheet.close()
 let seen=false
 try{seen=localStorage.getItem(key)==='1'}catch{}
 if(!seen){
  sheet.showModal()
  try{localStorage.setItem(key,'1')}catch{}
 }
 return sheet
}
