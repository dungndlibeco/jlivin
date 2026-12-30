import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title:"Jlivin — Stay, work & experience Vietnam",
 description:"Find a home away from home in Da Nang, Hoi An and Ho Chi Minh City. Discover hotel rooms, flexible apartments, coworking and local experiences with Jlivin.",
 icons:{icon:{url:"/media/jlivin-icon.svg",type:"image/svg+xml"},shortcut:"/media/jlivin-icon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><svg aria-hidden="true" focusable="false" width="0" height="0" style={{position:"absolute",pointerEvents:"none"}}><defs><filter id="wordmark-brand-color" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .654902  0 0 0 0 .360784  0 0 0 0 .227451  -6 0 6 0 1.5"/></filter></defs></svg>{children}</body></html>;
}
