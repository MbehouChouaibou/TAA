export type Workspace = {
  slug: "client" | "agent" | "administrateur" | "chauffeur";
  actor: string;
  description: string;
};

export const workspaces: Workspace[] = [
  {
    slug: "client",
    actor: "CLIENT",
    description: "Utilisateur de l'application mobile",
  },
  {
    slug: "agent",
    actor: "AGENT",
    description: "Employé de l'agence",
  },
  {
    slug: "administrateur",
    actor: "ADMINISTRATEUR",
    description: "Gestionnaire du système",
  },
  {
    slug: "chauffeur",
    actor: "CHAUFFEUR",
    description: "Conducteur du bus",
  },
];

export function getWorkspace(slug: string) {
  return workspaces.find((workspace) => workspace.slug === slug);
}
