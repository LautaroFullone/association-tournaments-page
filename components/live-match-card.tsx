import { Circle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Match } from "@/lib/types"

interface LiveMatchCardProps {
  match: Match
}

export function LiveMatchCard({ match }: LiveMatchCardProps) {
  return (
    <Card className="overflow-hidden border-primary/30 bg-card">
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between bg-primary/10 px-4 py-2">
          <div className="flex items-center gap-2">
            <Circle className="h-2 w-2 animate-pulse fill-destructive text-destructive" />
            <span className="text-xs font-semibold uppercase tracking-wide text-destructive">
              En Vivo
            </span>
          </div>
          <span className="text-xs text-muted-foreground">{match.court}</span>
        </div>

        {/* Match Content */}
        <div className="space-y-3 p-4">
          {/* Pair 1 */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="font-semibold text-foreground">
                {match.pair1.player1.lastName} / {match.pair1.player2.lastName}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {match.score1?.map((set, index) => (
                <span
                  key={index}
                  className={`flex h-8 w-8 items-center justify-center rounded text-lg font-bold ${
                    (match.score1?.[index] ?? 0) > (match.score2?.[index] ?? 0)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {set}
                </span>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Pair 2 */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="font-semibold text-foreground">
                {match.pair2.player1.lastName} / {match.pair2.player2.lastName}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {match.score2?.map((set, index) => (
                <span
                  key={index}
                  className={`flex h-8 w-8 items-center justify-center rounded text-lg font-bold ${
                    (match.score2?.[index] ?? 0) > (match.score1?.[index] ?? 0)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {set}
                </span>
              ))}
            </div>
          </div>

          {/* Round info */}
          <div className="pt-2 text-center">
            <span className="text-xs font-medium text-muted-foreground">{match.zone}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
