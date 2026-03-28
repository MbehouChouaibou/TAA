import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button-variants";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-linear-to-b from-background via-background to-muted/30">
      <div className="mx-auto flex w-full max-w-3xl flex-col px-6 py-16">
        <Card>
          <CardHeader>
            <CardTitle>Page introuvable</CardTitle>
            <CardDescription>
              La ressource demandée n&apos;existe pas ou a été déplacée.
            </CardDescription>
          </CardHeader>
            <CardContent>
              <Link href="/" className={buttonVariants({ variant: "default" })}>
                Retour à l&apos;accueil
              </Link>
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
