import "server-only";
import {cookies} from "next/headers";
import {createSession,endSession,sessionAccount} from "@/lib/accounts";
import {publicOrigin} from "@/lib/request-origin";
const cookieName="jlivin_session";
export async function getMemberUser(){
 const token=(await cookies()).get(cookieName)?.value;
 if(!token)return null;
 try{const user=sessionAccount(token);return user?{userId:user.id,email:user.email,displayName:user.email}:null}catch(e){console.error(e);return null}
}
export async function startSession(req:Request,userId:string){
 const {token,maxAge}=createSession(userId);
 (await cookies()).set(cookieName,token,{httpOnly:true,secure:publicOrigin(req).startsWith("https:"),sameSite:"lax",path:"/",maxAge});
}
export async function stopSession(){
 const jar=await cookies(),token=jar.get(cookieName)?.value;
 if(token)endSession(token);
 jar.delete(cookieName);
}
export function signInPath(returnTo="/?member=1"){return "/auth?next="+encodeURIComponent(returnTo)}
export function signOutPath(){return "/auth/signout"}
