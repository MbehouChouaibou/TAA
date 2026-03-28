"use client";

import type { CSSProperties } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/layout/AppSidebar";
import { WorkspaceNavbar, WORKSPACE_NAVBAR_HEIGHT } from "@/layout/WorkspaceNavbar";
import { cn } from "@/lib/utils";
import type { WorkspaceLayoutProps } from "@/types/layout";

export function WorkspaceLayout({
  children,
  title,
  logoSrc,
  navbarLinks = [],
  navbarActions = [],
  sidebarGroups,
  sidebarFooterItems = [],
  sidebarTitle,
  sidebarSubtitle,
  contentClassName,
}: WorkspaceLayoutProps) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "18rem",
          "--sidebar-width-mobile": "18rem",
        } as CSSProperties
      }
    >
      <div className="min-h-screen bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--background))_58%,hsl(var(--muted)/0.45)_100%)]">
        <WorkspaceNavbar
          title={title}
          logoSrc={logoSrc}
          links={navbarLinks}
          actions={navbarActions}
        />
        <div className="flex min-h-screen pt-[88px]">
          <AppSidebar
            title={sidebarTitle ?? title}
            subtitle={sidebarSubtitle}
            groups={sidebarGroups}
            footerItems={sidebarFooterItems}
            topOffset={WORKSPACE_NAVBAR_HEIGHT}
          />
          <SidebarInset className="bg-transparent">
            <main className={cn("min-h-[calc(100svh-88px)] px-4 py-6 sm:px-6", contentClassName)}>
              {children}
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
