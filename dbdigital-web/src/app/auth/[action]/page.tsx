import { notFound } from "next/navigation";
import { RouteReady } from "@/components/layout/RouteReady";
import { LoginScreen } from "@/components/auth/LoginScreen";
import { AuthActionScreen } from "@/components/auth/AuthActionScreen";
import { authActionSlugs } from "@/lib/routes/auth-routes";
import type { AuthActionSlug } from "@/types/routes";

export function generateStaticParams() {
  return authActionSlugs.map((action) => ({ action }));
}

export default async function AuthActionPage({
  params,
}: {
  params: Promise<{ action: string }>;
}) {
  const { action } = await params;

  if (!authActionSlugs.includes(action as AuthActionSlug)) {
    notFound();
  }

  if (action === "login") {
    return (
      <>
        <RouteReady />
        <LoginScreen />
      </>
    );
  }

  return (
    <>
      <RouteReady />
      <AuthActionScreen action={action as Exclude<AuthActionSlug, "login">} />
    </>
  );
}
