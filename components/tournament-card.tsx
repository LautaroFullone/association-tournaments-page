import Link from "next/link";
import { Calendar, MapPin, Users, Trophy, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Tournament } from "@/lib/types";

interface TournamentCardProps {
  tournament: Tournament;
}

const statusConfig = {
  "en-curso": {
    label: "En Curso",
    className: "bg-emerald-500 text-white",
  },
  proximo: {
    label: "Próximo",
    className: "bg-blue-500 text-white",
  },
  finalizado: {
    label: "Finalizado",
    className: "bg-secondary text-secondary-foreground",
  },
};

const genderLabels = {
  masculino: "Masculino",
  femenino: "Femenino",
  mixto: "Mixto",
};

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
  });
}

export function TournamentCard({ tournament }: TournamentCardProps) {
  const status = statusConfig[tournament.status];

  return (
    <Card className="group overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
      <CardContent className="p-0">
        {/* Header with status badge */}
        <div className="relative bg-secondary/50 px-5 py-4">
          <Badge className={status.className}>{status.label}</Badge>
          <div className="mt-3">
            <h3 className="text-xl font-bold text-foreground">
              {tournament.name}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-border text-muted-foreground"
              >
                {tournament.category} Categoría
              </Badge>
              <Badge
                variant="outline"
                className="border-border text-muted-foreground"
              >
                {genderLabels[tournament.gender]}
              </Badge>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4 p-5">
          {/* Date and Location */}
          <div className="grid gap-3">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 shrink-0 text-primary" />
              <span>
                {formatDate(tournament.startDate)} -{" "}
                {formatDate(tournament.endDate)}
              </span>
            </div>
            {tournament.location && (
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>{tournament.location}</span>
              </div>
            )}
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Users className="h-4 w-4 shrink-0 text-primary" />
              <span>{tournament.pairsCount} parejas</span>
            </div>
          </div>

          {/* Champions (only for finished tournaments) */}
          {tournament.status === "finalizado" && tournament.champion && (
            <div className="rounded-lg bg-secondary/50 p-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Campeones
                </span>
              </div>
              <p className="mt-1 font-semibold text-foreground">
                {tournament.champion.player1.name}{" "}
                {tournament.champion.player1.lastName} /{" "}
                {tournament.champion.player2.name}{" "}
                {tournament.champion.player2.lastName}
              </p>
            </div>
          )}

          {/* Prize */}
          {tournament.prize && (
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="text-sm text-muted-foreground">Premio</span>
              <span className="text-lg font-bold text-accent">
                {tournament.prize}
              </span>
            </div>
          )}

          {/* CTA */}
          <Button asChild className="w-full group-hover:bg-primary">
            <Link href={`/torneo/${tournament.id}`}>
              Ver Torneo
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
