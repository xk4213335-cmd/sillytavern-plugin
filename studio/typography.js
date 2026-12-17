import {available,findFont} from './fonts.js?v=16'
export function fieldStyle(s,k){return s.styles?.[s.id+':'+k]||{}}
export function changeStyle(s,k,patch){
 const id=s.id+':'+k
 s.styles={...s.styles}
 if(patch)s.styles[id]={...s.styles[id],...patch}
 else delete s.styles[id]
}
export function forgetFont(s,id){
 if(s.font===id)delete s.font
 s.styles={...s.styles}
 for(const [key,value] of Object.entries(s.styles))if(value.font===id){
  const {font,...rest}=value
  s.styles[key]=rest
 }
}
export function familyOf(id){
 const f=findFont(id),face=available(id,'')
 return face?face.family+',system-ui':f.token||!id?'system-ui':f.id
}
export function fieldCSS(style){
 const result={}
 if(style.font)result['font-family']=familyOf(style.font)
 if(style.italic){
  result['font-style']='italic'
  result['font-synthesis']='style weight'
 }
 if(style.size)result['font-size']=style.size+'%'
 if(style.weight)result['font-weight']=String(style.weight)
 if(style.weight&&!style.italic)result['font-synthesis']=style.weight>=600?'weight':'none'
 if(style.spacing!=null)result['letter-spacing']=style.spacing+'px'
 if(style.color)result.color=style.color
 if(style.leading)result['line-height']=String(style.leading)
 return result
}
export function requests(s,keys,mainText){
 const groups=new Map()
 function append(id,value){
  if(!id||!value)return
  if(findFont(id).token||id.startsWith('file-'))groups.set(id,(groups.get(id)||'')+value)
 }
 append(s.font,mainText)
 for(const k of keys)append(fieldStyle(s,k).font,s.values[k])
 return groups
}
export function applyFields(root,s,pictures,src){
 // Bind text nodes without treating a user's text as markup or CSS.
 for(const el of root.querySelectorAll('*')){
  for(const attr of [...el.attributes])if(attr.value.includes('{{')){
   el.setAttribute(attr.name,attr.value.replace(/{{([^{}]+)}}/g,(_,k)=>pictures.has(k)?src(k):s.values[k]??''))
  }
 }
 const restyle=(span,key)=>{
  const style=fieldStyle(s,key)
  for(const [prop,v] of Object.entries(fieldCSS(style)))span.style.setProperty(prop,v,'important')
  if(style.leading&&span.parentElement?.childNodes.length===1)span.parentElement.style.lineHeight=style.leading
 }
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 const list=[]
 while(walker.nextNode())if(walker.currentNode.data.includes('{{'))list.push(walker.currentNode)
 for(const node of list){
  if(node.parentElement?.closest('style,script'))continue
  const parts=node.data.split(/{{([^{}]+)}}/g)
  node.replaceWith(...parts.map((k,i)=>{
   if(!(i%2))return k
   const value=String(s.values[k]??'')
   if(s.id==='wiki'&&['摘要','正文'].includes(k)&&value.includes('[[')){
    const el=document.createElement('span')
    el.dataset.field=k
    value.split(/\[\[([^\]\n]+)\]\]/g).forEach((str,i)=>{
     if(i%2===0)return el.append(str)
     const link=document.createElement('span')
     link.style.color=s.night?'#91b9ff':'#315fa8'
     link.textContent=str;el.append(link)
    })
    return el
   }
   if(!Object.keys(fieldStyle(s,k)).length)return value
   const el=document.createElement('span')
   el.dataset.field=k;el.textContent=value
   return el
  }).filter(part=>part!==''))
 }
 for(const el of root.querySelectorAll('[data-field]'))restyle(el,el.dataset.field)
}
