import "server-only";
import {db} from "@/lib/supabase/server";
type MemberRecord={code:string;created_at:string;active:boolean;email:string;user_id:string|null};
export type MemberData={code:string;createdAt:string;active:boolean};
export type AdminMemberData=MemberData&{email:string;pending:boolean};
const memberData=(r:MemberRecord):MemberData=>({code:r.code,createdAt:r.created_at,active:r.active});
const adminData=(r:MemberRecord):AdminMemberData=>({...memberData(r),email:r.email,pending:!r.user_id});
const generateCode=()=>"JLV-"+Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();
export async function readMember(userId:string){
 const {data,error}=await db().from("member_codes").select("*").eq("user_id",userId).maybeSingle();
 if(error)throw Error("Unable to load member"); return data?memberData(data as MemberRecord):null;
}
async function issue(email:string,userId:string|null){
 for(let i=0;i<3;i++){
   const {data,error}=await db().rpc("issue_member_code",{p_email:email.trim().toLowerCase(),p_code:generateCode(),p_user_id:userId});
   if(!error&&data)return data as MemberRecord;
   if(error?.code!=="23505")throw Error("Unable to issue member code");
 }
 throw Error("Unable to issue member code");
}
export async function claimMember(userId:string,email:string){return memberData(await issue(email,userId))}
export async function issueMemberForEmail(email:string){return adminData(await issue(email,null))}
export async function lookupMember(code:string){const {data,error}=await db().from("member_codes").select("*").eq("code",code).maybeSingle();if(error)throw Error("Unable to look up member");return data?adminData(data as MemberRecord):null}
export async function listMembers(search="",offset=0){
 let query=db().from("member_codes").select("*").order("created_at",{ascending:false}).order("code").range(offset,offset+50);
 const q=search.trim().replace(/[(),.*%_"\\]/g,"");
 if(q)query=query.or("email.ilike.*"+q+"*,code.ilike.*"+q+"*");
 const {data,error}=await query;if(error)throw Error("Unable to list members");
 return {members:(data||[]).slice(0,50).map(x=>adminData(x as MemberRecord)),hasMore:(data||[]).length>50};
}
export async function setMemberStatus(code:string,active:boolean){const {error}=await db().from("member_codes").update({active}).eq("code",code);if(error)throw Error("Unable to update member");return lookupMember(code)}
