export type Workspace = {
  slug: "client" | "agent" | "administrateur" | "chauffeur";
  actor: string;
  description: string;
};

export type WorkspaceDashboardContentProps = {
  slug: Workspace["slug"];
};
