"use client"

import { RequireAuth } from "@/lib/admin-auth"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"
import { ConfirmModal } from "@/components/confirm-modal"
import { Save, Bell, Globe, Shield, Database } from "lucide-react"

export default function AdminAjustesPage() {
  const [saveModalOpen, setSaveModalOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [settings, setSettings] = useState({
    siteName: "Torneos Pádel - Asociación",
    siteDescription: "Plataforma de gestión de torneos de pádel",
    contactEmail: "contacto@padel-asociacion.com",
    notificationsEnabled: true,
    publicRanking: true,
    publicResults: true,
    maintenanceMode: false,
  })

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSaving(false)
    setSaveModalOpen(false)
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
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Ajustes</h1>
                <p className="mt-1 text-muted-foreground">
                  Configura las opciones generales del sistema
                </p>
              </div>
              <Button onClick={() => setSaveModalOpen(true)}>
                <Save className="mr-2 h-4 w-4" />
                Guardar Cambios
              </Button>
            </div>

            <div className="space-y-6">
              {/* General Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Información General
                  </CardTitle>
                  <CardDescription>
                    Configura la información básica del sitio
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="siteName">Nombre del Sitio</Label>
                    <Input
                      id="siteName"
                      value={settings.siteName}
                      onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="siteDescription">Descripción</Label>
                    <Input
                      id="siteDescription"
                      value={settings.siteDescription}
                      onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Email de Contacto</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={settings.contactEmail}
                      onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notificaciones
                  </CardTitle>
                  <CardDescription>
                    Configura las notificaciones del sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Notificaciones por Email</p>
                      <p className="text-sm text-muted-foreground">
                        Recibir alertas sobre nuevas inscripciones y resultados
                      </p>
                    </div>
                    <Switch
                      checked={settings.notificationsEnabled}
                      onCheckedChange={(checked) => setSettings({ ...settings, notificationsEnabled: checked })}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Privacy */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Privacidad y Visibilidad
                  </CardTitle>
                  <CardDescription>
                    Controla qué información es pública
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Ranking Público</p>
                      <p className="text-sm text-muted-foreground">
                        Mostrar el ranking de jugadores públicamente
                      </p>
                    </div>
                    <Switch
                      checked={settings.publicRanking}
                      onCheckedChange={(checked) => setSettings({ ...settings, publicRanking: checked })}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Resultados Públicos</p>
                      <p className="text-sm text-muted-foreground">
                        Mostrar resultados de partidos públicamente
                      </p>
                    </div>
                    <Switch
                      checked={settings.publicResults}
                      onCheckedChange={(checked) => setSettings({ ...settings, publicResults: checked })}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* System */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5" />
                    Sistema
                  </CardTitle>
                  <CardDescription>
                    Opciones avanzadas del sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Modo Mantenimiento</p>
                      <p className="text-sm text-muted-foreground">
                        Activar para mostrar página de mantenimiento a usuarios
                      </p>
                    </div>
                    <Switch
                      checked={settings.maintenanceMode}
                      onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        {/* Save Confirmation Modal */}
        <ConfirmModal
          open={saveModalOpen}
          onOpenChange={setSaveModalOpen}
          title="Guardar Cambios"
          description="¿Deseas guardar todos los cambios realizados en la configuración?"
          confirmText={isSaving ? "Guardando..." : "Guardar"}
          cancelText="Cancelar"
          onConfirm={handleSave}
          variant="default"
        />
      </div>
    </RequireAuth>
  )
}
