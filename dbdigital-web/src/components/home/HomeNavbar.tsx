"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { JSX } from "react";
import {
  Home,
  Bus,
  Shield,
  LayoutDashboard,
  Info,
  Star,
  LogIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LoadingBar } from "@/context/loading/LoadingBar";

export const HomeNavbar = (): JSX.Element => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10">
      <div className="relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-6 h-20 md:h-24">
          {/* Left side - Navigation Items */}
          <div className="flex-1 flex justify-start">
            <NavigationMenu>
              <NavigationMenuList className="gap-1 md:gap-2">
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="#accueil"
                      onClick={(e) => handleScroll(e, "accueil")}
                      className={cn(
                        "flex flex-col items-center gap-1 px-2 md:px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white text-white/90"
                      )}
                    >
                      <Home className="h-4 w-4 md:h-5 md:w-5" />
                      <span className="text-xs md:text-sm">Accueil</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="#services"
                      onClick={(e) => handleScroll(e, "services")}
                      className={cn(
                        "flex flex-col items-center gap-1 px-2 md:px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white text-white/90"
                      )}
                    >
                      <Bus className="h-4 w-4 md:h-5 md:w-5" />
                      <span className="text-xs md:text-sm">Services</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="#engagements"
                      onClick={(e) => handleScroll(e, "engagements")}
                      className={cn(
                        "flex flex-col items-center gap-1 px-2 md:px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white text-white/90"
                      )}
                    >
                      <Shield className="h-4 w-4 md:h-5 md:w-5" />
                      <span className="text-xs md:text-sm">Engagements</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="#flotte"
                      onClick={(e) => handleScroll(e, "flotte")}
                      className={cn(
                        "flex flex-col items-center gap-1 px-2 md:px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white text-white/90"
                      )}
                    >
                      <LayoutDashboard className="h-4 w-4 md:h-5 md:w-5" />
                      <span className="text-xs md:text-sm">Flotte</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="#process"
                      onClick={(e) => handleScroll(e, "process")}
                      className={cn(
                        "flex flex-col items-center gap-1 px-2 md:px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white text-white/90"
                      )}
                    >
                      <Info className="h-4 w-4 md:h-5 md:w-5" />
                      <span className="text-xs md:text-sm">Process</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="#temoignages"
                      onClick={(e) => handleScroll(e, "temoignages")}
                      className={cn(
                        "flex flex-col items-center gap-1 px-2 md:px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white text-white/90"
                      )}
                    >
                      <Star className="h-4 w-4 md:h-5 md:w-5" />
                      <span className="text-xs md:text-sm">Témoignages</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Centered Logo */}
          <div className="flex-shrink-0">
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

          {/* Right side - Action Button */}
          <div className="flex-1 flex justify-end">
            <Link
              href="/auth/login"
              className={cn(
                "flex flex-col items-center gap-1 px-2 md:px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white text-white/90"
              )}
            >
              <LogIn className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-xs md:text-sm">Client Space</span>
            </Link>
          </div>
        </div>
        </div>
        <LoadingBar className="absolute bottom-0 left-0 right-0" />
      </div>
    </nav>
  );
};
