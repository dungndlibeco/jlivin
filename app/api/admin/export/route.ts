import {db} from "@/lib/supabase/server";
import {authorizeAdmin} from "@/lib/admin-auth";
import {readContent} from "@/lib/server-content";
export const dynamic="force-dynamic";
export async function GET(){
 if(!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401,headers:{"Cache-Control":"private, no-store"}});
 try{
 const content=await readContent();const {data,error}=await db().from("member_codes").select("email,code,created_at,active,user_id").order("created_at");
 if(error)throw Error();
 const members=(data||[]).map(({user_id,...r})=>({...r,pending:!user_id}));
 return new Response(JSON.stringify({format:"jlivin-migration-v1",exportedAt:new Date().toISOString(),content,members},null,2),{headers:{"Content-Type":"application/json; charset=utf-8","Content-Disposition":'attachment; filename="jlivin-migration-private.json"',"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
 }catch{return Response.json({error:"Unable to export"},{status:503,headers:{"Cache-Control":"private, no-store"}});}
}
