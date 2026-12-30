export function safeReturn(raw:string|null|undefined,fallback="/?member=1"){
 if(!raw||!raw.startsWith("/")||raw.startsWith("//")||raw.includes("\\"))return fallback;
 try{const url=new URL(raw,"https://jlivin.invalid");if(url.origin!=="https://jlivin.invalid")return fallback;return url.pathname+url.search+url.hash}catch{return fallback}
}
