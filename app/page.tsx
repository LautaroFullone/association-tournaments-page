import { Trophy, Calendar, CheckCircle, Zap } from "lucide-react"
import { Header } from "@/components/header"
import { TournamentCard } from "@/components/tournament-card"
import { LiveMatchCard } from "@/components/live-match-card"
import { tournaments, liveMatches } from "@/lib/mock-data"

const enCurso = tournaments.filter((t) => t.status === "en-curso")
const proximos = tournaments.filter((t) => t.status === "proximo")
const finalizados = tournaments.filter((t) => t.status === "finalizado")

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-secondary/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Torneos de Pádel
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Seduí todos los torneos, partidos y rankings de la asociación.
            </p>
          </div>

          {/* Stats */}
          {/*
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl bg-card/50 p-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{enCurso.length}</p>
                  <p className="text-sm text-muted-foreground">En Curso</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-card/50 p-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20">
                  <Calendar className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{proximos.length}</p>
                  <p className="text-sm text-muted-foreground">Próximos</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-card/50 p-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{finalizados.length}</p>
                  <p className="text-sm text-muted-foreground">Finalizados</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-card/50 p-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                  <Trophy className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{tournaments.length}</p>
                  <p className="text-sm text-muted-foreground">Total</p>
                </div>
              </div>
            </div>
          </div>
          */}
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* Live Matches */}
        {liveMatches.length > 0 && (
          <section>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-3 w-3 items-center justify-center">
                <span className="absolute h-3 w-3 animate-ping rounded-full bg-destructive opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-destructive" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">En Vivo Ahora</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {liveMatches.map((match) => (
                <LiveMatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        )}

        {/* Torneos en Curso */}
        {enCurso.length > 0 && (
          <section>
            <div className="mb-6 flex items-center gap-3">
              <Zap className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Torneos en Curso</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {enCurso.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </div>
          </section>
        )}

        {/* Próximos Torneos */}
        {proximos.length > 0 && (
          <section>
            <div className="mb-6 flex items-center gap-3">
              <Calendar className="h-6 w-6 text-blue-500" />
              <h2 className="text-2xl font-bold text-foreground">Próximos Torneos</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {proximos.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </div>
          </section>
        )}

        {/* Torneos Finalizados */}
        {finalizados.length > 0 && (
          <section>
            <div className="mb-6 flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-emerald-500" />
              <h2 className="text-2xl font-bold text-foreground">Torneos Finalizados</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {finalizados.map((tournament) => (
                <TournamentCard key={tournament.id} tournament={tournament} />
              ))}
            </div>
          </section>
        )}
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
  )
}
