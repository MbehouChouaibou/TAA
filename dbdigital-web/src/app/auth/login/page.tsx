"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  ReusableForm,
  type ReusableField,
} from "@/components/shared/ReusableForm";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api/bff";
import type { AuthRole } from "@/types/auth";
import { useLogin } from "@/hooks/useLogin";

const loginFields: ReusableField[] = [
  {
    name: "email",
    label: "Adresse email",
    type: "input",
    inputType: "email",
    placeholder: "vous@entreprise.com",
    required: true,
    labelClassName: "text-slate-700",
    controlClassName:
      "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary",
  },
  {
    name: "password",
    label: "Mot de passe",
    type: "input",
    inputType: "password",
    placeholder: "••••••••",
    required: true,
    labelClassName: "text-slate-700",
    controlClassName:
      "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary",
  },
];

const ROLE_REDIRECT: Record<AuthRole, string> = {
  ADMINISTRATEUR: "/administrateur",
  AGENT: "/agent",
  CLIENT: "/client",
  CHAUFFEUR: "/chauffeur",
};

const isAuthRole = (value: unknown): value is AuthRole =>
  typeof value === "string" && value in ROLE_REDIRECT;

const readRolesCookie = (): AuthRole[] => {
  if (typeof document === "undefined") return [];

  const match = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith("user_roles="));
  if (!match) return [];

  const raw = match.slice("user_roles=".length);
  try {
    const parsed = JSON.parse(decodeURIComponent(raw));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isAuthRole);
  } catch {
    return [];
  }
};

const getRoleRedirect = (roles: AuthRole[]) =>
  roles.map((role) => ROLE_REDIRECT[role]).find(Boolean) ?? null;

export default function LoginPage() {
  const router = useRouter();
  const { loginUser } = useLogin();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const resumeSession = async () => {
      try {
        const response = await api.get<{ success: boolean }>(
          "/actions/auth/refresh"
        );

        if (!active || !response.data.success) return;

        const redirectTo = getRoleRedirect(readRolesCookie());
        if (redirectTo) {
          router.replace(redirectTo);
        }
      } catch {
        // Silent failure; keep user on login
      }
    };

    resumeSession();
    return () => {
      active = false;
    };
  }, [router]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
    values: Record<string, FormDataEntryValue>
  ) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const email = typeof values.email === "string" ? values.email : "";
      const password =
        typeof values.password === "string" ? values.password : "";
      const res = await loginUser(email, password);

      if (!res.success) {
        setError(res.error || "Erreur inconnue lors de la connexion");
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Erreur serveur";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;accueil
        </Link>

        <div className="flex items-center justify-center min-h-[calc(100vh-100px)]">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl w-full">
            <div className="flex items-center justify-center">
              <div className="relative h-[50vh] w-full">
                <Image
                  src="/Logo.png"
                  alt="Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <ReusableForm
              title="Connexion"
              description="Accédez à votre espace personnel"
              onSubmit={handleSubmit}
              fields={loginFields}
              submitLabel={loading ? "Connexion..." : "Se connecter"}
              secondaryLabel="Créer un compte"
              onSecondaryAction={() =>
                router.push("/auth/create-account")
              }
              footerNote={
                <p className="text-xs text-center text-slate-500">
                  Une question ?{" "}
                  <Link
                    href="/contact"
                    className="text-primary hover:text-primary/80"
                  >
                    Contactez-nous
                  </Link>
                </p>
              }
              className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xl"
              extraContent={
                <div className="flex items-center justify-between">
                  <Field orientation="horizontal" className="items-center">
                    <Checkbox
                      id="remember-me"
                      name="rememberMe"
                      defaultChecked={false}
                      className="border-slate-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <FieldLabel
                      htmlFor="remember-me"
                      className="text-sm text-slate-700 font-normal cursor-pointer"
                    >
                      Se souvenir de moi
                    </FieldLabel>
                  </Field>
                  <Link
                    href="/auth/forgot-password"
                    className="text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>
              }
            />

            {error ? (
              <p className="text-red-500 text-center mt-4">{error}</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
