import { cookies } from "next/headers";
import { sameOrigin } from "@/lib/admin-auth";
export async function POST(req:Request){if(!sameOrigin(req))return Response.json({error:"Forbidden"},{status:403});(await cookies()).delete("jlivin_admin");return Response.json({ok:true});}
