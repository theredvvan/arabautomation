import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sentient = localFont({
  variable: "--font-sentient",
  display: "swap",
  src: [
    {
      path: "./fonts/Sentient-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Sentient-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "Mohamed Aarab — n8n Real Estate Automation | WhatsApp Bots & CRM Workflows",
  description:
    "I build n8n workflows, WhatsApp & Telegram bots, and CRM pipelines that turn manual real estate tasks into systems that run 24/7. Based in Marrakesh, serving agencies worldwide.",
  icons: {
    icon: "/seo/favicon.png",
    apple: "/seo/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sentient.variable} h-full antialiased`}
    >
      <body className="cursor-none-root min-h-full bg-background text-foreground">
        <SmoothScroll />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
