import "server-only";
import {createHash,randomBytes,randomUUID,scrypt,timingSafeEqual} from "node:crypto";
import {db} from "./db";
const sessionMs=30*24*60*60*1000;
const derive=(password:string,salt:Buffer)=>new Promise<Buffer>((ok,fail)=>scrypt(password,salt,64,(e,key)=>e?fail(e):ok(key)));
const hashToken=(token:string)=>createHash("sha256").update(token).digest("hex");
async function hashPassword(password:string){const salt=randomBytes(16);return salt.toString("hex")+":"+(await derive(password,salt)).toString("hex")}
async function verifyPassword(password:string,stored:string){const [salt,key]=stored.split(":");return timingSafeEqual(await derive(password,Buffer.from(salt,"hex")),Buffer.from(key,"hex"))}
const placeholder="00".repeat(16)+":"+"00".repeat(64);
export type Account={id:string;email:string};
export async function createAccount(email:string,password:string):Promise<Account|null>{
 const id=randomUUID(),hash=await hashPassword(password);
 const r=db().prepare("insert into users(id,email,password,created_at) values(?,?,?,?) on conflict(email) do nothing").run(id,email,hash,new Date().toISOString());
 return r.changes?{id,email}:null;
}
export async function checkAccount(email:string,password:string):Promise<Account|null>{
 const row=db().prepare("select id,email,password from users where email=?").get(email) as (Account&{password:string})|undefined;
 // Do the same work for unknown emails so response time does not reveal them.
 const ok=await verifyPassword(password,row?.password||placeholder);
 return row&&ok?{id:row.id,email:row.email}:null;
}
export async function resetPassword(email:string){
 const password=randomBytes(9).toString("base64url"),hash=await hashPassword(password);
 const row=db().prepare("update users set password=? where email=? returning id").get(hash,email) as {id:string}|undefined;
 if(!row)return null;
 db().prepare("delete from sessions where user_id=?").run(row.id);
 return password;
}
export function createSession(userId:string){
 const token=randomBytes(32).toString("base64url"),now=Date.now();
 db().prepare("delete from sessions where expires_at<?").run(now);
 db().prepare("insert into sessions(token,user_id,expires_at) values(?,?,?)").run(hashToken(token),userId,now+sessionMs);
 return {token,maxAge:sessionMs/1000};
}
export function sessionAccount(token:string){return (db().prepare("select u.id,u.email from sessions s join users u on u.id=s.user_id where s.token=? and s.expires_at>?").get(hashToken(token),Date.now()) as Account|undefined)||null}
export function endSession(token:string){db().prepare("delete from sessions where token=?").run(hashToken(token))}
