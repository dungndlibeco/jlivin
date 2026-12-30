import {createServerClient} from "@supabase/ssr";
import {NextRequest,NextResponse} from "next/server";
export async function proxy(request:NextRequest){
 let response=NextResponse.next({request});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key)return response;
 const supabase=createServerClient(url,key,{cookies:{getAll:()=>request.cookies.getAll(),setAll(all){for(const {name,value} of all)request.cookies.set(name,value);response=NextResponse.next({request});for(const {name,value,options} of all)response.cookies.set(name,value,options);response.headers.set("Cache-Control","private, no-store")}}});
 await supabase.auth.getClaims().catch(()=>null);
 return response;
}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico|media/|api/media/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif)$).*)"]};
