// Behind Docker or a reverse proxy req.url can carry the bind address
// (e.g. http://0.0.0.0:4567), so prefer the host the browser actually used.
const first=(value:string|null)=>value?.split(",")[0].trim()||"";
export function publicHost(req:Request){
 return first(req.headers.get("x-forwarded-host"))||first(req.headers.get("host"))||new URL(req.url).host;
}
export function publicOrigin(req:Request){
 const url=new URL(req.url),proto=first(req.headers.get("x-forwarded-proto"))||url.protocol.replace(":","");
 try{return new URL(proto+"://"+publicHost(req)).origin}catch{return url.origin}
}
