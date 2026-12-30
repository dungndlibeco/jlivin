import { authorizeAdmin } from "@/lib/admin-auth";
import { getMemberUser,signInPath } from "@/app/member-auth";
import { readContent } from "@/lib/server-content";
import Admin from "./admin";
export const dynamic="force-dynamic";
export default async function AdminPage(){
 const user=await getMemberUser();
 if(!user)return <main className="login-screen"><section className="login-card"><span className="brand login-brand"><span className="brand-wordmark"><img src="/media/jlivin-wordmark.webp" alt="jlivin"/></span></span><h1>jlivin Studio</h1><p>Đăng nhập tài khoản Jlivin được cấp quyền quản trị.</p><a className="primary" href={signInPath("/admin")} target="_top">Đăng nhập</a><a href="/">Về trang chủ</a></section></main>;
 if(!(process.env.ADMIN_EMAILS||"").split(",").map(x=>x.trim().toLowerCase()).includes(user.email.toLowerCase()))return <main className="login-screen"><section className="login-card"><h1>Jlivin Studio</h1><p>Tài khoản này chưa được cấp quyền quản trị.</p><a href="/">Về trang chủ</a></section></main>;
 const auth=await authorizeAdmin();
 let data=null;let error="";
 if(auth){try{data=await readContent();}catch(e){error="Không thể tải nội dung từ máy chủ. Vui lòng thử lại.";}}
 return <Admin initial={data} loadError={error}/>;
}
