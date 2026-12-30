import {sessionClient} from "@/lib/supabase/server";
import {sameOrigin} from "@/lib/admin-auth";
import {cookies} from "next/headers";
import {publicOrigin} from "@/lib/request-origin";
import {NextResponse} from "next/server";
export async function POST(req:Request){if(!sameOrigin(req))return new Response("Forbidden",{status:403});try{await (await sessionClient()).auth.signOut()}catch{}(await cookies()).delete("jlivin_admin");return NextResponse.redirect(new URL("/",publicOrigin(req)),303)}
