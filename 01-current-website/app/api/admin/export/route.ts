import {env} from "cloudflare:workers";
import {authorizeAdmin} from "@/lib/admin-auth";
import {readContent} from "@/lib/server-content";
export const dynamic="force-dynamic";
export async function GET(){
 if(!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401,headers:{"Cache-Control":"private, no-store"}});
 try{
  if(!env.DB)throw Error("Database unavailable");
  const content=await readContent();
  // Preserve codes and status for transfer to a new verified-email account system.
  // Old provider identity IDs are not necessary and are not exported.
  const {results}=await env.DB.prepare("SELECT email,code,created_at,active,pending FROM member_codes ORDER BY created_at ASC,code ASC").all();
  return new Response(JSON.stringify({format:"jlivin-migration-v1",exportedAt:new Date().toISOString(),content,members:results},null,2),{headers:{"Content-Type":"application/json; charset=utf-8","Content-Disposition":'attachment; filename="jlivin-migration-private.json"',"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
 }catch{return Response.json({error:"Unable to export"},{status:503,headers:{"Cache-Control":"private, no-store"}});}
}
