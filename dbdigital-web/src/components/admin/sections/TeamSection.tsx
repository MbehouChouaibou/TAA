import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TEAM_MEMBERS = [
  { name: "Aurélie", role: "Directrice des opérations", status: "Actif" },
  { name: "Marc", role: "Chef de projet", status: "Actif" },
  { name: "Nil", role: "Responsable sécurité", status: "En déplacement" },
  { name: "Salomé", role: "Support client", status: "Disponible" },
];

export function TeamSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Équipe</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {TEAM_MEMBERS.map((member) => (
          <div
            key={member.name}
            className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                {member.name[0]}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            </div>
            <Badge variant={member.status === "Actif" ? "secondary" : "outline"}>
              {member.status}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
