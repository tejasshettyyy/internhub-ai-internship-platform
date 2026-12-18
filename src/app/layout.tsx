import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
export const metadata:Metadata={title:"InternHub — Discover. Apply. Grow.",description:"Find internships, manage applications and build your career with AI-powered insights."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><AppProvider>{children}</AppProvider></body></html>}
