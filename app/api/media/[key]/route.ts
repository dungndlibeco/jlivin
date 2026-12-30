import {db} from "@/lib/supabase/server";
export async function GET(req:Request){
 const key=new URL(req.url).pathname.split("/").pop()||"";
 if(!/^[\w-]+\.(jpg|png|webp|avif)$/.test(key))return new Response("Not found",{status:404});
 try{return Response.redirect(db().storage.from("jlivin-media").getPublicUrl(key).data.publicUrl,307)}
 catch{return new Response("Storage unavailable",{status:503})}
}
