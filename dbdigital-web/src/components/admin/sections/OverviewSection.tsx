import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { WorkspaceSectionLayout } from "@/components/layout/WorkspaceSectionLayout";
import { getReservations } from "@/lib/actions/reservations.actions";
import { getUsers } from "@/lib/actions/users.actions";
import type { Reservation } from "@/types/reservation";
import type { User } from "@/types/user";

const ROLE_LABELS: Array<User["roles"][number]> = [
  "ADMINISTRATEUR",
  "AGENT",
  "CLIENT",
  "CHAUFFEUR",
];

function buildRecentMessages(reservations: Reservation[]) {
  return reservations.slice(0, 3).map((reservation) => ({
    id: reservation.id,
    title: reservation.route,
    subtitle: `${reservation.customer} • ${reservation.boardingStatus ?? reservation.status}`,
  }));
}

export async function OverviewSection() {
  let users: User[] = [];
  let reservations: Reservation[] = [];

  try {
    [users, reservations] = await Promise.all([getUsers(), getReservations()]);
  } catch {
    users = [];
    reservations = [];
  }

  const activeUsers = users.filter((user) => user.enabled).length;
  const roleBreakdown = ROLE_LABELS.map((role) => ({
    label: role,
    value: String(users.filter((user) => user.roles.includes(role)).length),
  }));
  const statusPipeline = ["PENDING", "SCHEDULED", "BOARDING", "COMPLETED", "CANCELLED"].map(
    (status) => ({
      label: status,
      value: reservations.filter(
        (reservation) =>
          (reservation.boardingStatus ?? reservation.status).toUpperCase() === status
      ).length,
    })
  );
  const paymentBreakdown = ["MOMO", "CASH", "CARD"].map((method) => ({
    label: method,
    value: reservations.filter(
      (reservation) => (reservation.paymentMethod ?? "").toUpperCase() === method
    ).length,
  }));
  const scheduledReservations = reservations.filter(
    (reservation) =>
      (reservation.boardingStatus ?? reservation.status).toUpperCase() === "SCHEDULED"
  ).length;
  const recentMessages = buildRecentMessages(reservations);

  return (
    <WorkspaceSectionLayout
      title="Vue d'ensemble"
      description="Vue synthétique alimentee par les comptes et reservations actuellement remontes par le backend."
      stats={[
        { label: "Utilisateurs", value: String(users.length) },
        { label: "Utilisateurs actifs", value: String(activeUsers) },
        { label: "Reservations", value: String(reservations.length) },
        { label: "Departs programmes", value: String(scheduledReservations) },
      ]}
      primaryTitle="Activite recente"
      primaryDescription="Vue moderne des reservations, des priorites du jour et des raccourcis les plus utiles."
      primaryContent={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Link
              href="/administrateur/accounts"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Ouvrir les comptes
            </Link>
            <Link
              href="/administrateur/reservations"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Gerer les reservations
            </Link>
            <Link
              href="/administrateur/profile"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Voir le profil admin
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {(recentMessages.length
              ? recentMessages
              : [
                  {
                    id: "empty",
                    title: "Aucune reservation recente",
                    subtitle:
                      "Les prochaines activites apparaitront ici des que le backend renverra des donnees.",
                  },
                ]).map((message) => (
              <div
                key={message.id}
                className="rounded-2xl border border-border/70 bg-background/80 p-4"
              >
                <p className="text-sm font-medium text-foreground">{message.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{message.subtitle}</p>
                <Badge variant="outline" className="mt-3">
                  Endpoint actif
                </Badge>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Pipeline des reservations
            </p>
            <div className="mt-4 space-y-3">
              {statusPipeline.map((item) => {
                const width = reservations.length
                  ? Math.max(8, Math.round((item.value / reservations.length) * 100))
                  : 8;

                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm text-foreground">
                      <span>{item.label}</span>
                      <span>{item.value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted">
                      <div
                        className="h-2 rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      }
      secondaryTitle="Lecture rapide"
      secondaryDescription="Repartition des roles et paiements visibles dans les donnees remontees."
      secondaryContent={[...roleBreakdown, ...paymentBreakdown].map((item) => (
        <div
          key={item.label}
          className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:bg-white/10"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-slate-200">{item.label}</p>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white">
              {item.value}
            </span>
          </div>
        </div>
      ))}
    />
  );
}
