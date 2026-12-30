import {loginAdmin,sameOrigin} from "@/lib/admin-auth";
import {clearAttempts,clientIp,tooMany} from "@/lib/rate-limit";
export async function POST(req:Request){
 if(!sameOrigin(req))return Response.json({error:"Forbidden"},{status:403});
 if(!process.env.ADMIN_ACCESS_KEY)return Response.json({error:"Chưa đặt ADMIN_ACCESS_KEY trong file .env."},{status:503});
 const key="admin:"+clientIp(req);
 if(tooMany(key))return Response.json({error:"Sai quá nhiều lần. Vui lòng thử lại sau 15 phút."},{status:429});
 const body=await req.json().catch(()=>null) as {password?:unknown}|null;
 if(typeof body?.password!=="string"||body.password.length>256||!await loginAdmin(req,body.password))return Response.json({error:"Sai mật khẩu quản trị."},{status:401});
 clearAttempts(key);
 return Response.json({ok:true});
}
