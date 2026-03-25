"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { workspaces } from "@/lib/workspaces";

const defaultRole = workspaces[0]?.slug ?? "client";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<string>(defaultRole);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/${role}`);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl animate-[float_14s_ease-in-out_infinite]" />
      <div className="absolute -right-32 bottom-12 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl animate-[float_16s_ease-in-out_infinite]" />
      <div className="absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl animate-[float_12s_ease-in-out_infinite]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12">
        <Link
          href="/"
          className="text-sm text-slate-300 transition hover:text-white"
        >
          Retour a l'accueil
        </Link>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-6 animate-[fade-up_0.6s_ease-out]">
            <Badge variant="secondary" className="w-fit bg-white/10 text-white">
              Workspaces
            </Badge>
            <h1 className="text-4xl font-semibold tracking-tight text-white">
              Connexion rapide et securisee.
            </h1>
            <p className="max-w-xl text-sm text-slate-300">
              Connectez-vous et choisissez votre type de compte pour etre
              redirige vers le workspace adapte.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Verification des acces",
                "Redirection par role",
                "Interface unifiee",
                "Support centralise",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                >
                  <p className="text-sm font-semibold text-white">{item}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Experience optimisee pour chaque equipe.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-6">
            <Card className="border-white/10 bg-white/10 text-slate-100 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.9)] backdrop-blur-xl animate-[fade-up_0.8s_ease-out]">
              <CardHeader>
                <CardTitle className="text-white">Se connecter</CardTitle>
                <CardDescription className="text-slate-300">
                  Redirection automatique selon votre role.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-200">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="vous@entreprise.com"
                      autoComplete="email"
                      required
                      className="border-white/10 bg-slate-900/60 text-slate-100 placeholder:text-slate-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-slate-200">
                      Mot de passe
                    </Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      className="border-white/10 bg-slate-900/60 text-slate-100 placeholder:text-slate-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-slate-200">
                      Type de compte
                    </Label>
                    <Select
                      id="role"
                      name="role"
                      value={role}
                      onChange={(event) => setRole(event.target.value)}
                      className="border-white/10 bg-slate-900/60 text-slate-100"
                    >
                      {workspaces.map((workspace) => (
                        <option key={workspace.slug} value={workspace.slug}>
                          {workspace.actor}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <Button type="submit" className="w-full">
                    Se connecter
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-white/5 text-slate-100 backdrop-blur-xl animate-[fade-up_1s_ease-out]">
              <CardHeader>
                <CardTitle className="text-white">Besoin d'aide</CardTitle>
                <CardDescription className="text-slate-400">
                  Acces rapide aux parcours dynamiques.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Link
                  href="/auth/forgot-password"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "border-white/20 text-white hover:bg-white/10 hover:text-white",
                  })}
                >
                  Mot de passe oublie
                </Link>
                <Link
                  href="/auth/create-account"
                  className={buttonVariants({
                    variant: "secondary",
                    className:
                      "bg-white/10 text-white hover:bg-white/20 hover:text-white",
                  })}
                >
                  Creer un compte
                </Link>
                <Link
                  href="/"
                  className={buttonVariants({
                    variant: "ghost",
                    className: "text-slate-300 hover:text-white",
                  })}
                >
                  Retour a l'accueil
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
