import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { workspaces } from "@/lib/workspaces";
import { PageLayout } from "@/layout/PageLayout";

const authActions = {
  "forgot-password": {
    title: "Mot de passe oublie",
    description:
      "Recevez un lien par email pour reinitialiser votre mot de passe.",
    submitLabel: "Envoyer le lien",
  },
  "create-account": {
    title: "Creer un compte",
    description: "Definissez votre profil et le type de compte associe.",
    submitLabel: "Creer le compte",
  },
} as const;

export async function generateStaticParams() {
  return Object.keys(authActions).map((action) => ({ action }));
}

export default async function AuthActionPage({
  params,
}: {
  params: Promise<{ action: string }>;
}) {
  const { action } = await params;
  const content = authActions[action as keyof typeof authActions];

  if (!content) {
    notFound();
  }

  const isForgotPassword = action === "forgot-password";

  return (
    <PageLayout
      eyebrow="Auth"
      title={content.title}
      description={content.description}
    >
      <Card>
        <CardHeader>
          <CardTitle>{content.title}</CardTitle>
          <CardDescription>
            Cette page est un parcours dynamique basé sur le segment d&rsquo;URL.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            {isForgotPassword ? (
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="vous@entreprise.com"
                  autoComplete="email"
                  required
                />
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Nom et prenom"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="create-email">Email</Label>
                  <Input
                    id="create-email"
                    name="email"
                    type="email"
                    placeholder="vous@entreprise.com"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="create-password">Mot de passe</Label>
                  <Input
                    id="create-password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="account-role">Type de compte</Label>
                  <Select id="account-role" name="role" defaultValue="client">
                    {workspaces.map((workspace) => (
                      <option key={workspace.slug} value={workspace.slug}>
                        {workspace.actor}
                      </option>
                    ))}
                  </Select>
                </div>
              </>
            )}
            <Button type="submit" className="w-full">
              {content.submitLabel}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/auth/login"
          className={buttonVariants({ variant: "outline" })}
        >
          Retour à la connexion
        </Link>
        <Link href="/" className={buttonVariants({ variant: "ghost" })}>
          Retour à l&apos;accueil
        </Link>
      </div>
    </PageLayout>
  );
}
