"use client";
import React,{useEffect,useState} from "react";
import {useSearchParams} from "next/navigation";
import {browserClient} from "@/lib/supabase/browser";
import {safeReturn} from "@/lib/safe-return";
import {validLocale,type Locale} from "@/lib/i18n";
const copy:Record<Locale,string[]>={
 en:["Welcome to Jlivin","Sign in","Create account","Continue with Google","or continue with email","Email address","Password","Forgot password?","Send reset link","Check your email to confirm your account.","If an account exists, check your email for the reset link.","Unable to complete the request. Please check your details and try again.","Back to Jlivin","At least 8 characters","Authentication is not configured yet.","Enter a new password","Save password","Your account is ready.","New here?"],
 vi:["Chào mừng đến với Jlivin","Đăng nhập","Tạo tài khoản","Tiếp tục với Google","hoặc tiếp tục bằng email","Địa chỉ email","Mật khẩu","Quên mật khẩu?","Gửi link đặt lại","Vui lòng kiểm tra email để xác thực tài khoản.","Nếu tài khoản tồn tại, hãy kiểm tra email để đặt lại mật khẩu.","Không thể hoàn tất yêu cầu. Vui lòng kiểm tra thông tin và thử lại.","Về Jlivin","Tối thiểu 8 ký tự","Đăng nhập chưa được cấu hình.","Nhập mật khẩu mới","Lưu mật khẩu","Tài khoản đã sẵn sàng.","Chưa có tài khoản?"],
 ko:["Jlivin에 오신 것을 환영합니다","로그인","계정 만들기","Google로 계속하기","또는 이메일로 계속하기","이메일 주소","비밀번호","비밀번호를 잊으셨나요?","재설정 링크 보내기","이메일에서 계정을 확인하세요.","계정이 있다면 이메일을 확인하세요.","요청을 완료할 수 없습니다. 다시 시도하세요.","Jlivin으로 돌아가기","최소 8자","인증 설정이 필요합니다.","새 비밀번호","비밀번호 저장","계정이 준비되었습니다.","처음이신가요?"],
 fr:["Bienvenue chez Jlivin","Connexion","Créer un compte","Continuer avec Google","ou continuer par e-mail","Adresse e-mail","Mot de passe","Mot de passe oublié ?","Envoyer le lien","Vérifiez votre e-mail pour confirmer votre compte.","Si le compte existe, vérifiez votre e-mail.","Impossible de terminer la demande. Réessayez.","Retour à Jlivin","Au moins 8 caractères","Authentification non configurée.","Nouveau mot de passe","Enregistrer","Votre compte est prêt.","Nouveau ici ?"],
 ru:["Добро пожаловать в Jlivin","Войти","Создать аккаунт","Продолжить с Google","или продолжить по почте","Электронная почта","Пароль","Забыли пароль?","Отправить ссылку","Подтвердите аккаунт по электронной почте.","Если аккаунт существует, проверьте почту.","Не удалось выполнить запрос. Попробуйте ещё раз.","Вернуться в Jlivin","Не менее 8 символов","Аутентификация не настроена.","Новый пароль","Сохранить пароль","Ваш аккаунт готов.","Впервые здесь?"],
 zh:["欢迎来到 Jlivin","登录","创建账户","使用 Google 继续","或使用电子邮箱继续","电子邮箱","密码","忘记密码？","发送重置链接","请查看邮箱以确认账户。","如果账户存在，请查看邮箱中的重置链接。","无法完成请求，请检查信息并重试。","返回 Jlivin","至少 8 个字符","尚未配置身份验证。","输入新密码","保存密码","账户已准备就绪。","新用户？"]
};
// Separate strings preserve the six existing site locales.
const otpCopy:Record<Locale,string[]> = {
 en:["Sign in with email code","Send code","Verification code","Enter the six-digit code sent to your email.","Verify code","Send again","Change email or sign-in method","The code is incorrect or expired. Please request a new one.","Check your email for a password reset code.","New password","Account created. Enter the confirmation code."],
 vi:["Đăng nhập bằng mã email","Gửi mã","Mã xác thực","Nhập mã 6 chữ số được gửi đến email của bạn.","Xác thực mã","Gửi lại mã","Đổi email hoặc phương thức đăng nhập","Mã không đúng hoặc đã hết hạn. Vui lòng yêu cầu mã mới.","Kiểm tra email để nhận mã đặt lại mật khẩu.","Mật khẩu mới","Đã đăng ký. Vui lòng nhập mã xác nhận."],
 ko:["이메일 코드로 로그인","코드 보내기","인증 코드","이메일로 받은 6자리 코드를 입력하세요.","코드 확인","다시 보내기","이메일 또는 로그인 방식 변경","코드가 잘못되었거나 만료되었습니다. 새 코드를 요청하세요.","비밀번호 재설정 코드를 이메일에서 확인하세요.","새 비밀번호","계정이 생성되었습니다. 인증 코드를 입력하세요."],
 fr:["Connexion par code e-mail","Envoyer le code","Code de vérification","Saisissez le code à six chiffres reçu par e-mail.","Vérifier le code","Renvoyer","Changer l’e-mail ou le mode de connexion","Code incorrect ou expiré. Demandez un nouveau code.","Consultez votre e-mail pour le code de réinitialisation.","Nouveau mot de passe","Compte créé. Saisissez le code de confirmation."],
 ru:["Вход по коду из письма","Отправить код","Код подтверждения","Введите шестизначный код из письма.","Подтвердить код","Отправить снова","Изменить email или способ входа","Неверный или просроченный код. Запросите новый.","Проверьте почту для кода сброса пароля.","Новый пароль","Аккаунт создан. Введите код подтверждения."],
 zh:["使用邮箱验证码登录","发送验证码","验证码","请输入邮件中的六位验证码。","验证代码","重新发送","更换邮箱或登录方式","验证码无效或已过期，请重新获取。","请查看邮箱中的密码重置验证码。","新密码","账户已创建，请输入确认验证码。"]
};
type Mode="signin"|"signup"|"forgot"|"otp";
export default function AuthForm({recovery=false}:{recovery?:boolean}){
 const params=useSearchParams(), next=safeReturn(params.get("next"));
 const [locale,setLocale]=useState<Locale>("en"),[mode,setMode]=useState<Mode>("signin"),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[token,setToken]=useState(""),[stage,setStage]=useState<"credentials"|"code"|"reset">(recovery?"reset":"credentials"),[notice,setNotice]=useState<string|null>(null),[isError,setIsError]=useState(false),[busy,setBusy]=useState(false),[cooldown,setCooldown]=useState(0);
 useEffect(()=>{try{setLocale(validLocale(localStorage.getItem("jlivin-locale")))}catch{}},[]);
 useEffect(()=>{if(cooldown<=0)return;const timer=setTimeout(()=>setCooldown(v=>Math.max(0,v-1)),1000);return()=>clearTimeout(timer)},[cooldown]);
 const t=(n:number)=>copy[locale][n], o=(n:number)=>otpCopy[locale][n];
 const ready=Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
 const googleEnabled=process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED==="true";
 const reset=stage==="reset";
 const locked=stage==="code";
 function callback(destination:string){return window.location.origin+"/auth/callback?next="+encodeURIComponent(destination)}
 function changeMode(m:Mode){setMode(m);setStage("credentials");setNotice(null);setIsError(false);setPassword("");setToken("")}
 function message(text:string,error=false){setNotice(text);setIsError(error)}
 async function google(){setBusy(true);setNotice(null);try{const {error}=await browserClient().auth.signInWithOAuth({provider:"google",options:{redirectTo:callback(next)}});if(error)throw error}catch{message(t(11),true);setBusy(false)}}
 async function sendCode(resend=false){
   const auth=browserClient().auth;
   const address=email.trim().toLowerCase();
   if(mode==="forgot"){
     const {error}=await auth.resetPasswordForEmail(address,{redirectTo:callback("/auth/reset")});if(error)throw error;
     message(o(8));
   }else if(mode==="signup"){
     if(resend){const {error}=await auth.resend({type:"signup",email:address});if(error)throw error}
     else{const {data,error}=await auth.signUp({email:address,password,options:{emailRedirectTo:callback(next)}});if(error)throw error;
       if(data.session){window.location.assign(next);return}}
     message(o(10));
   }else{
     const {error}=await auth.signInWithOtp({email:address,options:{shouldCreateUser:false,emailRedirectTo:callback(next)}});if(error)throw error;
     message(o(3));
   }
   setPassword("");setToken("");setStage("code");setCooldown(60);
 }
 async function resendCode(){if(busy||cooldown>0)return;setBusy(true);setNotice(null);try{await sendCode(true)}catch{message(t(11),true)}finally{setBusy(false)}}
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setNotice(null);
  try{
    const auth=browserClient().auth;
    if(reset){const {error}=await auth.updateUser({password});if(error)throw error;setPassword("");window.location.assign("/?member=1");return}
    if(locked){const {data,error}=await auth.verifyOtp({email:email.trim().toLowerCase(),token,type:mode==="forgot"?"recovery":"email"});if(error||!data.session)throw error||new Error("No session");setToken("");if(mode==="forgot"){setStage("reset");setPassword("");setNotice(null);return}window.location.assign(next);return}
    if(mode==="signin"){const {error}=await auth.signInWithPassword({email:email.trim().toLowerCase(),password});if(error)throw error;window.location.assign(next);return}
    await sendCode();
  }catch{message(locked?o(7):t(11),true)}finally{setBusy(false)}
 }
 return <main className="login-screen"><section className="login-card auth-card"><a className="brand login-brand" href="/"><span className="brand-wordmark"><img src="/media/jlivin-wordmark.webp" alt="jlivin"/></span></a><h1>{reset?o(9):locked?o(2):t(0)}</h1>
 {!ready&&<p role="status" className="admin-alert error">{t(14)}</p>}
 {!notice&&params.get("error")&&<p role="alert" className="admin-alert error">{t(11)}</p>}
 {!reset&&!locked&&mode==="signin"&&googleEnabled&&<><button className="outline google-button" disabled={busy||!ready} onClick={google}><span aria-hidden="true" className="google-g">G</span>{t(3)}</button><div className="auth-separator"><span>{t(4)}</span></div></>}
 <form onSubmit={submit}>
 {!reset&&<label>{t(5)}<input type="email" autoComplete="email" maxLength={254} required value={email} readOnly={locked} onChange={e=>setEmail(e.target.value)}/></label>}
 {locked?<label>{o(2)}<input type="text" name="otp" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required placeholder="123456" value={token} onChange={e=>setToken(e.target.value.replace(/[^0-9]/g,"").slice(0,6))}/></label>:(reset||mode==="signin"||mode==="signup")&&<label>{reset?o(9):t(6)}<input type="password" autoComplete={mode==="signin"&&!reset?"current-password":"new-password"} minLength={mode==="signin"&&!reset?1:8} maxLength={128} required placeholder={mode==="signup"||reset?t(13):""} value={password} onChange={e=>setPassword(e.target.value)}/></label>}
 {notice&&<p role={isError?"alert":"status"} className={isError?"admin-alert error":"admin-alert success"}>{notice}</p>}
 <button className="primary" type="submit" disabled={busy||!ready}>{reset?t(16):locked?o(4):mode==="signup"?t(2):mode==="forgot"||mode==="otp"?o(1):t(1)}</button>
 </form>
 {!reset&&<div className="auth-switch">{locked?<><button className="plain" disabled={busy||cooldown>0} onClick={resendCode}>{o(5)}{cooldown>0?" ("+cooldown+"s)":""}</button><button className="plain" disabled={busy} onClick={()=>changeMode("signin")}>{o(6)}</button></>:mode==="signin"?<><button className="plain" disabled={busy} onClick={()=>changeMode("otp")}>{o(0)}</button><button className="plain" disabled={busy} onClick={()=>changeMode("forgot")}>{t(7)}</button><button className="plain" disabled={busy} onClick={()=>changeMode("signup")}>{t(18)} {t(2)}</button></>:<button className="plain" disabled={busy} onClick={()=>changeMode("signin")}>{t(1)}</button>}</div>}
 <a href="/" className="plain">{t(12)}</a></section></main>
}
