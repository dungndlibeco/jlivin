import "server-only";
import {createServerClient} from "@supabase/ssr";
import {createClient} from "@supabase/supabase-js";
import {cookies} from "next/headers";
export function configured(){return !!(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)}
export async function sessionClient(){
 if(!configured())throw Error("Supabase Auth chưa cấu hình");
 const jar=await cookies();
 return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{
   cookies:{getAll:()=>jar.getAll(),setAll(entries){try{for(const {name,value,options} of entries)jar.set(name,value,options)}catch{/* Server Components; proxy refreshes cookies. */}}}
 });
}
export function db(){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SECRET_KEY;
 if(!url||!key)throw Error("Supabase database not configured");
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
}
