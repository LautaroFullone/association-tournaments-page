"use client"

import { Trophy } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { BracketMatch } from "@/lib/types"

interface BracketProps {
  matches: BracketMatch[]
}

const roundNames: Record<number, string> = {
  1: "Semifinales",
  2: "Final",
}

function BracketMatchCard({ match }: { match: BracketMatch }) {
  const pair1Won = match.winner?.id === match.pair1?.id
  const pair2Won = match.winner?.id === match.pair2?.id

  return (
    <Card className="min-w-[240px] overflow-hidden border-border bg-card">
      <CardContent className="p-0">
        {/* Pair 1 */}
        <div
          className={`flex items-center justify-between border-b border-border p-3 ${
            pair1Won ? "bg-emerald-500/10" : ""
          }`}
        >
          <div className="flex items-center gap-2">
            {pair1Won && <Trophy className="h-4 w-4 text-accent" />}
            <span className={`font-medium ${pair1Won ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}`}>
              {match.pair1
                ? `${match.pair1.player1.lastName} / ${match.pair1.player2.lastName}`
                : "Por definir"}
            </span>
          </div>
          {match.score1 && (
            <div className="flex gap-1">
              {match.score1.map((set, i) => (
                <span
                  key={i}
                  className={`flex h-6 w-6 items-center justify-center rounded text-sm font-bold ${
                    set > (match.score2?.[i] ?? 0)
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

        {/* Pair 2 */}
        <div className={`flex items-center justify-between p-3 ${pair2Won ? "bg-emerald-500/10" : ""}`}>
          <div className="flex items-center gap-2">
            {pair2Won && <Trophy className="h-4 w-4 text-accent" />}
            <span className={`font-medium ${pair2Won ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}`}>
              {match.pair2
                ? `${match.pair2.player1.lastName} / ${match.pair2.player2.lastName}`
                : "Por definir"}
            </span>
          </div>
          {match.score2 && (
            <div className="flex gap-1">
              {match.score2.map((set, i) => (
                <span
                  key={i}
                  className={`flex h-6 w-6 items-center justify-center rounded text-sm font-bold ${
                    set > (match.score1?.[i] ?? 0)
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
      </CardContent>
    </Card>
  )
}

export function Bracket({ matches }: BracketProps) {
  // Handle empty matches
  if (!matches || matches.length === 0) {
    return null
  }

  // Group matches by round
  const rounds = matches.reduce(
    (acc, match) => {
      if (!acc[match.round]) {
        acc[match.round] = []
      }
      acc[match.round].push(match)
      return acc
    },
    {} as Record<number, BracketMatch[]>
  )

  const roundNumbers = Object.keys(rounds)
    .map(Number)
    .sort((a, b) => a - b)

  if (roundNumbers.length === 0) {
    return null
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex min-w-max gap-8 p-4">
        {roundNumbers.map((roundNum) => (
          <div key={roundNum} className="flex flex-col gap-4">
            {/* Round Header */}
            <div className="text-center">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {roundNames[roundNum] || `Ronda ${roundNum}`}
              </h3>
            </div>

            {/* Matches */}
            <div
              className="flex flex-col justify-center gap-4"
              style={{
                minHeight: roundNum === 1 ? "auto" : `${Math.pow(2, roundNum - 1) * 120}px`,
              }}
            >
              {rounds[roundNum]
                .sort((a, b) => a.position - b.position)
                .map((match) => (
                  <BracketMatchCard key={match.id} match={match} />
                ))}
            </div>
          </div>
        ))}

        {/* Champion */}
        {rounds[Math.max(...roundNumbers)]?.[0]?.winner && (
          <div className="flex flex-col items-center justify-center gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">Campeón</h3>
            <Card className="min-w-[240px] border-accent bg-accent/10">
              <CardContent className="flex items-center gap-3 p-4">
                <Trophy className="h-8 w-8 text-accent" />
                <div>
                  <p className="font-bold text-foreground">
                    {rounds[Math.max(...roundNumbers)][0].winner?.player1.lastName} /{" "}
                    {rounds[Math.max(...roundNumbers)][0].winner?.player2.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {rounds[Math.max(...roundNumbers)][0].winner?.player1.name}{" "}
                    {rounds[Math.max(...roundNumbers)][0].winner?.player1.lastName} &{" "}
                    {rounds[Math.max(...roundNumbers)][0].winner?.player2.name}{" "}
                    {rounds[Math.max(...roundNumbers)][0].winner?.player2.lastName}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
