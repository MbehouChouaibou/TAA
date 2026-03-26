import type * as React from "react";

export type SidebarLayoutProps = {
  sidebar: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export type PageLayoutProps = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  eyebrow?: string;
  className?: string;
};
