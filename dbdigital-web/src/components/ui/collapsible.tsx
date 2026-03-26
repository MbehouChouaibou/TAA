"use client"

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"

import { cn } from "@/lib/utils"

const Collapsible = ({
  className,
  ...props
}: CollapsiblePrimitive.Root.Props) => (
  <CollapsiblePrimitive.Root
    data-slot="collapsible"
    className={cn(className)}
    {...props}
  />
)

const CollapsibleTrigger = ({
  className,
  ...props
}: CollapsiblePrimitive.Trigger.Props) => (
  <CollapsiblePrimitive.Trigger
    data-slot="collapsible-trigger"
    className={cn(className)}
    {...props}
  />
)

const CollapsibleContent = ({
  className,
  ...props
}: CollapsiblePrimitive.Panel.Props) => (
  <CollapsiblePrimitive.Panel
    data-slot="collapsible-content"
    className={cn("overflow-hidden", className)}
    {...props}
  />
)

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
