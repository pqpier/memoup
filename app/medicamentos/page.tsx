import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Pill, Clock, AlertTriangle, CheckCircle, Trash2 } from 'lucide-react'

interface Medication {
  id: number
  name: string
  dosage: string
  frequency: string
  times: string[]
  startDate: string
  endDate?: string
  notes: string
  reminders: boolean
  active: boolean
}

export default function MedicamentosPage() {
  const [medications, setMedications] = useState<Medication[]>([
    {
      id: 1,
      name: 'Aspirina',
      dosage: '100mg',
      frequency: 'daily',
      times: ['08:00', '20:00'],
      startDate: '2024-01-01',
      notes: 'Tomar com água',
      reminders: true,
      active: true
    },
    {
      id: 2,
      name: 'Ômega 3',
      dosage: '1 cápsula',
      frequency: 'daily',
      times: ['12:00'],
      startDate: '2024-01-01',
      notes: 'Com as refeições',
      reminders: false,
      active: true
    }
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newMedication, setNewMedication] = useState({
    name: '',
    dosage: '',
    frequency: 'daily',
    times: [''],
    startDate: '',
    endDate: '',
    notes: '',
    reminders: true
  })

  const handleAddMedication = () => {
    const medication: Medication = {
      id: Date.now(),
      name: newMedication.name,
      dosage: newMedication.dosage,
      frequency: newMedication.frequency,
      times: newMedication.times.filter(time => time),
      startDate: newMedication.startDate,
      endDate: newMedication.endDate || undefined,
      notes: newMedication.notes,
      reminders: newMedication.reminders,
      active: true
    }

    setMedications(prev => [...prev, medication])
    setNewMedication({
      name: '',
      dosage: '',
      frequency: 'daily',
      times: [''],
      startDate: '',
      endDate: '',
      notes: '',
      reminders: true
    })
    setIsAddDialogOpen(false)
  }

  const toggleMedication = (id: number) => {
    setMedications(prev => prev.map(med =>
      med.id === id ? { ...med, active: !med.active } : med
    ))
  }

  const deleteMedication = (id: number) => {
    setMedications(prev => prev.filter(med => med.id !== id))
  }

  const addTimeSlot = () => {
    setNewMedication(prev => ({
      ...prev,
      times: [...prev.times, '']
    }))
  }

  const updateTimeSlot = (index: number, value: string) => {
    setNewMedication(prev => ({
      ...prev,
      times: prev.times.map((time, i) => i === index ? value : time)
    }))
  }

  const removeTimeSlot = (index: number) => {
    setNewMedication(prev => ({
      ...prev,
      times: prev.times.filter((_, i) => i !== index)
    }))
  }

  const getFrequencyLabel = (frequency: string) => {
    switch (frequency) {
      case 'daily': return 'Diariamente'
      case 'weekly': return 'Semanalmente'
      case 'monthly': return 'Mensalmente'
      default: return 'Diariamente'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Controle de Medicamentos</h1>
        <p className="text-muted-foreground">
          Gerencie seus medicamentos e lembretes de forma organizada
        </p>
      </div>

      <div className="mb-6">
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Medicamento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Novo Medicamento</DialogTitle>
              <DialogDescription>
                Adicione um novo medicamento ao seu controle
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nome do Medicamento</Label>
                <Input
                  id="name"
                  value={newMedication.name}
                  onChange={(e) => setNewMedication(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Ex: Paracetamol"
                />
              </div>

              <div>
                <Label htmlFor="dosage">Dosagem</Label>
                <Input
                  id="dosage"
                  value={newMedication.dosage}
                  onChange={(e) => setNewMedication(prev => ({ ...prev, dosage: e.target.value }))}
                  placeholder="Ex: 500mg"
                />
              </div>

              <div>
                <Label htmlFor="frequency">Frequência</Label>
                <Select value={newMedication.frequency} onValueChange={(value) => setNewMedication(prev => ({ ...prev, frequency: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Diariamente</SelectItem>
                    <SelectItem value="weekly">Semanalmente</SelectItem>
                    <SelectItem value="monthly">Mensalmente</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Horários</Label>
                <div className="space-y-2">
                  {newMedication.times.map((time, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        type="time"
                        value={time}
                        onChange={(e) => updateTimeSlot(index, e.target.value)}
                      />
                      {newMedication.times.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeTimeSlot(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addTimeSlot}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Adicionar Horário
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor="startDate">Data de Início</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={newMedication.startDate}
                  onChange={(e) => setNewMedication(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="endDate">Data de Fim (opcional)</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={newMedication.endDate}
                  onChange={(e) => setNewMedication(prev => ({ ...prev, endDate: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="notes">Observações</Label>
                <Textarea
                  id="notes"
                  value={newMedication.notes}
                  onChange={(e) => setNewMedication(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Instruções especiais, efeitos colaterais, etc."
                  rows={3}
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="reminders"
                  checked={newMedication.reminders}
                  onChange={(e) => setNewMedication(prev => ({ ...prev, reminders: e.target.checked }))}
                />
                <Label htmlFor="reminders">Ativar lembretes</Label>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleAddMedication} className="flex-1">
                  Salvar Medicamento
                </Button>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {medications.map((medication) => (
          <Card key={medication.id} className={!medication.active ? 'opacity-60' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Pill className="h-5 w-5 text-blue-500" />
                  <div>
                    <CardTitle className="text-lg">{medication.name}</CardTitle>
                    <CardDescription>{medication.dosage}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={medication.active ? "default" : "secondary"}>
                    {medication.active ? 'Ativo' : 'Inativo'}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleMedication(medication.id)}
                  >
                    {medication.active ? <CheckCircle className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteMedication(medication.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Frequência</div>
                  <div className="font-medium">{getFrequencyLabel(medication.frequency)}</div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-1">Horários</div>
                  <div className="flex flex-wrap gap-1">
                    {medication.times.map((time, index) => (
                      <Badge key={index} variant="outline" className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {time}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-1">Período</div>
                  <div className="font-medium">
                    {new Date(medication.startDate).toLocaleDateString('pt-BR')}
                    {medication.endDate && ` - ${new Date(medication.endDate).toLocaleDateString('pt-BR')}`}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-1">Lembretes</div>
                  <div className="font-medium">
                    {medication.reminders ? 'Ativados' : 'Desativados'}
                  </div>
                </div>
              </div>

              {medication.notes && (
                <div className="mt-4">
                  <div className="text-sm text-muted-foreground mb-1">Observações</div>
                  <div className="text-sm bg-muted p-3 rounded-md">
                    {medication.notes}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {medications.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Nenhum medicamento cadastrado</h3>
              <p className="text-muted-foreground">
                Adicione seus medicamentos para manter o controle organizado
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}