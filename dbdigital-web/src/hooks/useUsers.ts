// /hooks/useUsers.ts

export function useUsers() {
  return fetch("/actions/users").then(res => res.json());
}