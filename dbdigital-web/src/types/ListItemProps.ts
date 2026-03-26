import type * as React from "react";

export type ListItemProps = React.ComponentPropsWithoutRef<"li"> & {
  href: string;
  title: string;
  icon: React.ElementType;
};
