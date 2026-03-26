// /hooks/useLogin.ts

export function useLogin() {
  const loginUser = (email: string, password: string) =>
    fetch("/actions/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }).then(res => res.json());

  return { loginUser };
}