import { Clock, CheckCircle2, Circle, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Match } from "@/lib/types"

interface MatchCardProps {
  match: Match
  showZone?: boolean
}

const statusConfig = {
  pendiente: {
    label: "Pendiente",
    icon: Clock,
    className: "bg-secondary text-secondary-foreground",
  },
  "en-juego": {
    label: "En Juego",
    icon: Circle,
    className: "bg-destructive text-destructive-foreground",
  },
  finalizado: {
    label: "Finalizado",
    icon: CheckCircle2,
    className: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
  },
}

export function MatchCard({ match, showZone = true }: MatchCardProps) {
  const status = statusConfig[match.status]
  const StatusIcon = status.icon

  const pair1Won =
    match.status === "finalizado" &&
    match.score1 &&
    match.score2 &&
    match.score1.filter((s, i) => s > (match.score2?.[i] ?? 0)).length >
      match.score2.filter((s, i) => s > (match.score1?.[i] ?? 0)).length

  const pair2Won =
    match.status === "finalizado" &&
    match.score1 &&
    match.score2 &&
    match.score2.filter((s, i) => s > (match.score1?.[i] ?? 0)).length >
      match.score1.filter((s, i) => s > (match.score2?.[i] ?? 0)).length

  return (
    <Card className="overflow-hidden border-border bg-card">
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-secondary/30 px-4 py-2">
          <div className="flex items-center gap-2">
            <StatusIcon
              className={`h-3 w-3 ${match.status === "en-juego" ? "animate-pulse fill-destructive text-destructive" : "text-muted-foreground"}`}
            />
            <Badge className={status.className}>{status.label}</Badge>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            {match.time && <span>{match.time}</span>}
            {match.court && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {match.court}
              </span>
            )}
          </div>
        </div>

        {/* Match Content */}
        <div className="p-4">
          {/* Pair 1 */}
          <div
            className={`flex items-center justify-between rounded-lg p-3 transition-colors ${
              pair1Won ? "bg-emerald-500/10" : "bg-transparent"
            }`}
          >
            <div className="flex items-center gap-3">
              {pair1Won && (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                  W
                </span>
              )}
              <div>
                <p className={`font-semibold ${pair1Won ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}`}>
                  {match.pair1.player1.name} {match.pair1.player1.lastName}
                </p>
                <p className={`text-sm ${pair1Won ? "text-emerald-600/80 dark:text-emerald-400/80" : "text-muted-foreground"}`}>
                  {match.pair1.player2.name} {match.pair1.player2.lastName}
                </p>
              </div>
            </div>
            {match.score1 && (
              <div className="flex items-center gap-1">
                {match.score1.map((set, index) => (
                  <span
                    key={index}
                    className={`flex h-9 w-9 items-center justify-center rounded text-lg font-bold ${
                      set > (match.score2?.[index] ?? 0)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {set}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* VS Divider */}
          <div className="my-2 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium text-muted-foreground">VS</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Pair 2 */}
          <div
            className={`flex items-center justify-between rounded-lg p-3 transition-colors ${
              pair2Won ? "bg-emerald-500/10" : "bg-transparent"
            }`}
          >
            <div className="flex items-center gap-3">
              {pair2Won && (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                  W
                </span>
              )}
              <div>
                <p className={`font-semibold ${pair2Won ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}`}>
                  {match.pair2.player1.name} {match.pair2.player1.lastName}
                </p>
                <p className={`text-sm ${pair2Won ? "text-emerald-600/80 dark:text-emerald-400/80" : "text-muted-foreground"}`}>
                  {match.pair2.player2.name} {match.pair2.player2.lastName}
                </p>
              </div>
            </div>
            {match.score2 && (
              <div className="flex items-center gap-1">
                {match.score2.map((set, index) => (
                  <span
                    key={index}
                    className={`flex h-9 w-9 items-center justify-center rounded text-lg font-bold ${
                      set > (match.score1?.[index] ?? 0)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {set}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Zone info */}
          {showZone && match.zone && (
            <div className="mt-3 text-center">
              <span className="text-xs font-medium text-muted-foreground">{match.zone}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
