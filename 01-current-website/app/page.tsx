import { readContent } from "@/lib/server-content";
import { initialContent } from "@/lib/catalog";
import {getChatGPTUser,chatGPTSignInPath,chatGPTSignOutPath} from "./chatgpt-auth";
import {claimMember} from "@/lib/member";
import Explore from "./explore";
export const dynamic="force-dynamic";
export default async function Home(){
 let data;let degraded=false;
 try{data=await readContent();}catch(e){console.error(e);data=initialContent;degraded=true;}
 const user=await getChatGPTUser();
 const member=user?await claimMember(user.userId,user.email).catch(()=>null):null;
 return <Explore viewer={user?{name:user.displayName,email:user.email}:null} initialMember={member} signIn={chatGPTSignInPath("/?member=1")} signOut={chatGPTSignOutPath("/")} content={{...data,listings:data.listings.filter(l=>l.published)}} degraded={degraded}/>;
}
