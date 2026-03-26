import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { PageLayoutProps } from "@/types/layout";

export function PageLayout({
  children,
  title,
  description,
  eyebrow,
  className,
}: PageLayoutProps) {
  return (
    <main className={cn("min-h-screen bg-gradient-to-b from-background via-background to-muted/30", className)}>
      <div className="flex w-full flex-col gap-8 py-12">
        {(title || description || eyebrow) && (
          <header className="space-y-3">
            {eyebrow ? (
              <Badge variant="secondary" className="w-fit">
                {eyebrow}
              </Badge>
            ) : null}
            {title ? (
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                {title}
              </h1>
            ) : null}
            {description ? (
              <p className="max-w-2xl text-sm text-muted-foreground">
                {description}
              </p>
            ) : null}
          </header>
        )}
        {children}
      </div>
    </main>
  );
}
