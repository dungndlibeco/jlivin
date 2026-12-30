import { authorizeAdmin } from "@/lib/admin-auth";
import { getChatGPTUser,chatGPTSignInPath } from "@/app/chatgpt-auth";
import { readContent } from "@/lib/server-content";
import Admin from "./admin";
export const dynamic="force-dynamic";
export default async function AdminPage(){
 const user=await getChatGPTUser();
 if(!user)return <main className="login-screen"><section className="login-card"><span className="brand login-brand"><span className="brand-wordmark"><img src="/media/jlivin-wordmark.webp" alt="jlivin"/></span></span><h1>jlivin Studio</h1><p>Đăng nhập ChatGPT để truy cập trang quản trị.</p><a className="primary" href={chatGPTSignInPath("/admin")} target="_top">Đăng nhập</a><a href="/">Về trang chủ</a></section></main>;
 const auth=await authorizeAdmin();
 let data=null;let error="";
 if(auth){try{data=await readContent();}catch(e){error="Không thể tải nội dung từ máy chủ. Vui lòng thử lại.";}}
 return <Admin initial={data} loadError={error}/>;
}
