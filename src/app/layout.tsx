import type { Metadata } from "next";
import { Oswald, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/handyman/WhatsAppButton";
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });
const roboto = Roboto_Condensed({ subsets: ["latin"], variable: "--font-roboto" });

export const metadata: Metadata = {
  title: "The Handyman Showcase",
  description: "Professional Renovation & Restoration Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${oswald.variable} ${roboto.variable} bg-zinc-950 text-zinc-100 font-sans antialiased`}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}