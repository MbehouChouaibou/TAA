// src/hooks/useLogin.ts
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { login, logout } from "@/lib/actions/auth.actions";

export function useLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loginUser = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await login({ email, password });
      if (result.success) {
        toast.success("Connexion réussie !");
        // BFF tells us exactly where to go based on role
        router.replace(result.redirectTo);
      }
      return result;
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Erreur inattendue lors de la connexion";
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logoutUser = async () => {
    await logout();
    router.push("/login");
  };

  return { loginUser, logoutUser, loading, error };
}
