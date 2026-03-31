"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { JSX } from "react";
import {
  Home,
  Bus,
  Shield,
  LayoutDashboard,
  Info,
  Star,
  LogIn,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LoadingBar } from "@/context/loading/LoadingBar";
import { publicRoutes } from "@/lib/routes/public-routes";

export const HomeNavbar = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { href: "#accueil", id: "accueil", label: "Accueil", icon: Home },
    { href: "#services", id: "services", label: "Services", icon: Bus },
    { href: "#engagements", id: "engagements", label: "Engagements", icon: Shield },
    { href: "#flotte", id: "flotte", label: "Flotte", icon: LayoutDashboard },
    { href: "#process", id: "process", label: "Process", icon: Info },
    { href: "#temoignages", id: "temoignages", label: "Témoignages", icon: Star },
  ] as const;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10">
      <div className="relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-6 h-20 md:h-24">
          <div className="flex flex-1 items-center justify-start md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                    aria-label="Ouvrir la navigation"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                }
              />
              <SheetContent
                side="left"
                className="w-full max-w-[22rem] border-r border-white/10 bg-black p-0 text-white"
              >
                <SheetHeader className="border-b border-white/10 px-5 py-4 text-left">
                  <SheetTitle className="text-white">Navigation</SheetTitle>
                  <SheetDescription className="text-white/65">
                    Accedez rapidement aux sections du site.
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-2 px-4 py-5">
                  {navItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={(event) => handleScroll(event, item.id)}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                  <Link
                    href={publicRoutes.login.href}
                    className="mt-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-white/90"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>{publicRoutes.login.label}</span>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="hidden flex-1 justify-start md:flex">
            <NavigationMenu>
              <NavigationMenuList className="gap-1 md:gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavigationMenuItem key={item.id}>
                      <NavigationMenuLink asChild>
                        <Link
                          href={item.href}
                          onClick={(event) => handleScroll(event, item.id)}
                          className={cn(
                            "flex flex-col items-center gap-1 rounded-md px-2 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white md:px-3"
                          )}
                        >
                          <Icon className="h-4 w-4 md:h-5 md:w-5" />
                          <span className="text-xs md:text-sm">{item.label}</span>
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="shrink-0">
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl bg-white/95 p-1 shadow-lg">
                <Image
                  src="/Logo.png"
                  alt="Generale Voyage"
                  width={81}
                  height={107}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block text-center">
                <p className="text-xs md:text-sm font-semibold text-white leading-tight">
                  Generale Voyage
                </p>
                <p className="text-[10px] md:text-xs text-white/70 leading-tight">
                  Voyagez ensemble
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 flex justify-end">
            <Link
              href={publicRoutes.login.href}
              className={cn(
                "flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white md:flex-col md:gap-1 md:rounded-md md:border-transparent md:px-3"
              )}
            >
              <LogIn className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-xs md:text-sm">
                <span className="md:hidden">Connexion</span>
                <span className="hidden md:inline">{publicRoutes.login.label}</span>
              </span>
            </Link>
          </div>
        </div>
        </div>
        <LoadingBar className="absolute bottom-0 left-0 right-0" />
      </div>
    </nav>
  );
};
