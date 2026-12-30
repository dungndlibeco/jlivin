import "server-only";
// In-memory is enough: the site runs as a single container.
const attempts=new Map<string,{count:number;until:number}>();
const windowMs=15*60*1000;
export const clientIp=(req:Request)=>req.headers.get("cf-connecting-ip")||req.headers.get("x-forwarded-for")?.split(",")[0].trim()||"direct";
export function tooMany(key:string,limit=10){
 const now=Date.now();
 if(attempts.size>5000)for(const [k,v] of attempts)if(v.until<now)attempts.delete(k);
 const entry=attempts.get(key);
 if(!entry||entry.until<now){attempts.set(key,{count:1,until:now+windowMs});return false}
 return ++entry.count>limit;
}
export const clearAttempts=(key:string)=>{attempts.delete(key)};
