import type { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";

export type NavigationMenuLinkProps =
  NavigationMenuPrimitive.Link.Props & {
    asChild?: boolean;
  };
