//Global layout (Navbar, Footer, Providers)
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/app/data/siteConfig";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
      style={colorVariables}
    >
      <body className="min-h-full flex flex-col bg-surface text-primary">
        {children}
      </body>
    </html>
  );
}
