//Global layout (Navbar, Footer, Providers)
import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/app/data/siteConfig";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/navbar";
import UpperNav from "@/components/layout/upper-nav";

const PlayFair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const PlusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta-sans" });


export const metadata: Metadata = {
  title: "Product Showcase",
  description: "A dynamic product showcase built with Next.js and TypeScript.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const colorVariables = {
    "--primary": siteConfig.them.primaryColor,
    "--primary-hover": siteConfig.them.primaryHover,
    "--secondary": siteConfig.them.secondaryColor,
    "--secondary-hover": siteConfig.them.secondaryHover,
    "--surface": siteConfig.them.surfaceColor,
    "--accent": siteConfig.them.accent,
    "--bg-surface": siteConfig.them.surfaceColor,
  }
  
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", PlayFair.variable, PlusJakartaSans.variable)}
      style={colorVariables}
    >
      <body className="min-h-full flex flex-col bg-surface text-primary">
        <UpperNav />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
