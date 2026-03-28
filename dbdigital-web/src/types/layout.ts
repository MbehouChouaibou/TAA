import type * as React from "react";

export type NavigationIconName =
  | "dashboard"
  | "home"
  | "analytics"
  | "calendar"
  | "documents"
  | "messages"
  | "team"
  | "security"
  | "users"
  | "settings"
  | "support"
  | "briefcase"
  | "steering"
  | "client"
  | "logout";

export type WorkspaceNavItem = {
  label: string;
  href: string;
  icon?: NavigationIconName;
};

export type WorkspaceAction = {
  label: string;
  href?: string;
  icon?: NavigationIconName;
};

export type WorkspaceSidebarItem = {
  id: string;
  label: string;
  href: string;
  icon?: NavigationIconName;
  badge?: string;
};

export type WorkspaceSidebarGroup = {
  id: string;
  label: string;
  items: WorkspaceSidebarItem[];
  collapsible?: boolean;
};

export type PageLayoutProps = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  eyebrow?: string;
  className?: string;
};

export type WorkspaceLayoutProps = {
  children: React.ReactNode;
  title: string;
  logoSrc?: string;
  navbarLinks?: WorkspaceNavItem[];
  navbarActions?: WorkspaceAction[];
  sidebarGroups: WorkspaceSidebarGroup[];
  sidebarFooterItems?: WorkspaceSidebarItem[];
  sidebarTitle?: string;
  sidebarSubtitle?: string;
  contentClassName?: string;
};
