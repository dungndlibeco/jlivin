import {authorizeAdmin,sameOrigin} from "@/lib/admin-auth";
import {lookupMember,setMemberStatus,listMembers,issueMemberForEmail} from "@/lib/member";
import {z} from "zod";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"private, no-store"};
const valid=(s:unknown):s is string=>typeof s==="string"&&/^JLV-[0-9A-F]{16}$/.test(s);
export async function GET(req:Request){
 if(!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401,headers});
 const p=new URL(req.url).searchParams;
 try{
  if(p.has("code")){
   const code=(p.get("code")||"").trim().toUpperCase();if(!valid(code))return Response.json({error:"Mã không hợp lệ"},{status:400,headers});
   return Response.json(await lookupMember(code),{headers});
  }
  const offset=Number(p.get("offset")||0);
  if(!Number.isSafeInteger(offset)||offset<0||offset>100000)return Response.json({error:"Trang không hợp lệ"},{status:400,headers});
  return Response.json(await listMembers((p.get("q")||"").slice(0,254),offset),{headers});
 }catch{return Response.json({error:"Không thể truy vấn"},{status:503,headers});}
}
export async function POST(req:Request){
 if(!sameOrigin(req)||!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401,headers});
 const raw=await req.json().catch(()=>null);
 const parsed=z.object({email:z.string().trim().email().max(254)}).safeParse(raw);
 if(!parsed.success)return Response.json({error:"Email không hợp lệ"},{status:400,headers});
 try{return Response.json(await issueMemberForEmail(parsed.data.email),{headers});}catch{return Response.json({error:"Không thể tạo mã"},{status:503,headers});}
}
export async function PATCH(req:Request){
 if(!sameOrigin(req)||!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401,headers});
 try{const b=await req.json() as {code?:string;active?:boolean};if(!valid(b.code)||typeof b.active!=="boolean")return Response.json({error:"Dữ liệu không hợp lệ"},{status:400,headers});return Response.json(await setMemberStatus(b.code,b.active),{headers});}catch{return Response.json({error:"Không thể cập nhật"},{status:503,headers});}
}
