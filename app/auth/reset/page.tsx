import {Suspense} from "react";
import AuthForm from "../form";
import {getMemberUser} from "@/app/member-auth";
import {redirect} from "next/navigation";
export const dynamic="force-dynamic";
export default async function Reset(){if(!await getMemberUser())redirect("/auth?error=1");return <Suspense><AuthForm recovery/></Suspense>}
