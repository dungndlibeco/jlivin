import "server-only";
import { getMemberUser } from "@/app/member-auth";
import { cookies } from "next/headers";
import { publicHost } from "./request-origin";
const enc=new TextEncoder();
const allowed=(email:string)=> (process.env.ADMIN_EMAILS||"").split(",").map(x=>x.trim().toLowerCase()).includes(email.toLowerCase());
function bytesEqual(a:string,b:string) { const x=enc.encode(a),y=enc.encode(b); let diff=x.length^y.length; for(let i=0;i<Math.max(x.length,y.length);i++)diff|=(x[i]||0)^(y[i]||0); return diff===0; }
async function signature(value:string) {
  if(!process.env.ADMIN_ACCESS_KEY) throw new Error("Admin key not configured");
  const key=await crypto.subtle.importKey("raw",enc.encode(process.env.ADMIN_ACCESS_KEY),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const sig=await crypto.subtle.sign("HMAC",key,enc.encode(value));
  return Array.from(new Uint8Array(sig)).map(n=>n.toString(16).padStart(2,"0")).join("");
}
export async function authorizeAdmin() {
  const user=await getMemberUser(); const cookie=(await cookies()).get("jlivin_admin")?.value;
  if(!user||!allowed(user.email)||!cookie||!process.env.ADMIN_ACCESS_KEY)return false;
  const [expires,sig]=cookie.split(".");
  if(!expires||!sig||!Number.isFinite(Number(expires))||Number(expires)<Date.now())return false;
  return bytesEqual(sig,await signature(user.userId+":"+expires));
}
export async function loginAdmin(password:string) {
  const user=await getMemberUser();
  if(!user||!allowed(user.email)||!process.env.ADMIN_ACCESS_KEY||!bytesEqual(password,process.env.ADMIN_ACCESS_KEY)) return false;
  const exp=String(Date.now()+8*60*60*1000),sig=await signature(user.userId+":"+exp);
  (await cookies()).set("jlivin_admin",exp+"."+sig,{httpOnly:true,secure:true,sameSite:"strict",path:"/",maxAge:8*60*60});
  return true;
}
export function sameOrigin(req:Request){ const origin=req.headers.get("origin"); if(!origin)return true; try{return new URL(origin).host===publicHost(req)}catch{return false} }
