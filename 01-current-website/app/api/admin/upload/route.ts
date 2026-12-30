import { env } from "cloudflare:workers";
import { authorizeAdmin,sameOrigin } from "@/lib/admin-auth";
export async function POST(req:Request) {
 if(!sameOrigin(req)||!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401});
 try {
   const file=(await req.formData()).get("file");
   if(!(file instanceof File)||file.size<1||file.size>8*1024*1024)return Response.json({error:"Chọn ảnh không quá 8 MB."},{status:400});
   const ext:Record<string,string>={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/avif":"avif"};
   if(!ext[file.type])return Response.json({error:"Chỉ hỗ trợ JPG, PNG, WebP, AVIF."},{status:400});
   const key=crypto.randomUUID()+"."+ext[file.type];
   if(!env.BUCKET)throw new Error("Storage unavailable");
   await env.BUCKET.put(key,await file.arrayBuffer(),{httpMetadata:{contentType:file.type}});
   return Response.json({url:"/api/media/"+key});
 }catch(e){return Response.json({error:e instanceof Error?e.message:"Upload failed"},{status:500});}
}
