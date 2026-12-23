// Keep each new platform's messages, images and author choices separate.
export const discussion=s=>['xchain','weverse','reviews','naver','pinboard'].includes(s?.id)
export const replies=s=>discussion(s)?s.discussions?.[s.id]??(['weverse','xchain'].includes(s.id)?[1]:[]):s.replies??[1]
export const prefix=(n,s)=>'评论'+(discussion(s)?s.id:'')+n
export function setReplies(s,ids){
 if(discussion(s))s.discussions={...s.discussions,[s.id]:ids}
 else s.replies=ids
}
