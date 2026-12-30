import { loginAdmin,sameOrigin } from "@/lib/admin-auth";
export async function POST(req:Request){
 if(!sameOrigin(req))return Response.json({error:"Forbidden"},{status:403});
 const body=await req.json() as {password?:string};
 if(typeof body.password!=="string"||body.password.length>256||!await loginAdmin(body.password))return Response.json({error:"Sai mật khẩu quản trị hoặc tài khoản chưa được cấp quyền."},{status:401});
 return Response.json({ok:true});
}
