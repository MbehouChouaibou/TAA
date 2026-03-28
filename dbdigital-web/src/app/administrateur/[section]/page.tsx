import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { AdminSection } from "@/components/admin/adminSections";
import { OverviewSection } from "@/components/admin/sections/OverviewSection";
import { SecuritySection } from "@/components/admin/sections/SecuritySection";
import { TeamSection } from "@/components/admin/sections/TeamSection";
import adminSections from "@/components/admin/adminSections";
import { WorkspaceLayout } from "@/layout/WorkspaceLayout";

const sectionComponents: Record<AdminSection["id"], () => React.JSX.Element> = {
  overview: OverviewSection,
  team: TeamSection,
  security: SecuritySection,
};

const sectionMetadata: Record<string, Metadata> = {
  overview: { title: "Vue d'ensemble | Admin" },
  team: { title: "Équipe | Admin" },
  security: { title: "Sécurité | Admin" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  return sectionMetadata[section] ?? { title: "Administration" };
}

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section: sectionId } = await params;
  const section = adminSections.find((item) => item.id === sectionId);

  if (!section) {
    notFound();
  }

  const SectionContent = sectionComponents[section.id] ?? OverviewSection;
  const navigationItems = adminSections.map((item) => ({
    label: item.label,
    href: `/administrateur/${item.id}`,
    icon: item.icon,
  }));

  return (
    <WorkspaceLayout
      title="DBDigital Admin"
      navbarLinks={navigationItems}
      navbarActions={[{ label: "Connexion", href: "/auth/login", icon: "logout" }]}
      sidebarTitle="Administration"
      sidebarSubtitle="Pilotage des operations"
      sidebarGroups={[
        {
          id: "admin-core",
          label: "Gestion",
          items: adminSections.map((item) => ({
            id: item.id,
            label: item.label,
            href: `/administrateur/${item.id}`,
            icon: item.icon,
            badge: item.badge,
          })),
        },
      ]}
      sidebarFooterItems={[
        {
          id: "admin-home",
          label: "Accueil",
          href: "/",
          icon: "home",
        },
      ]}
    >
      <section className="space-y-6">
        <header className="space-y-1">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {section.label}
          </p>
          <h1 className="text-3xl font-semibold text-foreground">{section.label}</h1>
        </header>
        <SectionContent />
      </section>
    </WorkspaceLayout>
  );
}
