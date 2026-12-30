import { readContent,saveContent } from "@/lib/server-content";
import { authorizeAdmin,sameOrigin } from "@/lib/admin-auth";
export const dynamic="force-dynamic";
export async function GET(req:Request) {
  try { const data=await readContent(); if(new URL(req.url).searchParams.get("admin")==="1"){if(!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401});return Response.json(data,{headers:{"Cache-Control":"no-store"}});} return Response.json({...data,listings:data.listings.filter(l=>l.published)},{headers:{"Cache-Control":"no-store"}}); }
  catch(e){console.error(e);return Response.json({error:"Unable to load catalog"},{status:500});}
}
export async function PUT(req:Request) {
  if(!sameOrigin(req)||!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401});
  try { return Response.json(await saveContent(await req.json())); }
  catch(e){return Response.json({error:e instanceof Error?e.message:"Save failed"},{status:400});}
}
