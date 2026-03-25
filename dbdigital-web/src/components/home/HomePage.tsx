import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  GlassCard,
  GlassCardContent,
  GlassCardDescription,
  GlassCardHeader,
  GlassCardTitle,
} from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const projects = [
  {
    title: "Portail de supervision",
    description:
      "Suivi des trajets et performance des agences avec des insights temps reel.",
    tags: ["Admin", "Monitoring"],
  },
  {
    title: "Experience client mobile",
    description:
      "Acces rapide aux billets, support et notifications personnalisees.",
    tags: ["Client", "Mobile"],
  },
  {
    title: "Console chauffeur",
    description:
      "Planning, retours et alertes pour des operations plus fluides.",
    tags: ["Chauffeur", "Ops"],
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-10">
        <nav className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">
              DB
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">DBDigital</p>
              <p className="text-xs text-muted-foreground">
                Service d'authentification
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <Link href="#home" className="transition hover:text-foreground">
              Home
            </Link>
            <Link href="#projects" className="transition hover:text-foreground">
              Projects
            </Link>
            <Link href="#contact" className="transition hover:text-foreground">
              Contact
            </Link>
          </div>
          <Link
            href="/auth/login"
            className={buttonVariants({ variant: "default" })}
          >
            Workspaces
          </Link>
        </nav>

        <section id="home" className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <Badge variant="secondary" className="w-fit">
              Home
            </Badge>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground">
              Authentification et routage vers les bons espaces de travail.
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground">
              Les utilisateurs sont rediriges vers leur workspace des qu'ils se
              connectent. Client, Agent, Administrateur ou Chauffeur, chacun
              retrouve son espace dedie.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/auth/login"
                className={buttonVariants({ variant: "default" })}
              >
                Acceder aux workspaces
              </Link>
              <Link
                href="/auth/create-account"
                className={buttonVariants({ variant: "outline" })}
              >
                Creer un compte
              </Link>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Workflow d'acces</CardTitle>
              <CardDescription>
                Des flux clairs pour connecter chaque acteur a son workspace.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                "Home vers Workspaces",
                "Connexion et verification",
                "Redirection selon role",
              ].map((step, index) => (
                <div
                  key={step}
                  className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/40 px-4 py-3"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Etape {index + 1}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {step}
                    </p>
                  </div>
                  <Badge variant="outline">Actif</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section id="projects" className="space-y-6">
          <div className="space-y-2">
            <Badge variant="secondary" className="w-fit">
              Projects
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Des projets pilotes pour chaque workspace
            </h2>
            <p className="max-w-2xl text-sm text-muted-foreground">
              Chaque equipe dispose d'une experience adaptee. Voici les
              projets mis en avant pour la phase beta.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <GlassCard key={project.title}>
                <GlassCardHeader>
                  <GlassCardTitle>{project.title}</GlassCardTitle>
                  <GlassCardDescription>{project.description}</GlassCardDescription>
                </GlassCardHeader>
                <GlassCardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="px-0">
                    En savoir plus
                  </Button>
                </GlassCardContent>
              </GlassCard>
            ))}
          </div>
        </section>

        <section id="contact" className="space-y-6">
          <div className="space-y-2">
            <Badge variant="secondary" className="w-fit">
              Contact
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Parlons de votre espace de travail
            </h2>
            <p className="max-w-2xl text-sm text-muted-foreground">
              Vous souhaitez personnaliser un workflow ? Laissez-nous un
              message.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Nous contacter</CardTitle>
              <CardDescription>
                Nous revenons vers vous en moins de 24h.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Input name="name" placeholder="Nom complet" />
                <Input name="email" type="email" placeholder="Email" />
              </div>
              <Textarea name="message" placeholder="Votre message" />
              <Button type="button" className="w-full md:w-auto">
                Envoyer
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
