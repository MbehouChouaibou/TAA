import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const SECURITY_NOTES = [
  { title: "Audit en cours", detail: "Modules de réservation en revue" },
  { title: "Mises à jour", detail: "Correctifs de tokens planifiés" },
  { title: "Monitoring", detail: "Aucune alerte critique détectée" },
];

export function SecuritySection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sécurité</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">État général</p>
          <Progress value={82} className="mt-2" />
          <p className="text-sm text-muted-foreground">Conformité à 82%.</p>
        </div>
        <div className="rounded-xl border border-border bg-background/50 p-4">
          <div className="space-y-4">
            {SECURITY_NOTES.map((note) => (
              <div key={note.title}>
                <p className="text-sm font-semibold text-foreground">{note.title}</p>
                <p className="text-xs text-muted-foreground">{note.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
