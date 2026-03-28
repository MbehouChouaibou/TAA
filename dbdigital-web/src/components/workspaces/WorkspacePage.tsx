import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button-variants";
import { getWorkspace } from "@/lib/workspaces";
import { WorkspaceLayout } from "@/layout/WorkspaceLayout";
import type { WorkspacePageProps } from "@/types/workspace";

export default function WorkspacePage({ slug }: WorkspacePageProps) {
  const entry = getWorkspace(slug);

  if (!entry) {
    notFound();
  }

  return (
    <WorkspaceLayout
      title={entry.actor}
      navbarLinks={[
        {
          label: "Tableau de bord",
          href: `/${entry.slug}`,
          icon: "dashboard",
        },
      ]}
      navbarActions={[
        { label: "Connexion", href: "/auth/login", icon: "logout" },
      ]}
      sidebarTitle={entry.actor}
      sidebarSubtitle={entry.description}
      sidebarGroups={[
        {
          id: `${entry.slug}-navigation`,
          label: "Navigation",
          items: [
            {
              id: `${entry.slug}-dashboard`,
              label: "Tableau de bord",
              href: `/${entry.slug}`,
              icon: "dashboard",
            },
          ],
        },
        {
          id: `${entry.slug}-resources`,
          label: "Raccourcis",
          collapsible: true,
          items: [
            {
              id: `${entry.slug}-home`,
              label: "Accueil",
              href: "/",
              icon: "home",
            },
            {
              id: `${entry.slug}-login`,
              label: "Connexion",
              href: "/auth/login",
              icon: "logout",
            },
          ],
        },
      ]}
    >
      <div className="space-y-6">
        <Card>
          <CardHeader className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Workspace</Badge>
              <Badge variant="outline">{entry.actor}</Badge>
            </div>
            <CardTitle className="text-xl">{entry.actor}</CardTitle>
            <CardDescription>{entry.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link
              href="/auth/login"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Retour a la connexion
            </Link>
            <Link
              href="/"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Retour a l&apos;accueil
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tableau de bord</CardTitle>
            <CardDescription>
              Resume des activites principales pour ce workspace.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Acteur
                </p>
                <p className="mt-2 text-base font-semibold text-foreground">
                  {entry.actor}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Description
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {entry.description}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Statut
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Workspace actif et configure.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Prochaine action
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Completer le profil et inviter l&apos;equipe.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </WorkspaceLayout>
  );
}
