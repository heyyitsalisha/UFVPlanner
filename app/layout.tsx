import "./globals.css";
export const metadata = {title:"UFV Program Planner",description:"Plan your UFV courses"};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
