import {NextResponse} from "next/server";
import {sessionClient} from "@/lib/supabase/server";
import {safeReturn} from "@/lib/safe-return";
import {publicOrigin} from "@/lib/request-origin";
export async function GET(req:Request){
 const u=new URL(req.url),token_hash=u.searchParams.get("token_hash"),type=u.searchParams.get("type");
 if(token_hash&&(type==="email"||type==="recovery")){try{const {error}=await (await sessionClient()).auth.verifyOtp({token_hash,type});if(!error)return NextResponse.redirect(new URL(type==="recovery"?"/auth/reset":safeReturn(u.searchParams.get("next")),publicOrigin(req)));}catch{}}
 return NextResponse.redirect(new URL("/auth?error=1",publicOrigin(req)))
}
