import { Suspense } from "react";
import type { Metadata } from "next";
import { ReduxProvider } from "@/lib/state/ReduxProvider";
import { LoadingBarProvider } from "@/context/loading/LoadingBarContext";
import { LoadingBar } from "@/context/loading/LoadingBar";
import { NavigationProgress } from "@/context/loading/NavigationProgress";
import { Toaster } from "@/components/ui/sonner";
import { getAppBaseUrl } from "@/lib/env";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getAppBaseUrl(),
  title: {
    default: "General Express",
    template: "%s | General Express",
  },
  description:
    "Service d'authentification et redirection vers les workspaces.",
  applicationName: "General Express",
  icons: {
    icon: "/Logo.png",
    shortcut: "/Logo.png",
    apple: "/Logo.png",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col font-sans">
        <LoadingBarProvider>
          <LoadingBar />
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>

          <ReduxProvider>
            {children}
          </ReduxProvider>
          <Toaster position="top-center" />
        </LoadingBarProvider>
      </body>
    </html>
  );
}
