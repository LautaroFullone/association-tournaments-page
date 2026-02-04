"use client"

import { RequireAuth } from "@/lib/admin-auth"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { rankings } from "@/lib/mock-data"
import { Medal, RefreshCw, Download, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { useState } from "react"
import { ConfirmModal } from "@/components/confirm-modal"

export default function AdminRankingPage() {
  const [recalculateModalOpen, setRecalculateModalOpen] = useState(false)
  const [isRecalculating, setIsRecalculating] = useState(false)

  const handleRecalculate = async () => {
    setIsRecalculating(true)
    // Simular recálculo
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsRecalculating(false)
    setRecalculateModalOpen(false)
  }

  const getTrendIcon = (position: number) => {
    const random = Math.floor(Math.random() * 3)
    if (random === 0) return <TrendingUp className="h-3 w-3 text-emerald-500" />
    if (random === 1) return <TrendingDown className="h-3 w-3 text-destructive" />
    return <Minus className="h-3 w-3 text-muted-foreground" />
  }

  return (
    <RequireAuth>
      <div className="min-h-screen bg-background">
        <AdminSidebar />
        
        <main className="pb-20 lg:pb-0 lg:pl-64">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Ranking</h1>
                <p className="mt-1 text-muted-foreground">
                  Gestiona el ranking de jugadores
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Exportar
                </Button>
                <Button onClick={() => setRecalculateModalOpen(true)}>
                  <RefreshCw className={`mr-2 h-4 w-4 ${isRecalculating ? "animate-spin" : ""}`} />
                  Recalcular
                </Button>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Masculino */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Medal className="h-5 w-5 text-primary" />
                    Ranking Masculino
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {rankings.masculino.map((entry) => (
                      <div 
                        key={entry.player.id}
                        className="flex items-center justify-between rounded-lg border border-border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                            entry.position === 1 ? "bg-yellow-500/20 text-yellow-500" :
                            entry.position === 2 ? "bg-gray-400/20 text-gray-400" :
                            entry.position === 3 ? "bg-amber-600/20 text-amber-600" :
                            "bg-muted text-muted-foreground"
                          }`}>
                            {entry.position}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {entry.player.name} {entry.player.lastName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {entry.tournamentsPlayed} torneos
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getTrendIcon(entry.position)}
                          <Badge variant="outline">{entry.points} pts</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Femenino */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Medal className="h-5 w-5 text-primary" />
                    Ranking Femenino
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {rankings.femenino.map((entry) => (
                      <div 
                        key={entry.player.id}
                        className="flex items-center justify-between rounded-lg border border-border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                            entry.position === 1 ? "bg-yellow-500/20 text-yellow-500" :
                            entry.position === 2 ? "bg-gray-400/20 text-gray-400" :
                            entry.position === 3 ? "bg-amber-600/20 text-amber-600" :
                            "bg-muted text-muted-foreground"
                          }`}>
                            {entry.position}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {entry.player.name} {entry.player.lastName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {entry.tournamentsPlayed} torneos
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getTrendIcon(entry.position)}
                          <Badge variant="outline">{entry.points} pts</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        {/* Recalculate Confirmation Modal */}
        <ConfirmModal
          open={recalculateModalOpen}
          onOpenChange={setRecalculateModalOpen}
          title="Recalcular Ranking"
          description="¿Deseas recalcular el ranking de todos los jugadores? Este proceso puede tardar unos momentos."
          confirmText={isRecalculating ? "Recalculando..." : "Recalcular"}
          cancelText="Cancelar"
          onConfirm={handleRecalculate}
          variant="warning"
        />
      </div>
    </RequireAuth>
  )
}
