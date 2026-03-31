// src/hooks/useLogin.ts
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { login, logout } from "@/lib/actions/auth.actions";
import { getLoadingBarRef } from "@/context/loading/loadingBarRef";

const LOGIN_ERROR_MESSAGE =
  "Connexion impossible. Verifiez votre adresse email et votre mot de passe, puis reessayez.";
const LOGIN_UNAVAILABLE_MESSAGE =
  "Connexion impossible pour le moment. Le service d'authentification semble indisponible.";

const isCredentialError = (message: string) => {
  const normalized = message.toLowerCase();

  return (
    normalized.includes("incorrect") ||
    normalized.includes("invalid") ||
    normalized.includes("bad credentials") ||
    normalized.includes("mot de passe") ||
    normalized.includes("password") ||
    normalized.includes("unauthorized") ||
    normalized.includes("401")
  );
};

const getDisplayErrorMessage = (error: unknown) => {
  if (!(error instanceof Error) || !error.message.trim()) {
    return LOGIN_UNAVAILABLE_MESSAGE;
  }

  return isCredentialError(error.message)
    ? LOGIN_ERROR_MESSAGE
    : LOGIN_UNAVAILABLE_MESSAGE;
};

export function useLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loginUser = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    getLoadingBarRef()?.start();

    try {
      const result = await login({ email, password });
      if (result.success) {
        toast.success("Connexion réussie !");
        router.replace(result.redirectTo);
      } else {
        const message = result.error && isCredentialError(result.error)
          ? LOGIN_ERROR_MESSAGE
          : LOGIN_UNAVAILABLE_MESSAGE;

        setError(message);
        toast.error(message);
        getLoadingBarRef()?.finish();
      }
      return result;
    } catch (error: unknown) {
      const message = getDisplayErrorMessage(error);
      setError(message);
      toast.error(message);
      getLoadingBarRef()?.finish();
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logoutUser = async () => {
    getLoadingBarRef()?.start();

    try {
      await logout();
      router.push("/auth/login");
    } catch (error: unknown) {
      getLoadingBarRef()?.finish();
      throw error;
    }
  };

  return { loginUser, logoutUser, loading, error };
}
