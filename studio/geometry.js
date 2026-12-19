// All layers stay in export pixels until the final transform. In WebKit,
// resizing an SVG image can leave its foreignObject at its intrinsic scale.
export const pageWidth=1080
export function positionProof(frame,proof,poster,page,z){
 const w=pageWidth+'px',h=page.height+'px'
 Object.assign(frame.style,{width:pageWidth*z+'px',height:page.height*z+'px',background:page.bg})
 Object.assign(proof.style,{width:w,height:h,transform:'scale('+z+')'})
 Object.assign(poster.style,{width:w,height:h})
}
export function positionPhoto(button,box){
 const {left,top,width,height,pad,radius}=box
 Object.assign(button.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px',padding:pad+'px',borderRadius:radius+'px'})
}
export function svgURL(page,top=0,height=page.height){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${pageWidth}" height="${height}"><rect width="100%" height="100%" fill="${page.glass||page.leaf?'none':page.bg}"/><foreignObject y="${-top}" width="${pageWidth}" height="${page.height}">${page.content}</foreignObject></svg>`
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}

// iOS uses the computed font size when deciding whether to zoom on focus.
// Increase the layout box in the same proportion as its native text size,
// then scale just that control back to the user's chosen reading size.
export function entrySize(value){
 const px=Math.max(11,Math.min(26,Number(value)||14))
 const native=Math.max(16,px)
 return {px,native,scale:px/native,extent:100*native/px}
}
