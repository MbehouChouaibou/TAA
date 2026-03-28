import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { ReduxProvider } from "@/context/redux/ReduxProvider";
import { LoadingBarProvider } from "@/context/loading/LoadingBarContext";
import { LoadingBar } from "@/context/loading/LoadingBar";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DBDigital",
  description:
    "Service d'authentification et redirection vers les workspaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LoadingBarProvider>
          {/* 🔥 GLOBAL PROGRESS BAR */}
          <LoadingBar />

          <ReduxProvider>
            {children}
          </ReduxProvider>

          <Toaster  position="top-center"/>
        </LoadingBarProvider>
      </body>
    </html>
  );
}
