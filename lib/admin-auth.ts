import "server-only";
import {createHash,createHmac,timingSafeEqual} from "node:crypto";
import {cookies} from "next/headers";
import {publicHost,publicOrigin} from "./request-origin";
const digest=(s:string)=>createHash("sha256").update(s).digest();
const equal=(a:string,b:string)=>timingSafeEqual(digest(a),digest(b));
const signature=(key:string,expires:string)=>createHmac("sha256",key).update("admin:"+expires).digest("hex");
export async function authorizeAdmin(){
 const key=process.env.ADMIN_ACCESS_KEY,cookie=(await cookies()).get("jlivin_admin")?.value;
 if(!key||!cookie)return false;
 const [expires,sig]=cookie.split(".");
 if(!expires||!sig||!Number.isFinite(Number(expires))||Number(expires)<Date.now())return false;
 return equal(sig,signature(key,expires));
}
export async function loginAdmin(req:Request,password:string){
 const key=process.env.ADMIN_ACCESS_KEY;
 if(!key||!equal(password,key))return false;
 const maxAge=8*60*60,expires=String(Date.now()+maxAge*1000);
 (await cookies()).set("jlivin_admin",expires+"."+signature(key,expires),{httpOnly:true,secure:publicOrigin(req).startsWith("https:"),sameSite:"strict",path:"/",maxAge});
 return true;
}
export function sameOrigin(req:Request){const origin=req.headers.get("origin");if(!origin)return true;try{return new URL(origin).host===publicHost(req)}catch{return false}}
