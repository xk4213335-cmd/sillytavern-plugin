// Photo geometry is per slot. Keep the exported page ratio independent.
export const presets={'1:1':1,'4:3':4/3,'3:4':3/4,'4:5':.8,'16:9':16/9,'9:16':9/16,'3:2':1.5,'2:3':2/3,'5:4':1.25,'2:1':2,'21:9':21/9}
export function parseRatio(label){
 const [x,y,...rest]=String(label).split(':').map(Number)
 const r=x/y
 return !rest.length&&x>0&&y>0&&r>=.1&&r<=10?r:0
}
export function flexible(id,k){
 return typeof k==='string'&&!['背景图','唱片','黑胶唱片'].includes(k)&&!k.endsWith('头像')&&id!=='music'
}
export function editionRatio(s,k){
 const key=(k.startsWith('消息图片')?'chats':s.id)+':'+k
 const r=s.pics?.[key]?.ratio
 return flexible(s.id,k)&&Number.isFinite(r)&&r>0?r:0
}
export function ratioLabel(r){
 return Object.keys(presets).find(k=>Math.abs(r-presets[k])<.00001)||Number(r.toFixed(3))+':1'
}
export function cropChoices(dialog,initial,natural,change,preferred){
 const line=dialog.querySelector('p')
 const options={原图:natural,...presets}
 if(!Object.values(options).includes(initial))options['当前比例']=initial
 line.outerHTML='<div class="cropNote"><p>拖动取景，双指缩放</p><select id="cropRatio" aria-label="裁剪比例">'+[...Object.keys(options),'自定义'].map(label=>'<option>'+label+'</option>').join('')+'</select></div><div class="ratioPair" hidden><input aria-label="裁剪宽度" type="number" min="0.001" step="any" inputmode="decimal"><span>∶</span><input aria-label="裁剪高度" type="number" min="0.001" step="any" inputmode="decimal"><small>宽 ∶ 高</small></div>'
 const select=dialog.querySelector('#cropRatio'),pair=dialog.querySelector('.ratioPair')
 const [a,b]=pair.querySelectorAll('input')
 const confirm=dialog.querySelector('#apply')
 select.value=Object.keys(options).find(k=>options[k]===initial)||'当前比例'
 const custom=parseRatio(preferred)===initial&&preferred!==ratioLabel(initial)&&!Object.hasOwn(presets,preferred)
 if(custom)select.value='自定义'
 ;[a.value,b.value]=(custom?preferred:ratioLabel(initial)).split(':')
 let ratio=initial,label=preferred||ratioLabel(initial)
 function update(){
  const key=select.value
  pair.hidden=key!=='自定义'
  label=pair.hidden?ratioLabel(options[key]):a.value+':'+b.value
  ratio=pair.hidden?options[key]:parseRatio(label)
  confirm.disabled=!ratio
  pair.lastChild.textContent=ratio?'宽 ∶ 高':'限 1:10 至 10:1'
  if(ratio)change(ratio)
 }
 pair.oninput=select.onchange=update
 if(custom)pair.hidden=false
 return ()=>({ratio,label})
}
