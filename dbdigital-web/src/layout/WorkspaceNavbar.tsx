"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { iconMap } from "@/layout/icon-map";
import type { WorkspaceAction, WorkspaceNavItem } from "@/types/layout";

export const WORKSPACE_NAVBAR_HEIGHT = 88;

type WorkspaceNavbarProps = {
  title: string;
  logoSrc?: string;
  links?: WorkspaceNavItem[];
  actions?: WorkspaceAction[];
};

export function WorkspaceNavbar({
  title,
  logoSrc = "/Logo.png",
  links = [],
  actions = [],
}: WorkspaceNavbarProps) {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-xl"
      style={{ height: WORKSPACE_NAVBAR_HEIGHT }}
    >
      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="shrink-0" />
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-white shadow-sm">
              <Image
                src={logoSrc}
                alt={title}
                width={40}
                height={40}
                className="h-9 w-9 object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm uppercase tracking-[0.28em] text-muted-foreground">
                Workspace
              </p>
              <p className="text-base font-semibold text-foreground">{title}</p>
            </div>
          </Link>
        </div>

        <div className="hidden flex-1 justify-center xl:flex">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              {links.map((link) => {
                const Icon = link.icon ? iconMap[link.icon] : null;
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(`${link.href}/`));

                return (
                  <NavigationMenuItem key={link.href}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-foreground/75 hover:bg-accent hover:text-accent-foreground"
                        )}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {Icon ? <Icon className="h-4 w-4" /> : null}
                        <span>{link.label}</span>
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-2">
          {actions.map((action) => {
            const Icon = action.icon ? iconMap[action.icon] : null;

            return action.href ? (
              <Link
                key={`${action.label}-${action.href}`}
                href={action.href}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                {Icon ? <Icon className="mr-2 h-4 w-4" /> : null}
                {action.label}
              </Link>
            ) : (
              <Button key={action.label} variant="outline" size="sm">
                {Icon ? <Icon className="mr-2 h-4 w-4" /> : null}
                {action.label}
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
