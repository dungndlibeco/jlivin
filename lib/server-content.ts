import { db } from "@/lib/supabase/server";
import { initialContent, Content, normalizeCatalog } from "./catalog";
import { z } from "zod";
const imagePath=z.string().max(2048).refine(v=>!v||/^\/media\/[\w.%-]+$/.test(v)||/^\/api\/media\/[\w.-]+$/.test(v)||/^https:\/\//.test(v),"Use a valid HTTPS image URL or upload a photo.");
const link=z.string().max(2048).refine(v=>/^https:\/\//.test(v),"Use an HTTPS link.");
const translation=z.object({title:z.string().max(150).optional(),description:z.string().max(5000).optional(),features:z.array(z.string().max(150)).max(30).optional(),note:z.string().max(500).optional()});
const translations=z.object({vi:translation.optional(),ko:translation.optional(),fr:translation.optional(),ru:translation.optional(),zh:translation.optional()}).optional();
const listing=z.object({id:z.string().min(1).max(100),category:z.enum(["stay","work","experience"]),title:z.string().min(1).max(150), location:z.string().min(1).max(120),property:z.string().max(150),description:z.string().max(5000),images:z.array(imagePath).max(20),guests:z.number().int().min(1).max(1000),bedrooms:z.number().int().min(0).max(100),price:z.string().max(100),features:z.array(z.string().max(150)).max(30),tags:z.array(z.string().max(100)).max(20),published:z.boolean(),note:z.string().max(500),inquiryOnly:z.boolean().optional(),duration:z.string().max(80).optional(),bookingUrl:z.union([z.literal(""),link]).optional(),translations});
export const schema=z.object({catalogRevision:z.union([z.literal(2),z.literal(3),z.literal(4),z.literal(5),z.literal(6),z.literal(7),z.literal(8)]).optional(),heroTitle:z.string().min(1).max(200),heroSubtitle:z.string().max(1000),heroImage:imagePath,intro:z.string().max(1000),hotline:z.string().regex(/^\+?[\d\s-]{8,20}$/),whatsapp:z.string().regex(/^\d{8,16}$/),zalo:z.string().regex(/^\d{8,16}$/),instagram:link,facebook:link,tiktok:link,memberOffer:z.string().max(500).optional(),listings:z.array(listing).max(150)}).refine(v=>new Set(v.listings.map(l=>l.id)).size===v.listings.length,"Duplicate listing IDs");
export async function readContent():Promise<Content>{
 const {data,error}=await db().from("site_content").select("payload").eq("id","main").maybeSingle();
 if(error)throw Error("Unable to load content");
 return data?normalizeCatalog(schema.parse(data.payload)):initialContent;
}
export async function saveContent(input:unknown){
 const valid=normalizeCatalog(schema.parse(input));
 const {error}=await db().from("site_content").upsert({id:"main",payload:valid,updated_at:new Date().toISOString()});
 if(error)throw Error("Unable to save content");
 return valid;
}
