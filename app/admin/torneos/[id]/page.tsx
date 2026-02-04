"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Trophy,
  Info,
  UserCheck,
  Swords,
  Grid3X3,
  GitBranch,
  Plus,
  Edit2,
  Trash2,
  Wand2,
  MoreHorizontal,
  Save,
  X,
  AlertTriangle,
} from "lucide-react";
import { RequireAuth } from "@/lib/admin-auth";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ConfirmModal } from "@/components/confirm-modal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MatchCard } from "@/components/match-card";
import { ZoneTable } from "@/components/zone-table";
import { Bracket } from "@/components/bracket";
import { getTournamentById } from "@/lib/mock-data";
import type { Pair, Zone, Match, Player } from "@/lib/types";

const statusConfig: Record<string, { label: string; className: string }> = {
  "en-curso": { label: "En Curso", className: "bg-emerald-500 text-white" },
  proximo: { label: "Próximo", className: "bg-blue-500 text-white" },
  finalizado: {
    label: "Finalizado",
    className: "bg-secondary text-secondary-foreground",
  },
};

const genderLabels: Record<string, string> = {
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

// Mock editable pairs for this tournament
const mockPairs: Pair[] = [
  {
    id: "p1",
    player1: { id: "1", dni: "12345678", name: "Carlos", lastName: "García" },
    player2: {
      id: "2",
      dni: "23456789",
      name: "Miguel",
      lastName: "Rodríguez",
    },
    ranking: 1,
    points: 850,
  },
  {
    id: "p2",
    player1: { id: "3", dni: "34567890", name: "Juan", lastName: "Martínez" },
    player2: { id: "4", dni: "45678901", name: "Pedro", lastName: "López" },
    ranking: 2,
    points: 780,
  },
  {
    id: "p3",
    player1: {
      id: "5",
      dni: "56789012",
      name: "Antonio",
      lastName: "Fernández",
    },
    player2: {
      id: "6",
      dni: "67890123",
      name: "Francisco",
      lastName: "González",
    },
    ranking: 3,
    points: 720,
  },
  {
    id: "p4",
    player1: { id: "7", dni: "78901234", name: "Roberto", lastName: "Sánchez" },
    player2: { id: "8", dni: "89012345", name: "Diego", lastName: "Ramírez" },
    ranking: 4,
    points: 650,
  },
  {
    id: "p5",
    player1: {
      id: "9",
      dni: "90123456",
      name: "Alejandro",
      lastName: "Torres",
    },
    player2: { id: "10", dni: "01234567", name: "Luis", lastName: "Díaz" },
    ranking: 5,
    points: 600,
  },
  {
    id: "p6",
    player1: { id: "11", dni: "11111111", name: "Martín", lastName: "Pérez" },
    player2: { id: "12", dni: "22222222", name: "Nicolás", lastName: "Ruiz" },
    ranking: 6,
    points: 550,
  },
];

export default function AdminTournamentDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const tournament = getTournamentById(id);

  // State
  const [pairs, setPairs] = useState<Pair[]>(mockPairs);
  const [zones, setZones] = useState<Zone[]>(tournament?.zones || []);
  const [pairModalOpen, setPairModalOpen] = useState(false);
  const [editingPair, setEditingPair] = useState<Pair | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [pairToDelete, setPairToDelete] = useState<Pair | null>(null);
  const [generateZonesOpen, setGenerateZonesOpen] = useState(false);
  const [zonesCount, setZonesCount] = useState("2");
  const [resultModalOpen, setResultModalOpen] = useState(false);
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);
  const [matchScore, setMatchScore] = useState({
    set1_1: "",
    set1_2: "",
    set2_1: "",
    set2_2: "",
    set3_1: "",
    set3_2: "",
  });

  // Form state for pair
  const [pairForm, setPairForm] = useState({
    player1Name: "",
    player1LastName: "",
    player1Dni: "",
    player2Name: "",
    player2LastName: "",
    player2Dni: "",
  });

  const status = statusConfig[tournament?.status || ""];

  // All matches from zones
  const allMatches = useMemo(() => {
    return zones.flatMap((zone) => zone.matches) || [];
  }, [zones]);

  useEffect(() => {
    if (!tournament) {
      router.push("/admin/torneos");
    }
  }, [tournament, router]);

  if (!tournament) {
    return (
      <RequireAuth>
        <div className="min-h-screen bg-background">
          <AdminSidebar />
          <main className="flex min-h-screen items-center justify-center pb-20 lg:pb-0 lg:pl-64">
            <p className="text-muted-foreground">Cargando...</p>
          </main>
        </div>
      </RequireAuth>
    );
  }

  // Handlers
  const handleAddPair = () => {
    setEditingPair(null);
    setPairForm({
      player1Name: "",
      player1LastName: "",
      player1Dni: "",
      player2Name: "",
      player2LastName: "",
      player2Dni: "",
    });
    setPairModalOpen(true);
  };

  const handleEditPair = (pair: Pair) => {
    setEditingPair(pair);
    setPairForm({
      player1Name: pair.player1.name,
      player1LastName: pair.player1.lastName,
      player1Dni: pair.player1.dni,
      player2Name: pair.player2.name,
      player2LastName: pair.player2.lastName,
      player2Dni: pair.player2.dni,
    });
    setPairModalOpen(true);
  };

  const handleSavePair = () => {
    if (editingPair) {
      setPairs(
        pairs.map((p) =>
          p.id === editingPair.id
            ? {
                ...p,
                player1: {
                  ...p.player1,
                  name: pairForm.player1Name,
                  lastName: pairForm.player1LastName,
                  dni: pairForm.player1Dni,
                },
                player2: {
                  ...p.player2,
                  name: pairForm.player2Name,
                  lastName: pairForm.player2LastName,
                  dni: pairForm.player2Dni,
                },
              }
            : p,
        ),
      );
    } else {
      const newPair: Pair = {
        id: `p${Date.now()}`,
        player1: {
          id: `pl${Date.now()}`,
          name: pairForm.player1Name,
          lastName: pairForm.player1LastName,
          dni: pairForm.player1Dni,
        },
        player2: {
          id: `pl${Date.now() + 1}`,
          name: pairForm.player2Name,
          lastName: pairForm.player2LastName,
          dni: pairForm.player2Dni,
        },
        ranking: pairs.length + 1,
        points: 0,
      };
      setPairs([...pairs, newPair]);
    }
    setPairModalOpen(false);
  };

  const handleDeletePair = (pair: Pair) => {
    setPairToDelete(pair);
    setDeleteConfirmOpen(true);
  };

  const confirmDeletePair = () => {
    if (pairToDelete) {
      setPairs(pairs.filter((p) => p.id !== pairToDelete.id));
    }
    setDeleteConfirmOpen(false);
    setPairToDelete(null);
  };

  const handleGenerateZones = () => {
    const numZones = parseInt(zonesCount);
    const shuffledPairs = [...pairs].sort(() => Math.random() - 0.5);
    const pairsPerZone = Math.ceil(shuffledPairs.length / numZones);

    const newZones: Zone[] = [];
    for (let i = 0; i < numZones; i++) {
      const zonePairs = shuffledPairs.slice(
        i * pairsPerZone,
        (i + 1) * pairsPerZone,
      );
      const zoneName = `Zona ${String.fromCharCode(65 + i)}`;

      // Generate matches for this zone (round-robin)
      const matches: Match[] = [];
      for (let j = 0; j < zonePairs.length; j++) {
        for (let k = j + 1; k < zonePairs.length; k++) {
          matches.push({
            id: `m-${i}-${j}-${k}`,
            pair1: zonePairs[j],
            pair2: zonePairs[k],
            status: "pendiente",
            date: tournament.startDate,
            time: `${10 + matches.length}:00`,
            court: `Cancha ${(matches.length % 3) + 1}`,
            zone: zoneName,
          });
        }
      }

      newZones.push({
        id: `z${i + 1}`,
        name: zoneName,
        pairs: zonePairs,
        matches,
        standings: zonePairs.map((pair) => ({
          pair,
          played: 0,
          won: 0,
          lost: 0,
          setsWon: 0,
          setsLost: 0,
          gamesWon: 0,
          gamesLost: 0,
          points: 0,
        })),
      });
    }

    setZones(newZones);
    setGenerateZonesOpen(false);
  };

  const handleEditResult = (match: Match) => {
    setEditingMatch(match);
    setMatchScore({
      set1_1: match.score1?.[0]?.toString() || "",
      set1_2: match.score2?.[0]?.toString() || "",
      set2_1: match.score1?.[1]?.toString() || "",
      set2_2: match.score2?.[1]?.toString() || "",
      set3_1: match.score1?.[2]?.toString() || "",
      set3_2: match.score2?.[2]?.toString() || "",
    });
    setResultModalOpen(true);
  };

  const handleSaveResult = () => {
    if (!editingMatch) return;

    const score1: number[] = [];
    const score2: number[] = [];

    if (matchScore.set1_1 && matchScore.set1_2) {
      score1.push(parseInt(matchScore.set1_1));
      score2.push(parseInt(matchScore.set1_2));
    }
    if (matchScore.set2_1 && matchScore.set2_2) {
      score1.push(parseInt(matchScore.set2_1));
      score2.push(parseInt(matchScore.set2_2));
    }
    if (matchScore.set3_1 && matchScore.set3_2) {
      score1.push(parseInt(matchScore.set3_1));
      score2.push(parseInt(matchScore.set3_2));
    }

    setZones(
      zones.map((zone) => ({
        ...zone,
        matches: zone.matches.map((m) =>
          m.id === editingMatch.id
            ? { ...m, score1, score2, status: "finalizado" as const }
            : m,
        ),
      })),
    );

    setResultModalOpen(false);
    setEditingMatch(null);
  };

  return (
    <RequireAuth>
      <div className="min-h-screen bg-background">
        <AdminSidebar />

        <main className="pb-20 lg:pb-0 lg:pl-64">
          {/* Header */}
          <div className="border-b border-border bg-secondary/20 px-4 py-6 sm:px-6 lg:px-8">
            <Button variant="ghost" asChild className="mb-4 -ml-2">
              <Link href="/admin/torneos">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a Torneos
              </Link>
            </Button>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                    {tournament.name}
                  </h1>
                  <Badge className={status.className}>{status.label}</Badge>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formatDate(tournament.startDate)}
                  </span>
                  {tournament.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {tournament.location}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {pairs.length} parejas
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline">{tournament.category} Cat.</Badge>
                <Badge variant="outline">
                  {genderLabels[tournament.gender]}
                </Badge>
              </div>
            </div>
          </div>

          {/* Tabs Content */}
          <div className="p-4 sm:p-6 lg:p-8">
            <Tabs defaultValue="parejas" className="space-y-6">
              <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
                <TabsTrigger value="info" className="gap-2">
                  <Info className="h-4 w-4" />
                  <span className="hidden sm:inline">Info</span>
                </TabsTrigger>
                <TabsTrigger value="parejas" className="gap-2">
                  <UserCheck className="h-4 w-4" />
                  <span className="hidden sm:inline">Parejas</span>
                </TabsTrigger>
                <TabsTrigger value="zonas" className="gap-2">
                  <Grid3X3 className="h-4 w-4" />
                  <span className="hidden sm:inline">Zonas</span>
                </TabsTrigger>
                <TabsTrigger value="partidos" className="gap-2">
                  <Swords className="h-4 w-4" />
                  <span className="hidden sm:inline">Partidos</span>
                </TabsTrigger>
                <TabsTrigger value="llaves" className="gap-2">
                  <GitBranch className="h-4 w-4" />
                  <span className="hidden sm:inline">Llaves</span>
                </TabsTrigger>
              </TabsList>

              {/* Info Tab */}
              <TabsContent value="info">
                <Card>
                  <CardHeader>
                    <CardTitle>Información del Torneo</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label className="text-muted-foreground">Nombre</Label>
                        <p className="font-medium">{tournament.name}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">
                          Categoría
                        </Label>
                        <p className="font-medium">{tournament.category}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Género</Label>
                        <p className="font-medium">
                          {genderLabels[tournament.gender]}
                        </p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">
                          Ubicación
                        </Label>
                        <p className="font-medium">
                          {tournament.location || "No especificada"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">
                          Fecha Inicio
                        </Label>
                        <p className="font-medium">
                          {formatDate(tournament.startDate)}
                        </p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">
                          Fecha Fin
                        </Label>
                        <p className="font-medium">
                          {formatDate(tournament.endDate)}
                        </p>
                      </div>
                      {tournament.prize && (
                        <div>
                          <Label className="text-white">Premio</Label>
                          <p className="font-medium text-white">
                            {tournament.prize}
                          </p>
                        </div>
                      )}
                    </div>
                    {tournament.description && (
                      <div>
                        <Label className="text-muted-foreground">
                          Descripción
                        </Label>
                        <p className="mt-1 text-foreground">
                          {tournament.description}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Pairs Tab */}
              <TabsContent value="parejas">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Parejas Inscritas</CardTitle>
                      <CardDescription>
                        {pairs.length} parejas registradas
                      </CardDescription>
                    </div>
                    <Button onClick={handleAddPair}>
                      <Plus className="mr-2 h-4 w-4" />
                      Agregar Pareja
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {pairs.map((pair, index) => (
                        <div
                          key={pair.id}
                          className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium text-foreground">
                                {pair.player1.name} {pair.player1.lastName}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {pair.player2.name} {pair.player2.lastName}
                              </p>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => handleEditPair(pair)}
                              >
                                <Edit2 className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDeletePair(pair)}
                                className="text-destructive"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Eliminar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      ))}
                      {pairs.length === 0 && (
                        <p className="py-8 text-center text-muted-foreground">
                          No hay parejas inscritas aún
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Zones Tab */}
              <TabsContent value="zonas">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">
                        Zonas del Torneo
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {zones.length > 0
                          ? `${zones.length} zonas configuradas`
                          : "No hay zonas configuradas"}
                      </p>
                    </div>
                    <Button
                      onClick={() => setGenerateZonesOpen(true)}
                      disabled={pairs.length < 4}
                    >
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generar Zonas
                    </Button>
                  </div>

                  {zones.length > 0 ? (
                    <div className="grid gap-6 lg:grid-cols-2">
                      {zones.map((zone) => (
                        <ZoneTable key={zone.id} zone={zone} />
                      ))}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <Grid3X3 className="mx-auto h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-muted-foreground">
                          {pairs.length < 4
                            ? "Necesitas al menos 4 parejas para generar zonas"
                            : "Genera las zonas automáticamente basándote en las parejas inscritas"}
                        </p>
                        {pairs.length >= 4 && (
                          <Button
                            className="mt-4"
                            onClick={() => setGenerateZonesOpen(true)}
                          >
                            <Wand2 className="mr-2 h-4 w-4" />
                            Generar Zonas
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              {/* Matches Tab */}
              <TabsContent value="partidos">
                <div className="space-y-6">
                  {zones.length > 0 ? (
                    zones.map((zone) => (
                      <div key={zone.id}>
                        <h3 className="mb-4 text-lg font-semibold text-foreground">
                          {zone.name}
                        </h3>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {zone.matches.map((match) => (
                            <Card key={match.id} className="relative">
                              <CardContent className="p-4">
                                <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
                                  <span>{match.court}</span>
                                  <Badge
                                    variant={
                                      match.status === "finalizado"
                                        ? "secondary"
                                        : "outline"
                                    }
                                  >
                                    {match.status === "finalizado"
                                      ? "Finalizado"
                                      : "Pendiente"}
                                  </Badge>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="font-medium text-foreground">
                                      {match.pair1.player1.lastName}/
                                      {match.pair1.player2.lastName}
                                    </span>
                                    <span className="font-mono font-bold text-foreground">
                                      {match.score1?.join(" - ") || "-"}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-muted-foreground">
                                      {match.pair2.player1.lastName}/
                                      {match.pair2.player2.lastName}
                                    </span>
                                    <span className="font-mono text-muted-foreground">
                                      {match.score2?.join(" - ") || "-"}
                                    </span>
                                  </div>
                                </div>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="mt-4 w-full bg-transparent"
                                  onClick={() => handleEditResult(match)}
                                >
                                  <Edit2 className="mr-2 h-3 w-3" />
                                  {match.status === "finalizado"
                                    ? "Editar Resultado"
                                    : "Cargar Resultado"}
                                </Button>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <Swords className="mx-auto h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-muted-foreground">
                          Genera las zonas primero para ver los partidos
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              {/* Bracket Tab */}
              <TabsContent value="llaves">
                {tournament.bracket && tournament.bracket.length > 0 ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>Llave Eliminatoria</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Bracket matches={tournament.bracket} />
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <GitBranch className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-4 text-muted-foreground">
                        Las llaves se generarán una vez finalizada la fase de
                        grupos
                      </p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </main>

        {/* Add/Edit Pair Modal */}
        <Dialog open={pairModalOpen} onOpenChange={setPairModalOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingPair ? "Editar Pareja" : "Agregar Pareja"}
              </DialogTitle>
              <DialogDescription>
                Ingresa los datos de ambos jugadores
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              {/* Player 1 */}
              <div className="space-y-3">
                <h4 className="font-medium text-foreground">Jugador 1</h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="p1name">Nombre</Label>
                    <Input
                      id="p1name"
                      value={pairForm.player1Name}
                      onChange={(e) =>
                        setPairForm({
                          ...pairForm,
                          player1Name: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="p1lastname">Apellido</Label>
                    <Input
                      id="p1lastname"
                      value={pairForm.player1LastName}
                      onChange={(e) =>
                        setPairForm({
                          ...pairForm,
                          player1LastName: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="p1dni">DNI</Label>
                  <Input
                    id="p1dni"
                    value={pairForm.player1Dni}
                    onChange={(e) =>
                      setPairForm({ ...pairForm, player1Dni: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Player 2 */}
              <div className="space-y-3">
                <h4 className="font-medium text-foreground">Jugador 2</h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="p2name">Nombre</Label>
                    <Input
                      id="p2name"
                      value={pairForm.player2Name}
                      onChange={(e) =>
                        setPairForm({
                          ...pairForm,
                          player2Name: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="p2lastname">Apellido</Label>
                    <Input
                      id="p2lastname"
                      value={pairForm.player2LastName}
                      onChange={(e) =>
                        setPairForm({
                          ...pairForm,
                          player2LastName: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="p2dni">DNI</Label>
                  <Input
                    id="p2dni"
                    value={pairForm.player2Dni}
                    onChange={(e) =>
                      setPairForm({ ...pairForm, player2Dni: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setPairModalOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSavePair}>
                <Save className="mr-2 h-4 w-4" />
                Guardar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          open={deleteConfirmOpen}
          onOpenChange={setDeleteConfirmOpen}
          title="Eliminar Pareja"
          description={`¿Estás seguro de eliminar a ${pairToDelete?.player1.lastName}/${pairToDelete?.player2.lastName}? Esta acción no se puede deshacer.`}
          confirmText="Eliminar"
          cancelText="Cancelar"
          variant="destructive"
          onConfirm={confirmDeletePair}
        />

        {/* Generate Zones Modal */}
        <Dialog open={generateZonesOpen} onOpenChange={setGenerateZonesOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generar Zonas</DialogTitle>
              <DialogDescription>
                Las parejas se distribuirán automáticamente en las zonas
                seleccionadas.
                {zones.length > 0 && " Esto reemplazará las zonas actuales."}
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Label htmlFor="zonesCount">Cantidad de Zonas</Label>
              <Select value={zonesCount} onValueChange={setZonesCount}>
                <SelectTrigger id="zonesCount" className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Zonas</SelectItem>
                  <SelectItem value="3">3 Zonas</SelectItem>
                  <SelectItem value="4">4 Zonas</SelectItem>
                </SelectContent>
              </Select>
              <p className="mt-2 text-sm text-muted-foreground">
                {pairs.length} parejas se distribuirán en {zonesCount} zonas (
                {Math.ceil(pairs.length / parseInt(zonesCount))} parejas por
                zona aprox.)
              </p>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setGenerateZonesOpen(false)}
              >
                Cancelar
              </Button>
              <Button onClick={handleGenerateZones}>
                <Wand2 className="mr-2 h-4 w-4" />
                Generar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Result Modal */}
        <Dialog open={resultModalOpen} onOpenChange={setResultModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cargar Resultado</DialogTitle>
              <DialogDescription>
                {editingMatch && (
                  <>
                    {editingMatch.pair1.player1.lastName}/
                    {editingMatch.pair1.player2.lastName} vs{" "}
                    {editingMatch.pair2.player1.lastName}/
                    {editingMatch.pair2.player2.lastName}
                  </>
                )}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {/* Set 1 */}
              <div>
                <Label className="mb-2 block">Set 1</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min="0"
                    max="7"
                    value={matchScore.set1_1}
                    onChange={(e) =>
                      setMatchScore({ ...matchScore, set1_1: e.target.value })
                    }
                    className="w-16 text-center"
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    min="0"
                    max="7"
                    value={matchScore.set1_2}
                    onChange={(e) =>
                      setMatchScore({ ...matchScore, set1_2: e.target.value })
                    }
                    className="w-16 text-center"
                  />
                </div>
              </div>

              {/* Set 2 */}
              <div>
                <Label className="mb-2 block">Set 2</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min="0"
                    max="7"
                    value={matchScore.set2_1}
                    onChange={(e) =>
                      setMatchScore({ ...matchScore, set2_1: e.target.value })
                    }
                    className="w-16 text-center"
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    min="0"
                    max="7"
                    value={matchScore.set2_2}
                    onChange={(e) =>
                      setMatchScore({ ...matchScore, set2_2: e.target.value })
                    }
                    className="w-16 text-center"
                  />
                </div>
              </div>

              {/* Set 3 (optional) */}
              <div>
                <Label className="mb-2 block">Set 3 (opcional)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min="0"
                    max="7"
                    value={matchScore.set3_1}
                    onChange={(e) =>
                      setMatchScore({ ...matchScore, set3_1: e.target.value })
                    }
                    className="w-16 text-center"
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    min="0"
                    max="7"
                    value={matchScore.set3_2}
                    onChange={(e) =>
                      setMatchScore({ ...matchScore, set3_2: e.target.value })
                    }
                    className="w-16 text-center"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setResultModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button onClick={handleSaveResult}>
                <Save className="mr-2 h-4 w-4" />
                Guardar Resultado
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RequireAuth>
  );
}
