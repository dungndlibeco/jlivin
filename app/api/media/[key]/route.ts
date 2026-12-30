import {readFile} from "node:fs/promises";
import path from "node:path";
import {uploadsDir} from "@/lib/db";
const types:Record<string,string>={jpg:"image/jpeg",png:"image/png",webp:"image/webp",avif:"image/avif"};
export async function GET(req:Request){
 const key=new URL(req.url).pathname.split("/").pop()||"",ext=/^[\w-]+\.(jpg|png|webp|avif)$/.exec(key)?.[1];
 if(!ext)return new Response("Not found",{status:404});
 try{
  const bytes=await readFile(path.join(/*turbopackIgnore: true*/ uploadsDir(),key));
  return new Response(new Uint8Array(bytes),{headers:{"Content-Type":types[ext],"Cache-Control":"public, max-age=31536000, immutable","X-Content-Type-Options":"nosniff"}});
 }catch{return new Response("Not found",{status:404})}
}
