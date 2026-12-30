"use client";
import React,{useEffect,useState} from "react";
import {useSearchParams} from "next/navigation";
import {safeReturn} from "@/lib/safe-return";
import {validLocale,type Locale} from "@/lib/i18n";
type Copy={title:string;signin:string;signup:string;email:string;password:string;forgot:string;failed:string;back:string;hint:string;newHere:string};
const copy:Record<Locale,Copy>={
 en:{title:"Welcome to Jlivin",signin:"Sign in",signup:"Create account",email:"Email address",password:"Password",forgot:"Forgot your password? Contact our team for a new one.",failed:"Unable to complete the request. Please check your details and try again.",back:"Back to Jlivin",hint:"At least 8 characters",newHere:"New here?"},
 vi:{title:"Chào mừng đến với Jlivin",signin:"Đăng nhập",signup:"Tạo tài khoản",email:"Địa chỉ email",password:"Mật khẩu",forgot:"Quên mật khẩu? Liên hệ đội ngũ Jlivin để được cấp lại.",failed:"Không thể hoàn tất yêu cầu. Vui lòng kiểm tra thông tin và thử lại.",back:"Về Jlivin",hint:"Tối thiểu 8 ký tự",newHere:"Chưa có tài khoản?"},
 ko:{title:"Jlivin에 오신 것을 환영합니다",signin:"로그인",signup:"계정 만들기",email:"이메일 주소",password:"비밀번호",forgot:"비밀번호를 잊으셨나요? Jlivin 팀에 문의하세요.",failed:"요청을 완료할 수 없습니다. 다시 시도하세요.",back:"Jlivin으로 돌아가기",hint:"최소 8자",newHere:"처음이신가요?"},
 fr:{title:"Bienvenue chez Jlivin",signin:"Connexion",signup:"Créer un compte",email:"Adresse e-mail",password:"Mot de passe",forgot:"Mot de passe oublié ? Contactez notre équipe.",failed:"Impossible de terminer la demande. Réessayez.",back:"Retour à Jlivin",hint:"Au moins 8 caractères",newHere:"Nouveau ici ?"},
 ru:{title:"Добро пожаловать в Jlivin",signin:"Войти",signup:"Создать аккаунт",email:"Электронная почта",password:"Пароль",forgot:"Забыли пароль? Свяжитесь с нашей командой.",failed:"Не удалось выполнить запрос. Попробуйте ещё раз.",back:"Вернуться в Jlivin",hint:"Не менее 8 символов",newHere:"Впервые здесь?"},
 zh:{title:"欢迎来到 Jlivin",signin:"登录",signup:"创建账户",email:"电子邮箱",password:"密码",forgot:"忘记密码？请联系我们的团队。",failed:"无法完成请求，请检查信息并重试。",back:"返回 Jlivin",hint:"至少 8 个字符",newHere:"新用户？"}
};
export default function AuthForm(){
 const params=useSearchParams(),next=safeReturn(params.get("next"));
 const [locale,setLocale]=useState<Locale>("en"),[mode,setMode]=useState<"signin"|"signup">("signin"),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[failed,setFailed]=useState(false),[busy,setBusy]=useState(false);
 useEffect(()=>{try{setLocale(validLocale(localStorage.getItem("jlivin-locale")))}catch{}},[]);
 const t=copy[locale],signup=mode==="signup";
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setFailed(false);
  try{const r=await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode,email,password})});if(!r.ok)throw Error();window.location.assign(next)}
  catch{setFailed(true);setBusy(false)}
 }
 return <main className="login-screen"><section className="login-card auth-card"><a className="brand login-brand" href="/"><span className="brand-wordmark"><img src="/media/jlivin-wordmark.webp" alt="jlivin"/></span></a><h1>{t.title}</h1>
 <form onSubmit={submit}>
 <label>{t.email}<input type="email" autoComplete="email" maxLength={254} required value={email} onChange={e=>setEmail(e.target.value)}/></label>
 <label>{t.password}<input type="password" autoComplete={signup?"new-password":"current-password"} minLength={8} maxLength={128} required placeholder={signup?t.hint:""} value={password} onChange={e=>setPassword(e.target.value)}/></label>
 {failed&&<p role="alert" className="admin-alert error">{t.failed}</p>}
 <button className="primary" type="submit" disabled={busy}>{signup?t.signup:t.signin}</button>
 </form>
 <div className="auth-switch"><button className="plain" disabled={busy} onClick={()=>{setMode(signup?"signin":"signup");setFailed(false);setPassword("")}}>{signup?t.signin:t.newHere+" "+t.signup}</button></div>
 {!signup&&<p className="subtle">{t.forgot}</p>}
 <a href="/" className="plain">{t.back}</a></section></main>
}
