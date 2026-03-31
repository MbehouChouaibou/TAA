import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RouteReady } from "@/components/layout/RouteReady";
import type { AdminSection } from "@/types/admin";
import { AccountsSection } from "@/components/admin/sections/AccountsSection";
import { OverviewSection } from "@/components/admin/sections/OverviewSection";
import { ParcelsSection } from "@/components/admin/sections/ParcelsSection";
import { ProfileSection } from "@/components/admin/sections/ProfileSection";
import { ReservationsSection } from "@/components/admin/sections/ReservationsSection";
import adminSections from "@/lib/navigation/admin-sections";
import type { SectionComponent, SectionPageProps } from "@/types/pages";

const sectionComponents: Record<AdminSection["id"], SectionComponent> = {
  overview: OverviewSection,
  accounts: AccountsSection,
  reservations: ReservationsSection,
  colis: ParcelsSection,
  profile: ProfileSection,
};

const sectionMetadata: Record<string, Metadata> = {
  overview: { title: "Vue d'ensemble | Admin" },
  accounts: { title: "Comptes | Admin" },
  reservations: { title: "Reservations | Admin" },
  colis: { title: "Colis | Admin" },
  profile: { title: "Profil | Admin" },
};

export async function generateMetadata({
  params,
}: SectionPageProps): Promise<Metadata> {
  const { section } = await params;
  return sectionMetadata[section] ?? { title: "Administration" };
}

export default async function AdminSectionPage({
  params,
}: SectionPageProps) {
  const { section: sectionId } = await params;
  const section = adminSections.find((item) => item.id === sectionId);

  if (!section) {
    notFound();
  }

  const SectionContent = sectionComponents[section.id] ?? OverviewSection;

  return (
    <section className="flex h-full w-full min-w-0 flex-1 flex-col px-4 py-4 sm:px-6 sm:py-6">
      <RouteReady />
      <div className="w-full min-w-0 flex-1">
        <SectionContent />
      </div>
    </section>
  );
}
