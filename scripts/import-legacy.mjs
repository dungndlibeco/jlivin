// Run in a controlled environment, not a public server. Do not commit the export.
import {readFile} from "node:fs/promises";
import {createClient} from "@supabase/supabase-js";
const file=process.argv[2],source="https://jlivin-stay-work-experience.quirkypear14.chatgpt.site";
if(!file)throw Error("Usage: node --env-file=.env.local scripts/import-legacy.mjs jlivin-migration-private.json");
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;
if(!url||!key)throw Error("Configure Supabase credentials in .env.local securely");
const exported=JSON.parse(await readFile(file,"utf8"));
if(exported.format!=="jlivin-migration-v1"||!Array.isArray(exported.content?.listings)||!Array.isArray(exported.members))throw Error("Invalid migration export");
const seen=new Set(),codes=new Set();
const members=exported.members.map(r=>{
 const email=r.email?.trim().toLowerCase();
 if(!email||!email.includes("@")||!/^[A-Z]{3}-[0-9A-F]{16}$/.test(r.code)||!Number.isFinite(Date.parse(r.created_at)))throw Error("Invalid member record; no data imported");
 if(seen.has(email)||codes.has(r.code))throw Error("Duplicate email or code in legacy records. Reconcile manually before migration.");
 seen.add(email);codes.add(r.code);return {email,code:r.code,created_at:new Date(r.created_at).toISOString(),active:Boolean(r.active)}
});
const supabase=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
const paths=[exported.content.heroImage,...exported.content.listings.flatMap(x=>x.images||[])];
const keys=[...new Set(paths.filter(x=>typeof x==="string"&&x.startsWith("/api/media/")).map(x=>x.slice("/api/media/".length)))];
for(const k of keys)if(!/^[\w-]+\.(jpg|png|webp|avif)$/.test(k))throw Error("Invalid media path");
const [{count:contentCount,error:ce},{count:memberCount,error:me}]=await Promise.all([supabase.from("site_content").select("*",{count:"exact",head:true}),supabase.from("member_codes").select("*",{count:"exact",head:true})]);
if(ce||me||contentCount||memberCount)throw Error("Import requires empty Supabase tables");
for(const key of keys){
 const response=await fetch(source+"/api/media/"+key,{redirect:"error"});
 if(!response.ok)throw Error("Could not copy legacy media: "+key);
 const type=response.headers.get("content-type")?.split(";")[0];
 if(!["image/jpeg","image/png","image/webp","image/avif"].includes(type))throw Error("Unexpected legacy media type");
 const bytes=await response.arrayBuffer();
 if(bytes.byteLength>8*1024*1024)throw Error("Media exceeds storage limit");
 const {error}=await supabase.storage.from("jlivin-media").upload(key,bytes,{contentType:type,cacheControl:"31536000",upsert:true});
 if(error)throw Error("Could not upload media: "+key);
}
const {data,error}=await supabase.rpc("import_jlivin_legacy",{p_content:exported.content,p_members:members});
if(error)throw Error("Database import failed: "+error.message);
console.log("Imported catalog, "+data+" member codes and "+keys.length+" uploaded photographs. All legacy codes await verified-email relinking.");
