import {NextResponse} from "next/server";
import {sessionClient} from "@/lib/supabase/server";
import {safeReturn} from "@/lib/safe-return";
import {publicOrigin} from "@/lib/request-origin";
export async function GET(req:Request){
 const u=new URL(req.url),code=u.searchParams.get("code"),next=safeReturn(u.searchParams.get("next"));
 if(code){try{const {error}=await (await sessionClient()).auth.exchangeCodeForSession(code);if(!error)return NextResponse.redirect(new URL(next,publicOrigin(req)));}catch{}}
 return NextResponse.redirect(new URL("/auth?error=1&next="+encodeURIComponent(next),publicOrigin(req)))
}
