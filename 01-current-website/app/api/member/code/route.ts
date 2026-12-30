import {getChatGPTUser} from "@/app/chatgpt-auth";
import {sameOrigin} from "@/lib/admin-auth";
import {readMember,claimMember} from "@/lib/member";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"private, no-store"};
export async function GET(){
 const user=await getChatGPTUser();if(!user)return Response.json({error:"Unauthorized"},{status:401,headers});
 try{return Response.json(await readMember(user.userId),{headers});}catch{return Response.json({error:"Unavailable"},{status:503,headers});}
}
export async function POST(req:Request){
 const user=await getChatGPTUser();if(!user||!sameOrigin(req))return Response.json({error:"Unauthorized"},{status:401,headers});
 try{return Response.json(await claimMember(user.userId,user.email),{headers});}catch{return Response.json({error:"Unavailable"},{status:503,headers});}
}
