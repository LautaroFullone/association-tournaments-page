"use client";

import { useState } from "react";
import { Trophy, Medal, TrendingUp } from "lucide-react";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { rankings } from "@/lib/mock-data";
import type { RankingEntry, Category } from "@/lib/types";

const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "Todas las Categorías" },
  { value: "1ra", label: "1ra Categoría" },
  { value: "2da", label: "2da Categoría" },
  { value: "3ra", label: "3ra Categoría" },
  { value: "4ta", label: "4ta Categoría" },
  { value: "5ta", label: "5ta Categoría" },
  { value: "6ta", label: "6ta Categoría" },
  { value: "7ma", label: "7ma Categoría" },
];

function RankingTable({ entries }: { entries: RankingEntry[] }) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="w-16 text-center text-xs font-semibold text-muted-foreground">
              Pos.
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground">
              Jugador
            </TableHead>
            <TableHead className="text-center text-xs font-semibold text-muted-foreground">
              Puntos
            </TableHead>
            <TableHead className="hidden text-center text-xs font-semibold text-muted-foreground sm:table-cell">
              Torneos
            </TableHead>
            <TableHead className="hidden text-center text-xs font-semibold text-muted-foreground md:table-cell">
              Ganados
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => (
            <TableRow
              key={entry.player.id}
              className="border-border transition-colors hover:bg-secondary/50"
            >
              <TableCell className="text-center">
                {entry.position <= 3 ? (
                  <div
                    className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full font-bold ${
                      entry.position === 1
                        ? "bg-accent text-accent-foreground"
                        : entry.position === 2
                          ? "bg-muted-foreground/30 text-foreground"
                          : "bg-orange-900/50 text-orange-300"
                    }`}
                  >
                    {entry.position}
                  </div>
                ) : (
                  <span className="font-medium text-muted-foreground">
                    {entry.position}
                  </span>
                )}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                    {entry.player.name.charAt(0)}
                    {entry.player.lastName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {entry.player.name} {entry.player.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground sm:hidden">
                      {entry.tournamentsPlayed} torneos
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-center">
                <Badge className="bg-primary text-primary-foreground">
                  {entry.points} pts
                </Badge>
              </TableCell>
              <TableCell className="hidden text-center font-medium text-muted-foreground sm:table-cell">
                {entry.tournamentsPlayed}
              </TableCell>
              <TableCell className="hidden text-center md:table-cell">
                {entry.tournamentsWon > 0 && (
                  <div className="flex items-center justify-center gap-1">
                    <Trophy className="h-4 w-4 text-accent" />
                    <span className="font-semibold text-accent">
                      {entry.tournamentsWon}
                    </span>
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default function RankingPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">(
    "all",
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-secondary/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Ranking de Jugadores
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Clasificación histórica de los mejores jugadores de nuestra
              asociación.
            </p>
          </div>

          {/* Top 3 Summary */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {/* 1st Place */}
            <Card className="border-accent/50 bg-accent/10">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                  <Trophy className="h-7 w-7 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    1er Lugar
                  </p>
                  <p className="font-bold text-foreground">
                    {rankings.masculino[0].player.name}{" "}
                    {rankings.masculino[0].player.lastName}
                  </p>
                  <p className="text-sm text-accent">
                    {rankings.masculino[0].points} pts
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* 2nd Place */}
            <Card className="border-border bg-card">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted-foreground/30">
                  <Medal className="h-7 w-7 text-foreground" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    2do Lugar
                  </p>
                  <p className="font-bold text-foreground">
                    {rankings.masculino[1].player.name}{" "}
                    {rankings.masculino[1].player.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {rankings.masculino[1].points} pts
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* 3rd Place */}
            <Card className="border-border bg-card">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-900/50">
                  <TrendingUp className="h-7 w-7 text-orange-300" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    3er Lugar
                  </p>
                  <p className="font-bold text-foreground">
                    {rankings.masculino[2].player.name}{" "}
                    {rankings.masculino[2].player.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {rankings.masculino[2].points} pts
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Categoría:</span>
            <Select
              value={selectedCategory}
              onValueChange={(value) =>
                setSelectedCategory(value as Category | "all")
              }
            >
              <SelectTrigger className="w-[200px] border-border bg-card">
                <SelectValue placeholder="Seleccionar categoría" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Rankings by Gender */}
        <Tabs defaultValue="masculino" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 sm:w-auto sm:inline-flex">
            <TabsTrigger value="masculino">Masculino</TabsTrigger>
            <TabsTrigger value="femenino">Femenino</TabsTrigger>
          </TabsList>

          <TabsContent value="masculino">
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border bg-secondary/30">
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Ranking Masculino
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <RankingTable entries={rankings.masculino} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="femenino">
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border bg-secondary/30">
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Ranking Femenino
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <RankingTable entries={rankings.femenino} />
              </CardContent>
            </Card>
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
