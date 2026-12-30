import {db} from "@/lib/supabase/server";
import {authorizeAdmin,sameOrigin} from "@/lib/admin-auth";
export async function POST(req:Request){
 if(!sameOrigin(req)||!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401});
 try{
 const file=(await req.formData()).get("file");
 if(!(file instanceof File)||file.size<1||file.size>4*1024*1024)return Response.json({error:"Chọn ảnh không quá 4 MB."},{status:400});
 const ext:Record<string,string>={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/avif":"avif"};
 if(!ext[file.type])return Response.json({error:"Chỉ hỗ trợ JPG, PNG, WebP, AVIF."},{status:400});
 const key=crypto.randomUUID()+"."+ext[file.type];
 const {error}=await db().storage.from("jlivin-media").upload(key,file,{contentType:file.type,cacheControl:"31536000",upsert:false});
 if(error)throw Error("Upload failed");
 return Response.json({url:"/api/media/"+key});
 }catch{return Response.json({error:"Không thể tải ảnh"}, {status:503});}
}
