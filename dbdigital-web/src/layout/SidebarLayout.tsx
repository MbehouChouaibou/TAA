import { cn } from "@/lib/utils";

type SidebarLayoutProps = {
  sidebar: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function SidebarLayout({
  sidebar,
  children,
  className,
}: SidebarLayoutProps) {
  return (
    <main
      className={cn(
        "min-h-screen bg-gradient-to-b from-background via-background to-muted/30",
        className
      )}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-10 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-4">{sidebar}</aside>
        <section className="space-y-6">{children}</section>
      </div>
    </main>
  );
}
