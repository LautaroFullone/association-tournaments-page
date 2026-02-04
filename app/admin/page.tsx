"use client"

import { RequireAuth } from "@/lib/admin-auth"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Users, TrendingUp, ArrowRight, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { tournaments } from "@/lib/mock-data"

const activeTournaments = tournaments.filter(t => t.status === "en-curso")
const upcomingTournaments = tournaments.filter(t => t.status === "proximo")
const totalPairs = tournaments.reduce((acc, t) => acc + t.pairsCount, 0)

const stats = [
  { 
    label: "Torneos Activos", 
    value: activeTournaments.length.toString(),
    icon: Trophy,
    href: "/admin/torneos"
  },
  { 
    label: "Torneos Próximos", 
    value: upcomingTournaments.length.toString(),
    icon: TrendingUp,
    href: "/admin/torneos"
  },
  { 
    label: "Parejas Totales", 
    value: totalPairs.toString(),
    icon: Users,
    href: "/admin/torneos"
  },
]

const recentActivity = [
  { action: "Nuevo resultado cargado", details: "García/Rodríguez 6-4 6-3 vs Martínez/López", time: "Hace 5 min" },
  { action: "Pareja inscrita", details: "Torres/Díaz en Torneo Apertura 2025", time: "Hace 15 min" },
  { action: "Torneo creado", details: "Masters Verano 2025", time: "Hace 1 hora" },
  { action: "Resultado modificado", details: "Semifinal - Copa Primavera", time: "Hace 2 horas" },
]

const statusConfig: Record<string, { label: string; className: string }> = {
  "en-curso": { label: "En Curso", className: "bg-emerald-500 text-white" },
  "proximo": { label: "Próximo", className: "bg-blue-500 text-white" },
  "finalizado": { label: "Finalizado", className: "bg-secondary text-secondary-foreground" },
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("es-ES", { day: "numeric", month: "short" })
}

export default function AdminDashboardPage() {
  return (
    <RequireAuth>
      <div className="min-h-screen bg-background">
        <AdminSidebar />
        
        <main className="pb-20 lg:pb-0 lg:pl-64">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Dashboard</h1>
                <p className="mt-1 text-muted-foreground">
                  Bienvenido al panel de administración
                </p>
              </div>
              <Button asChild>
                <Link href="/admin/torneos">
                  <Trophy className="mr-2 h-4 w-4" />
                  Ver Torneos
                </Link>
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <Link key={stat.label} href={stat.href}>
                    <Card className="transition-colors hover:bg-accent/50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>

            {/* Content Grid */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Active Tournaments */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Torneos Activos</CardTitle>
                    <CardDescription>
                      Torneos en curso que requieren atención
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/admin/torneos">
                      Ver todos
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[...activeTournaments, ...upcomingTournaments].slice(0, 4).map((tournament) => {
                      const status = statusConfig[tournament.status]
                      return (
                        <Link 
                          key={tournament.id}
                          href={`/admin/torneos/${tournament.id}`}
                          className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4 transition-colors hover:bg-muted/50"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="truncate font-medium text-foreground">
                                {tournament.name}
                              </h3>
                              <Badge className={status.className}>{status.label}</Badge>
                            </div>
                            <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" />
                                {formatDate(tournament.startDate)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="h-3.5 w-3.5" />
                                {tournament.pairsCount} parejas
                              </span>
                            </div>
                          </div>
                          <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground" />
                        </Link>
                      )
                    })}
                    {activeTournaments.length === 0 && upcomingTournaments.length === 0 && (
                      <p className="py-8 text-center text-muted-foreground">
                        No hay torneos activos
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Actividad Reciente</CardTitle>
                  <CardDescription>
                    Últimas acciones en el sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="relative flex flex-col items-center">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          {index < recentActivity.length - 1 && (
                            <div className="absolute top-2 h-full w-px bg-border" />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <p className="text-sm font-medium text-foreground">
                            {activity.action}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {activity.details}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </RequireAuth>
  )
}
