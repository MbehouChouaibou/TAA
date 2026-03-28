"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { iconMap } from "@/layout/icon-map";
import type { WorkspaceSidebarGroup, WorkspaceSidebarItem } from "@/types/layout";

type AppSidebarProps = {
  title: string;
  subtitle?: string;
  groups: WorkspaceSidebarGroup[];
  footerItems?: WorkspaceSidebarItem[];
  topOffset?: number;
};

function SidebarItem({ item }: { item: WorkspaceSidebarItem }) {
  const pathname = usePathname();
  const Icon = item.icon ? iconMap[item.icon] : iconMap.dashboard;
  const isActive = pathname === item.href;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={<Link href={item.href} />}
        isActive={isActive}
        tooltip={item.label}
      >
        <Icon className="h-4 w-4" />
        <span>{item.label}</span>
      </SidebarMenuButton>
      {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
    </SidebarMenuItem>
  );
}

export function AppSidebar({
  title,
  subtitle,
  groups,
  footerItems = [],
  topOffset = 0,
}: AppSidebarProps) {
  const { toggleSidebar, state } = useSidebar();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-sidebar-border/70 bg-sidebar/95"
      style={{
        top: topOffset,
        height: topOffset ? `calc(100svh - ${topOffset}px)` : "100svh",
      }}
    >
      <SidebarHeader className="border-b border-sidebar-border/70 px-3 py-4">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.3em] text-sidebar-foreground/60">
            Workspace
          </p>
          <p className="text-sm font-semibold text-sidebar-foreground">{title}</p>
          {subtitle ? (
            <p className="text-xs text-sidebar-foreground/65">{subtitle}</p>
          ) : null}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        {groups.map((group) =>
          group.collapsible ? (
            <Collapsible key={group.id} defaultOpen className="group/collapsible">
              <SidebarGroup>
                <SidebarGroupLabel
                  render={
                    <CollapsibleTrigger className="flex w-full items-center justify-between">
                      <span>{group.label}</span>
                      <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                    </CollapsibleTrigger>
                  }
                />
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items.map((item) => (
                        <SidebarItem key={item.id} item={item} />
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          ) : (
            <SidebarGroup key={group.id}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarItem key={item.id} item={item} />
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/70 px-2 py-3">
        {footerItems.length ? (
          <SidebarMenu>
            {footerItems.map((item) => (
              <SidebarItem key={item.id} item={item} />
            ))}
          </SidebarMenu>
        ) : null}
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={toggleSidebar} tooltip="Reduire la barre laterale">
              {state === "collapsed" ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
              <span>{state === "collapsed" ? "Etendre" : "Reduire"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
