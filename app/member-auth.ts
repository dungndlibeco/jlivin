import "server-only";
import {configured,sessionClient} from "@/lib/supabase/server";
export async function getMemberUser(){
 if(!configured())return null;
 try{const {data:{user},error}=await (await sessionClient()).auth.getUser();if(error||!user?.email||!user.email_confirmed_at)return null;
 return {userId:user.id,email:user.email,displayName:String(user.user_metadata?.full_name||user.user_metadata?.name||user.email)};
 }catch{return null}
}
export function signInPath(returnTo="/?member=1"){return "/auth?next="+encodeURIComponent(returnTo)}
export function signOutPath(){return "/auth/signout"}
