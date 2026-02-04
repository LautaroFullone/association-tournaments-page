"use client"

import { useState } from "react"
import { RequireAuth } from "@/lib/admin-auth"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ConfirmModal } from "@/components/confirm-modal"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Pencil, 
  Trash2, 
  Eye,
  Play,
  Pause,
  CheckCircle,
  Calendar,
  MapPin,
  Users,
  Trophy
} from "lucide-react"
import { tournaments as initialTournaments } from "@/lib/mock-data"
import type { Tournament, TournamentStatus, Gender, Category } from "@/lib/types"
import Link from "next/link"

const statusConfig: Record<TournamentStatus, { label: string; variant: "default" | "secondary" | "outline" }> = {
  "en-curso": { label: "En Curso", variant: "default" },
  "proximo": { label: "Próximo", variant: "secondary" },
  "finalizado": { label: "Finalizado", variant: "outline" },
}

const genderLabels: Record<Gender, string> = {
  masculino: "Masculino",
  femenino: "Femenino",
  mixto: "Mixto",
}

export default function AdminTorneosPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>(initialTournaments)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<TournamentStatus | "all">("all")
  
  // Modal states
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [statusModalOpen, setStatusModalOpen] = useState(false)
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null)
  const [newStatus, setNewStatus] = useState<TournamentStatus | null>(null)
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    category: "3ra" as Category,
    gender: "masculino" as Gender,
    startDate: "",
    endDate: "",
    location: "",
    prize: "",
    pairsCount: 16,
    description: "",
  })

  const filteredTournaments = tournaments.filter((t) => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || t.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleEdit = (tournament: Tournament) => {
    setSelectedTournament(tournament)
    setFormData({
      name: tournament.name,
      category: tournament.category,
      gender: tournament.gender,
      startDate: tournament.startDate,
      endDate: tournament.endDate,
      location: tournament.location || "",
      prize: tournament.prize || "",
      pairsCount: tournament.pairsCount,
      description: tournament.description || "",
    })
    setEditModalOpen(true)
  }

  const handleCreate = () => {
    setSelectedTournament(null)
    setFormData({
      name: "",
      category: "3ra",
      gender: "masculino",
      startDate: "",
      endDate: "",
      location: "",
      prize: "",
      pairsCount: 16,
      description: "",
    })
    setEditModalOpen(true)
  }

  const handleSave = () => {
    if (selectedTournament) {
      // Update existing
      setTournaments(prev => prev.map(t => 
        t.id === selectedTournament.id 
          ? { ...t, ...formData }
          : t
      ))
    } else {
      // Create new
      const newTournament: Tournament = {
        id: `t${Date.now()}`,
        ...formData,
        status: "proximo",
      }
      setTournaments(prev => [newTournament, ...prev])
    }
    setEditModalOpen(false)
  }

  const handleDelete = () => {
    if (selectedTournament) {
      setTournaments(prev => prev.filter(t => t.id !== selectedTournament.id))
      setDeleteModalOpen(false)
      setSelectedTournament(null)
    }
  }

  const handleStatusChange = () => {
    if (selectedTournament && newStatus) {
      setTournaments(prev => prev.map(t => 
        t.id === selectedTournament.id 
          ? { ...t, status: newStatus }
          : t
      ))
      setStatusModalOpen(false)
      setSelectedTournament(null)
      setNewStatus(null)
    }
  }

  const openStatusModal = (tournament: Tournament, status: TournamentStatus) => {
    setSelectedTournament(tournament)
    setNewStatus(status)
    setStatusModalOpen(true)
  }

  const openDeleteModal = (tournament: Tournament) => {
    setSelectedTournament(tournament)
    setDeleteModalOpen(true)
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
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Torneos</h1>
                <p className="mt-1 text-muted-foreground">
                  Gestiona los torneos de la asociación
                </p>
              </div>
              <Button onClick={handleCreate} className="w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Torneo
              </Button>
            </div>

            {/* Filters */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar torneos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select 
                value={statusFilter} 
                onValueChange={(value) => setStatusFilter(value as TournamentStatus | "all")}
              >
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="en-curso">En Curso</SelectItem>
                  <SelectItem value="proximo">Próximos</SelectItem>
                  <SelectItem value="finalizado">Finalizados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tournaments List */}
            <div className="space-y-4">
              {filteredTournaments.map((tournament) => {
                const status = statusConfig[tournament.status]
                return (
                  <Card key={tournament.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                          <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:flex">
                            <Trophy className="h-6 w-6 text-primary" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-semibold text-foreground">
                                {tournament.name}
                              </h3>
                              <Badge variant={status.variant}>{status.label}</Badge>
                            </div>
                            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" />
                                {new Date(tournament.startDate).toLocaleDateString("es-AR", { 
                                  day: "numeric", month: "short" 
                                })} - {new Date(tournament.endDate).toLocaleDateString("es-AR", { 
                                  day: "numeric", month: "short" 
                                })}
                              </span>
                              {tournament.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3.5 w-3.5" />
                                  {tournament.location}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Users className="h-3.5 w-3.5" />
                                {tournament.pairsCount} parejas
                              </span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-2">
                              <Badge variant="outline" className="text-xs">
                                {tournament.category}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {genderLabels[tournament.gender]}
                              </Badge>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/admin/torneos/${tournament.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              Gestionar
                            </Link>
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleEdit(tournament)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {tournament.status === "proximo" && (
                                <DropdownMenuItem onClick={() => openStatusModal(tournament, "en-curso")}>
                                  <Play className="mr-2 h-4 w-4" />
                                  Iniciar Torneo
                                </DropdownMenuItem>
                              )}
                              {tournament.status === "en-curso" && (
                                <>
                                  <DropdownMenuItem onClick={() => openStatusModal(tournament, "proximo")}>
                                    <Pause className="mr-2 h-4 w-4" />
                                    Pausar Torneo
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => openStatusModal(tournament, "finalizado")}>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Finalizar Torneo
                                  </DropdownMenuItem>
                                </>
                              )}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={() => openDeleteModal(tournament)}
                                className="text-destructive focus:text-destructive"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Eliminar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}

              {filteredTournaments.length === 0 && (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Trophy className="mb-4 h-12 w-12 text-muted-foreground/50" />
                    <p className="text-lg font-medium text-foreground">No hay torneos</p>
                    <p className="text-sm text-muted-foreground">
                      {searchQuery || statusFilter !== "all" 
                        ? "No se encontraron torneos con esos filtros"
                        : "Crea tu primer torneo para empezar"
                      }
                    </p>
                    {!searchQuery && statusFilter === "all" && (
                      <Button onClick={handleCreate} className="mt-4">
                        <Plus className="mr-2 h-4 w-4" />
                        Nuevo Torneo
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </main>

        {/* Edit/Create Modal */}
        <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {selectedTournament ? "Editar Torneo" : "Nuevo Torneo"}
              </DialogTitle>
              <DialogDescription>
                {selectedTournament 
                  ? "Modifica los datos del torneo"
                  : "Completa los datos para crear un nuevo torneo"
                }
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre del Torneo</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ej: Torneo Apertura 2025"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoría</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(value) => setFormData({ ...formData, category: value as Category })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(["1ra", "2da", "3ra", "4ta", "5ta", "6ta", "7ma"] as Category[]).map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Género</Label>
                  <Select 
                    value={formData.gender} 
                    onValueChange={(value) => setFormData({ ...formData, gender: value as Gender })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="masculino">Masculino</SelectItem>
                      <SelectItem value="femenino">Femenino</SelectItem>
                      <SelectItem value="mixto">Mixto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Fecha Inicio</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endDate">Fecha Fin</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Ubicación</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Ej: Club Deportivo Central"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="prize">Premio</Label>
                  <Input
                    id="prize"
                    value={formData.prize}
                    onChange={(e) => setFormData({ ...formData, prize: e.target.value })}
                    placeholder="Ej: $50,000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pairsCount">Parejas</Label>
                  <Input
                    id="pairsCount"
                    type="number"
                    value={formData.pairsCount}
                    onChange={(e) => setFormData({ ...formData, pairsCount: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descripción breve del torneo..."
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setEditModalOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>
                {selectedTournament ? "Guardar Cambios" : "Crear Torneo"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          open={deleteModalOpen}
          onOpenChange={setDeleteModalOpen}
          title="Eliminar Torneo"
          description={`¿Estás seguro de que deseas eliminar "${selectedTournament?.name}"? Esta acción no se puede deshacer y se perderán todos los datos asociados.`}
          confirmText="Eliminar"
          cancelText="Cancelar"
          onConfirm={handleDelete}
          variant="destructive"
        />

        {/* Status Change Modal */}
        <ConfirmModal
          open={statusModalOpen}
          onOpenChange={setStatusModalOpen}
          title={
            newStatus === "en-curso" ? "Iniciar Torneo" :
            newStatus === "finalizado" ? "Finalizar Torneo" :
            "Pausar Torneo"
          }
          description={
            newStatus === "en-curso" 
              ? `¿Deseas iniciar "${selectedTournament?.name}"? El torneo pasará a estado "En Curso".`
              : newStatus === "finalizado"
              ? `¿Deseas finalizar "${selectedTournament?.name}"? No podrás agregar más resultados.`
              : `¿Deseas pausar "${selectedTournament?.name}"? El torneo volverá a estado "Próximo".`
          }
          confirmText="Confirmar"
          cancelText="Cancelar"
          onConfirm={handleStatusChange}
          variant={newStatus === "finalizado" ? "warning" : "default"}
        />
      </div>
    </RequireAuth>
  )
}
