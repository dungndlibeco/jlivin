import "server-only";
import {randomBytes} from "node:crypto";
import {db} from "./db";
type MemberRecord={code:string;created_at:string;active:number;email:string;user_id:string|null};
export type MemberData={code:string;createdAt:string;active:boolean};
export type AdminMemberData=MemberData&{email:string;pending:boolean};
const memberData=(r:MemberRecord):MemberData=>({code:r.code,createdAt:r.created_at,active:!!r.active});
const adminData=(r:MemberRecord):AdminMemberData=>({...memberData(r),email:r.email,pending:!r.user_id});
const one=(sql:string,...args:(string|number|null)[])=>db().prepare(sql).get(...args) as MemberRecord|undefined;
const generateCode=()=>"JLV-"+randomBytes(8).toString("hex").toUpperCase();
export async function readMember(userId:string){const r=one("select * from member_codes where user_id=?",userId);return r?memberData(r):null}
function issue(rawEmail:string,userId:string|null){
 const email=rawEmail.trim().toLowerCase();
 // Keep an existing code; signing in links a code the admin prepared earlier.
 return one("insert into member_codes(email,user_id,code,created_at) values(?,?,?,?) on conflict(email) do update set user_id=coalesce(user_id,excluded.user_id) returning *",email,userId,generateCode(),new Date().toISOString())!;
}
export async function claimMember(userId:string,email:string){return (await readMember(userId))||memberData(issue(email,userId))}
export async function issueMemberForEmail(email:string){return adminData(issue(email,null))}
export async function lookupMember(code:string){const r=one("select * from member_codes where code=?",code);return r?adminData(r):null}
export async function listMembers(search="",offset=0){
 const q=search.trim();
 const rows=db().prepare("select * from member_codes where instr(email,?)>0 or instr(code,?)>0 order by created_at desc,code limit 51 offset ?").all(q.toLowerCase(),q.toUpperCase(),offset) as MemberRecord[];
 return {members:rows.slice(0,50).map(adminData),hasMore:rows.length>50};
}
export async function setMemberStatus(code:string,active:boolean){db().prepare("update member_codes set active=? where code=?").run(active?1:0,code);return lookupMember(code)}
export async function exportMembers(){return (db().prepare("select * from member_codes order by created_at").all() as MemberRecord[]).map(r=>({email:r.email,code:r.code,created_at:r.created_at,active:!!r.active,pending:!r.user_id}))}
