import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Calendar as CalendarIcon, Clock, FileText } from "lucide-react"
import { useState } from "react"

interface Appointment {
  id: number
  title: string
  date: string
  time: string
  description: string
  type: 'medical' | 'personal' | 'reminder'
}

export default function AgendaPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      title: "Consulta Médica",
      date: "2024-01-15",
      time: "14:00",
      description: "Consulta de rotina com o cardiologista",
      type: "medical"
    },
    {
      id: 2,
      title: "Lembrete de Medicamento",
      date: "2024-01-15",
      time: "08:00",
      description: "Tomar remédio para pressão",
      type: "reminder"
    }
  ])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newAppointment, setNewAppointment] = useState({
    title: '',
    time: '',
    description: '',
    type: 'personal' as Appointment['type']
  })

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate)
  }

  const handleAddAppointment = () => {
    if (!date || !newAppointment.title || !newAppointment.time) return

    const appointment: Appointment = {
      id: Date.now(),
      title: newAppointment.title,
      date: date.toISOString().split('T')[0],
      time: newAppointment.time,
      description: newAppointment.description,
      type: newAppointment.type
    }

    setAppointments(prev => [...prev, appointment])
    setNewAppointment({
      title: '',
      time: '',
      description: '',
      type: 'personal'
    })
    setIsAddDialogOpen(false)
  }

  const selectedDateString = date ? date.toISOString().split('T')[0] : ''
  const dayAppointments = appointments.filter(app => app.date === selectedDateString)

  const getTypeColor = (type: Appointment['type']) => {
    switch (type) {
      case 'medical': return 'bg-red-100 text-red-800'
      case 'personal': return 'bg-blue-100 text-blue-800'
      case 'reminder': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeLabel = (type: Appointment['type']) => {
    switch (type) {
      case 'medical': return 'Médico'
      case 'personal': return 'Pessoal'
      case 'reminder': return 'Lembrete'
      default: return 'Outro'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Agenda Inteligente</h1>
        <p className="text-muted-foreground">
          Gerencie seus compromissos e lembretes de medicamentos
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                Calendário
              </CardTitle>
              <CardDescription>
                Clique em uma data para adicionar um compromisso
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleDateSelect}
                className="rounded-md border w-full"
              />
              
              <div className="mt-4 flex gap-2">
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" disabled={!date}>
                      <Plus className="mr-2 h-4 w-4" />
                      Adicionar Compromisso
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Novo Compromisso</DialogTitle>
                      <DialogDescription>
                        Adicione um novo compromisso para {date?.toLocaleDateString('pt-BR')}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="title">Título</Label>
                        <Input
                          id="title"
                          value={newAppointment.title}
                          onChange={(e) => setNewAppointment(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="Ex: Consulta médica"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="time">Horário</Label>
                        <Input
                          id="time"
                          type="time"
                          value={newAppointment.time}
                          onChange={(e) => setNewAppointment(prev => ({ ...prev, time: e.target.value }))}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="type">Tipo</Label>
                        <select
                          id="type"
                          value={newAppointment.type}
                          onChange={(e) => setNewAppointment(prev => ({ ...prev, type: e.target.value as Appointment['type'] }))}
                          className="w-full px-3 py-2 border rounded-md"
                        >
                          <option value="personal">Pessoal</option>
                          <option value="medical">Médico</option>
                          <option value="reminder">Lembrete</option>
                        </select>
                      </div>
                      
                      <div>
                        <Label htmlFor="description">Descrição (opcional)</Label>
                        <Textarea
                          id="description"
                          value={newAppointment.description}
                          onChange={(e) => setNewAppointment(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Detalhes do compromisso"
                          rows={3}
                        />
                      </div>
                      
                      <div className="flex gap-2 pt-4">
                        <Button onClick={handleAddAppointment} className="flex-1">
                          Salvar Compromisso
                        </Button>
                        <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointments Section */}
        <div>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Compromissos</CardTitle>
                  <CardDescription>
                    {date ? date.toLocaleDateString('pt-BR') : 'Selecione uma data'}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dayAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-start justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{appointment.title}</h4>
                        <Badge className={getTypeColor(appointment.type)}>
                          {getTypeLabel(appointment.type)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {appointment.time}
                        </div>
                      </div>
                      {appointment.description && (
                        <div className="flex items-start gap-1 text-sm text-muted-foreground">
                          <FileText className="h-3 w-3 mt-0.5 flex-shrink-0" />
                          <span>{appointment.description}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {dayAppointments.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    Nenhum compromisso para esta data
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}