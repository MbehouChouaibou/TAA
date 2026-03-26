import {NavigationMenuLink,} from "@/components/ui/navigation-menu";

import { ListItemProps } from "@/types/ListItemProps";
import { Link } from "lucide-react";
export const ListItem = ({ title, children, href, icon: Icon, ...props }: ListItemProps) => {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block rounded-md p-3 leading-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
        >
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4" />
            <div className="text-sm font-medium">{title}</div>
          </div>
          <p className="mt-1 text-xs text-muted-foreground line-clamp-1 pl-6">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}