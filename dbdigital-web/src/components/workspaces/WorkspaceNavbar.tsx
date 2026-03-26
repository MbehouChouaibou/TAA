"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { LoadingBar } from "@/context/loading/LoadingBar";

const workspaceNavItems = [
  { label: "Overview", href: "#overview" },
  { label: "Operations", href: "#operations" },
  { label: "Team", href: "#team" },
  { label: "Settings", href: "#settings" },
];

export const WorkspaceNavbar = () => {
  return (
    <div className="rounded-lg border border-border bg-background/80 overflow-hidden">
      <div className="px-4 py-2">
        <NavigationMenu className="max-w-full justify-start">
          <NavigationMenuList className="justify-start">
            {workspaceNavItems.map((item) => (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link href={item.href}>{item.label}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <LoadingBar />
    </div>
  );
};
