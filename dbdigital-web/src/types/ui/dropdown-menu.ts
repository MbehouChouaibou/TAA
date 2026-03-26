import type { Menu as DropdownMenuPrimitive } from "@base-ui/react/menu";

export type DropdownMenuTriggerProps =
  DropdownMenuPrimitive.Trigger.Props & {
    asChild?: boolean;
  };
