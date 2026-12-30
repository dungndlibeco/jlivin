import { authorizeAdmin } from "@/lib/admin-auth";
import { readContent } from "@/lib/server-content";
import Admin from "./admin";
export const dynamic="force-dynamic";
export default async function AdminPage(){
 let data=null;let error="";
 if(await authorizeAdmin()){try{data=await readContent();}catch(e){console.error(e);error="Không thể tải nội dung từ máy chủ. Vui lòng thử lại.";}}
 return <Admin initial={data} loadError={error}/>;
}
