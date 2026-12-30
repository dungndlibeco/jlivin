import {NextResponse} from "next/server";
import {sameOrigin} from "@/lib/admin-auth";
import {publicOrigin} from "@/lib/request-origin";
import {stopSession} from "@/app/member-auth";
export async function POST(req:Request){
 if(!sameOrigin(req))return new Response("Forbidden",{status:403});
 await stopSession();
 return NextResponse.redirect(new URL("/",publicOrigin(req)),303);
}
