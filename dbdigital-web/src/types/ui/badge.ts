import type * as React from "react";

export type BadgeVariant = "default" | "secondary" | "outline";

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};
