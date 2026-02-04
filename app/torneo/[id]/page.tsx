import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Trophy,
  Award,
  Medal,
  Info,
  UserCheck,
  Swords,
  Grid3X3,
  GitBranch,
} from "lucide-react";
import { Header } from "@/components/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MatchCard } from "@/components/match-card";
import { ZoneTable } from "@/components/zone-table";
import { Bracket } from "@/components/bracket";
import { getTournamentById } from "@/lib/mock-data";

interface TournamentPageProps {
  params: Promise<{ id: string }>;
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
    month: "long",
    year: "numeric",
  });
}

export default async function TournamentPage({ params }: TournamentPageProps) {
  const { id } = await params;
  const tournament = getTournamentById(id);

  if (!tournament) {
    notFound();
  }

  const status = statusConfig[tournament.status];

  // Collect all matches from zones
  const allMatches = tournament.zones?.flatMap((zone) => zone.matches) || [];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Tournament Header */}
      <section className="relative overflow-hidden border-b border-border bg-secondary/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Button variant="ghost" asChild className="mb-6 -ml-2">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Torneos
            </Link>
          </Button>

          {/* Header Content */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <Badge className={status.className}>{status.label}</Badge>
              <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {tournament.name}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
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

              {/* Meta Info */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Calendar className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm">
                    {formatDate(tournament.startDate)} -{" "}
                    {formatDate(tournament.endDate)}
                  </span>
                </div>
                {tournament.location && (
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm">{tournament.location}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Users className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm">
                    {tournament.pairsCount} parejas
                  </span>
                </div>
                {tournament.prize && (
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Trophy className="h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm font-semibold ">
                      {tournament.prize}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Summary (for finished tournaments) */}
          {tournament.status === "finalizado" && tournament.champion && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Champion */}
              <Card className="border-accent/50 bg-accent/10">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent">
                    <Trophy className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Campeones
                    </p>
                    <p className="font-bold text-foreground">
                      {tournament.champion.player1.lastName} /{" "}
                      {tournament.champion.player2.lastName}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Runner Up */}
              {tournament.runnerUp && (
                <Card className="border-border bg-card">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                      <Award className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Subcampeones
                      </p>
                      <p className="font-bold text-foreground">
                        {tournament.runnerUp.player1.lastName} /{" "}
                        {tournament.runnerUp.player2.lastName}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Semifinalists */}
              {tournament.semifinalists &&
                tournament.semifinalists.length > 0 && (
                  <Card className="border-border bg-card sm:col-span-2 lg:col-span-2">
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                        <Medal className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          Semifinalistas
                        </p>
                        <p className="font-bold text-foreground">
                          {tournament.semifinalists
                            .map(
                              (pair) =>
                                `${pair.player1.lastName} / ${pair.player2.lastName}`,
                            )
                            .join(" • ")}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
            </div>
          )}
        </div>
      </section>

      {/* Tabs Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Tabs defaultValue="info" className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="info" className="gap-2">
              <Info className="h-4 w-4" />
              <span className="hidden sm:inline">Info</span>
            </TabsTrigger>
            <TabsTrigger value="parejas" className="gap-2">
              <UserCheck className="h-4 w-4" />
              <span className="hidden sm:inline">Parejas</span>
            </TabsTrigger>
            <TabsTrigger value="partidos" className="gap-2">
              <Swords className="h-4 w-4" />
              <span className="hidden sm:inline">Partidos</span>
            </TabsTrigger>
            <TabsTrigger value="zonas" className="gap-2">
              <Grid3X3 className="h-4 w-4" />
              <span className="hidden sm:inline">Zonas</span>
            </TabsTrigger>
            <TabsTrigger value="llaves" className="gap-2">
              <GitBranch className="h-4 w-4" />
              <span className="hidden sm:inline">Llaves</span>
            </TabsTrigger>
          </TabsList>

          {/* Information Tab */}
          <TabsContent value="info">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle>Descripción del Torneo</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed text-muted-foreground">
                      {tournament.description ||
                        "Torneo oficial de pádel organizado por la asociación deportiva. Participan las mejores parejas de la categoría en formato de zonas clasificatorias seguido de llaves eliminatorias."}
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-lg bg-secondary/30 p-4">
                        <h4 className="text-sm font-semibold text-foreground">
                          Formato
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Fase de grupos + Eliminación directa
                        </p>
                      </div>
                      <div className="rounded-lg bg-secondary/30 p-4">
                        <h4 className="text-sm font-semibold text-foreground">
                          Canchas
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">
                          3 canchas disponibles
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle>Resumen</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Total Parejas
                      </span>
                      <span className="font-semibold text-foreground">
                        {tournament.pairsCount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Zonas
                      </span>
                      <span className="font-semibold text-foreground">
                        {tournament.zones?.length || 0}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Partidos Totales
                      </span>
                      <span className="font-semibold text-foreground">
                        {allMatches.length + (tournament.bracket?.length || 0)}
                      </span>
                    </div>
                    {tournament.prize && (
                      <div className="flex items-center justify-between border-t border-border pt-4">
                        <span className="text-sm text-muted-foreground">
                          Premio
                        </span>
                        <span className="text-lg font-bold text-white">
                          {tournament.prize}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Pairs Tab */}
          <TabsContent value="parejas">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Parejas Inscritas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {tournament.zones?.flatMap((zone) =>
                    zone.pairs.map((pair) => (
                      <div
                        key={pair.id}
                        className="flex items-center gap-4 rounded-lg bg-secondary/30 p-4"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                          {pair.ranking || "-"}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">
                            {pair.player1.name} {pair.player1.lastName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {pair.player2.name} {pair.player2.lastName}
                          </p>
                        </div>
                      </div>
                    )),
                  ) || (
                    <p className="col-span-full text-center text-muted-foreground">
                      No hay parejas registradas aún
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Matches Tab */}
          <TabsContent value="partidos">
            <div className="space-y-6">
              {tournament.zones?.map((zone) => (
                <div key={zone.id}>
                  <h3 className="mb-4 text-lg font-semibold text-foreground">
                    {zone.name}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {zone.matches.map((match) => (
                      <MatchCard
                        key={match.id}
                        match={match}
                        showZone={false}
                      />
                    ))}
                  </div>
                </div>
              )) || (
                <p className="text-center text-muted-foreground">
                  No hay partidos programados aún
                </p>
              )}
            </div>
          </TabsContent>

          {/* Zones Tab */}
          <TabsContent value="zonas">
            <div className="grid gap-6 lg:grid-cols-2">
              {tournament.zones?.map((zone) => (
                <ZoneTable key={zone.id} zone={zone} />
              )) || (
                <p className="text-center text-muted-foreground">
                  No hay zonas definidas aún
                </p>
              )}
            </div>
          </TabsContent>

          {/* Bracket Tab */}
          <TabsContent value="llaves">
            {tournament.bracket && tournament.bracket.length > 0 ? (
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle>Llave Eliminatoria</CardTitle>
                </CardHeader>
                <CardContent>
                  <Bracket matches={tournament.bracket} />
                </CardContent>
              </Card>
            ) : (
              <Card className="border-border bg-card">
                <CardContent className="py-12 text-center">
                  <GitBranch className="mx-auto h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 text-muted-foreground">
                    Las llaves eliminatorias estarán disponibles una vez
                    finalizada la fase de grupos
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/20 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">
            Asociación de Pádel - Todos los derechos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}
