import {z} from "zod";
import {authorizeAdmin,sameOrigin} from "@/lib/admin-auth";
import {resetPassword} from "@/lib/accounts";
const headers={"Cache-Control":"private, no-store"};
export async function POST(req:Request){
 if(!sameOrigin(req)||!await authorizeAdmin())return Response.json({error:"Unauthorized"},{status:401,headers});
 const parsed=z.object({email:z.string().trim().toLowerCase().email().max(254)}).safeParse(await req.json().catch(()=>null));
 if(!parsed.success)return Response.json({error:"Email không hợp lệ"},{status:400,headers});
 try{
  const password=await resetPassword(parsed.data.email);
  return password?Response.json({password},{headers}):Response.json({error:"Email này chưa có tài khoản."},{status:404,headers});
 }catch(e){console.error(e);return Response.json({error:"Không thể đặt lại mật khẩu"},{status:503,headers})}
}
