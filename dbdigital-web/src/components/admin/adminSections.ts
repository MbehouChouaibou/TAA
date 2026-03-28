import type { NavigationIconName } from "@/types/layout";

export type AdminSection = {
  id: string;
  label: string;
  icon: NavigationIconName;
  badge?: string;
};

const sections: AdminSection[] = [
  { id: "overview", label: "Vue d'ensemble", icon: "dashboard" },
  { id: "team", label: "Équipe", icon: "team" },
  { id: "security", label: "Sécurité", icon: "security" },
];

export { sections as adminSections };
export default sections;
