import "server-only";
import {DatabaseSync} from "node:sqlite";
import {mkdirSync} from "node:fs";
import path from "node:path";
// Everything that must survive a container rebuild lives in this one directory.
export const dataDir=()=>process.env.DATA_DIR||path.join(/*turbopackIgnore: true*/ process.cwd(),"data");
export const uploadsDir=()=>path.join(/*turbopackIgnore: true*/ dataDir(),"uploads");
const store=globalThis as typeof globalThis&{jlivinDb?:DatabaseSync};
export function db(){
 if(store.jlivinDb)return store.jlivinDb;
 mkdirSync(uploadsDir(),{recursive:true});
 const d=new DatabaseSync(path.join(/*turbopackIgnore: true*/ dataDir(),"jlivin.db"));
 d.exec(`
  pragma journal_mode=wal; pragma busy_timeout=5000; pragma foreign_keys=on;
  create table if not exists site_content(id text primary key check(id='main'),payload text not null,updated_at text not null);
  create table if not exists users(id text primary key,email text not null unique,password text not null,created_at text not null);
  create table if not exists sessions(token text primary key,user_id text not null references users(id) on delete cascade,expires_at integer not null);
  create table if not exists member_codes(email text primary key,user_id text unique references users(id) on delete set null,code text not null unique,created_at text not null,active integer not null default 1);
 `);
 return store.jlivinDb=d;
}
