import {authorizeAdmin} from "@/lib/admin-auth";
import {exportMembers} from "@/lib/member";
import {readContent} from "@/lib/server-content";
export const dynamic="force-dynamic";
export async function GET(){
 if(!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401,headers:{"Cache-Control":"private, no-store"}});
 try{
 const content=await readContent(),members=await exportMembers();
 return new Response(JSON.stringify({format:"jlivin-migration-v1",exportedAt:new Date().toISOString(),content,members},null,2),{headers:{"Content-Type":"application/json; charset=utf-8","Content-Disposition":'attachment; filename="jlivin-migration-private.json"',"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
 }catch{return Response.json({error:"Unable to export"},{status:503,headers:{"Cache-Control":"private, no-store"}});}
}
