import {env} from "cloudflare:workers";
type MemberRecord={code:string;created_at:string;active:number};
type AdminRecord=MemberRecord&{email:string;pending:number};
export type MemberData={code:string;createdAt:string;active:boolean};
export type AdminMemberData=MemberData&{email:string;pending:boolean};
const memberData=(r:MemberRecord):MemberData=>({code:r.code,createdAt:r.created_at,active:!!r.active});
const adminData=(r:AdminRecord):AdminMemberData=>({...memberData(r),email:r.email,pending:!!r.pending});
const generateCode=()=>"JLV-"+Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();
const emailKey=(email:string)=>email.trim().toLowerCase();
export async function readMember(userId:string):Promise<MemberData|null>{
 if(!env.DB)throw Error("Database unavailable");
 const row=await env.DB.prepare("SELECT code,created_at,active FROM member_codes WHERE user_id = ? AND pending = 0").bind(userId).first<MemberRecord>();
 return row?memberData(row):null;
}
export async function claimMember(userId:string,email:string):Promise<MemberData>{
 if(!env.DB)throw Error("Database unavailable");
 const existing=await readMember(userId);if(existing)return existing;
 const normalized=emailKey(email);
 for(let i=0;i<3;i++){
  // Claim the code prepared by an admin for this authenticated email, otherwise generate one.
  // Both writes are atomic so concurrent sign-ins and admin creation cannot allocate twice.
  await env.DB.batch([
   env.DB.prepare("UPDATE OR IGNORE member_codes SET user_id = ?, email = ?, pending = 0 WHERE pending = 1 AND user_id = ? AND NOT EXISTS (SELECT 1 FROM member_codes WHERE user_id = ?)").bind(userId,email,"pending-email:"+normalized,userId),
   env.DB.prepare("INSERT OR IGNORE INTO member_codes (user_id,code,email,created_at,active,pending) VALUES (?,?,?,?,1,0)").bind(userId,generateCode(),email,new Date().toISOString())
  ]);
  const result=await readMember(userId);if(result)return result;
 }
 throw Error("Unable to issue member code");
}
export async function issueMemberForEmail(email:string):Promise<AdminMemberData>{
 if(!env.DB)throw Error("Database unavailable");
 const normalized=emailKey(email);
 for(let i=0;i<3;i++){
  // Existing members and already-prepared codes keep their original code/status.
  await env.DB.prepare("INSERT OR IGNORE INTO member_codes (user_id,code,email,created_at,active,pending) SELECT ?,?,?,?,1,1 WHERE NOT EXISTS (SELECT 1 FROM member_codes WHERE lower(email) = ?)").bind("pending-email:"+normalized,generateCode(),normalized,new Date().toISOString(),normalized).run();
  const r=await env.DB.prepare("SELECT code,email,created_at,active,pending FROM member_codes WHERE lower(email) = ? ORDER BY pending ASC, created_at DESC LIMIT 1").bind(normalized).first<AdminRecord>();
  if(r)return adminData(r);
 }
 throw Error("Unable to issue member code");
}
export async function lookupMember(code:string){
 if(!env.DB)throw Error("Database unavailable");
 const r=await env.DB.prepare("SELECT code,email,created_at,active,pending FROM member_codes WHERE code = ?").bind(code).first<AdminRecord>();
 return r?adminData(r):null;
}
export async function listMembers(search:string="",offset=0){
 if(!env.DB)throw Error("Database unavailable");
 const q=search.trim().toLowerCase();
 const result=await env.DB.prepare("SELECT code,email,created_at,active,pending FROM member_codes WHERE (? = '' OR instr(lower(email),?) > 0 OR instr(lower(code),?) > 0) ORDER BY created_at DESC,code ASC LIMIT 51 OFFSET ?").bind(q,q,q,offset).all<AdminRecord>();
 return {members:result.results.slice(0,50).map(adminData),hasMore:result.results.length>50};
}
export async function setMemberStatus(code:string,active:boolean){
 if(!env.DB)throw Error("Database unavailable");
 await env.DB.prepare("UPDATE member_codes SET active = ? WHERE code = ?").bind(active?1:0,code).run();
 return lookupMember(code);
}
