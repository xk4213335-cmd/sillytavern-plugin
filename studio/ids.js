// LAN clients often use plain HTTP, where randomUUID and subtle may be absent.
export function localID(){
 if(globalThis.crypto.randomUUID)return globalThis.crypto.randomUUID()
 const bytes=crypto.getRandomValues(new Uint8Array(16))
 return Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('')
}
