import {z} from "zod";
import {checkAccount,createAccount} from "@/lib/accounts";
import {sameOrigin} from "@/lib/admin-auth";
import {clearAttempts,clientIp,tooMany} from "@/lib/rate-limit";
import {startSession} from "@/app/member-auth";
const headers={"Cache-Control":"private, no-store"};
const input=z.object({mode:z.enum(["signin","signup"]),email:z.string().trim().toLowerCase().email().max(254),password:z.string().min(8).max(128)});
export async function POST(req:Request){
 if(!sameOrigin(req))return Response.json({error:"Forbidden"},{status:403,headers});
 const parsed=input.safeParse(await req.json().catch(()=>null));
 if(!parsed.success)return Response.json({error:"Invalid details"},{status:400,headers});
 const {mode,email,password}=parsed.data,ipKey="member:"+clientIp(req),emailKey="member:"+email;
 if(tooMany(ipKey,20)||tooMany(emailKey))return Response.json({error:"Too many attempts"},{status:429,headers});
 try{
  const account=mode==="signup"?await createAccount(email,password):await checkAccount(email,password);
  if(!account)return Response.json({error:"Unable to continue"},{status:mode==="signup"?409:401,headers});
  clearAttempts(emailKey);
  await startSession(req,account.id);
  return Response.json({ok:true},{headers});
 }catch(e){console.error(e);return Response.json({error:"Unavailable"},{status:503,headers})}
}
