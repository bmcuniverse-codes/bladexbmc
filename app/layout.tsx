import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Harbor Grant Network", description: "Grant support, applications, member services and community initiatives." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
