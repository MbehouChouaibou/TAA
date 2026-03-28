import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const STATISTICS = [
  { label: "Utilisateurs", value: "1 284" },
  { label: "Sessions", value: "6 412" },
  { label: "Tâches en cours", value: "18" },
  { label: "Tickets ouverts", value: "7" },
];

export function OverviewSection() {
  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Résumé</CardTitle>
          <CardDescription>Vue synthétique des KPI principaux.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATISTICS.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-muted/40 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Derniers événements enregistrés.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            "Nouvelle validation de KYC pour VIP Travel",
            "Alertes de performance pour le service de réservation",
            "Migration prévue de la base de données la semaine prochaine",
          ].map((message) => (
            <div key={message} className="rounded-xl border border-border bg-background/50 p-3">
              <p className="text-sm text-foreground">{message}</p>
              <Badge variant="outline" className="mt-2">
                Nouveau
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
