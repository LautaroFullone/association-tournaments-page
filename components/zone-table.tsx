import { ArrowUp, Minus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Zone } from "@/lib/types"

interface ZoneTableProps {
  zone: Zone
  qualifyingPositions?: number
}

export function ZoneTable({ zone, qualifyingPositions = 2 }: ZoneTableProps) {
  return (
    <Card className="overflow-hidden border-border bg-card">
      <CardHeader className="bg-secondary/30 pb-3">
        <CardTitle className="text-lg font-bold text-foreground">{zone.name}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="w-12 text-center text-xs font-semibold text-muted-foreground">
                  #
                </TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground">Pareja</TableHead>
                <TableHead className="text-center text-xs font-semibold text-muted-foreground">
                  PJ
                </TableHead>
                <TableHead className="text-center text-xs font-semibold text-muted-foreground">
                  PG
                </TableHead>
                <TableHead className="text-center text-xs font-semibold text-muted-foreground">
                  PP
                </TableHead>
                <TableHead className="hidden text-center text-xs font-semibold text-muted-foreground sm:table-cell">
                  SG
                </TableHead>
                <TableHead className="hidden text-center text-xs font-semibold text-muted-foreground sm:table-cell">
                  SP
                </TableHead>
                <TableHead className="text-center text-xs font-semibold text-muted-foreground">
                  PTS
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {zone.standings.map((standing, index) => {
                const isQualifying = index < qualifyingPositions
                return (
                  <TableRow
                    key={standing.pair.id}
                    className={`border-border transition-colors ${
                      isQualifying ? "bg-emerald-500/5 hover:bg-emerald-500/10" : "hover:bg-secondary/50"
                    }`}
                  >
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        {isQualifying ? (
                          <ArrowUp className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <Minus className="h-3 w-3 text-muted-foreground" />
                        )}
                        <span
                          className={`font-bold ${isQualifying ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`}
                        >
                          {index + 1}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-semibold text-foreground">
                          {standing.pair.player1.lastName} / {standing.pair.player2.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground sm:hidden">
                          Sets: {standing.setsWon}-{standing.setsLost}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center font-medium text-muted-foreground">
                      {standing.played}
                    </TableCell>
                    <TableCell className="text-center font-medium text-emerald-600 dark:text-emerald-400">
                      {standing.won}
                    </TableCell>
                    <TableCell className="text-center font-medium text-destructive">
                      {standing.lost}
                    </TableCell>
                    <TableCell className="hidden text-center font-medium text-muted-foreground sm:table-cell">
                      {standing.setsWon}
                    </TableCell>
                    <TableCell className="hidden text-center font-medium text-muted-foreground sm:table-cell">
                      {standing.setsLost}
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
                        {standing.points}
                      </span>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center gap-2 border-t border-border bg-secondary/20 px-4 py-2">
          <ArrowUp className="h-3 w-3 text-emerald-500" />
          <span className="text-xs text-muted-foreground">
            Clasifican los primeros {qualifyingPositions} de cada zona
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
