import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Umer's Gamified Portfolio",
  description:
    "Dive into an interactive, gamified showcase of Umer's highlighted GitHub projects with achievements and immersive storytelling.",
  applicationName: "Umer Gamified Portfolio",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${openSans.variable}`} suppressHydrationWarning>
      <body className="relative bg-surface text-slate-100 antialiased">
        <a href="#main" className="visually-hidden focus:not-sr-only">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
