import {Suspense} from "react";
import AuthForm from "./form";
export default function AuthPage(){return <Suspense fallback={<main className="login-screen">Loading…</main>}><AuthForm/></Suspense>}
