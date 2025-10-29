'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Brain, Coffee, Moon, Utensils, Dumbbell, Heart, Loader2 } from 'lucide-react'
import { calculateForgettingScore } from '@/lib/forgetting-score'

interface CheckInData {
  sleepQuality: number
  sleepHours: number
  breakfast: boolean
  lunch: boolean
  dinner: boolean
  snacks: boolean
  exercise: boolean
  exerciseMinutes: number
  stressLevel: number
  meditation: boolean
  screenTime: number
  learning: boolean
  learningMinutes: number
  socialInteraction: number
  mood: number
  energy: number
  notes: string
}

interface CheckInFormProps {
  onComplete?: () => void
}

export function CheckInForm({ onComplete }: CheckInFormProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isCheckInOpen, setIsCheckInOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [data, setData] = useState<CheckInData>({
    sleepQuality: 5,
    sleepHours: 8,
    breakfast: false,
    lunch: false,
    dinner: false,
    snacks: false,
    exercise: false,
    exerciseMinutes: 0,
    stressLevel: 5,
    meditation: false,
    screenTime: 2,
    learning: false,
    learningMinutes: 0,
    socialInteraction: 3,
    mood: 5,
    energy: 5,
    notes: ''
  })

  const steps = [
    { title: 'Sono', icon: Moon, description: 'Avalie seu descanso noturno' },
    { title: 'Alimentação', icon: Utensils, description: 'Refeições do dia' },
    { title: 'Atividade Física', icon: Dumbbell, description: 'Movimento e exercício' },
    { title: 'Bem-estar', icon: Heart, description: 'Estresse e humor' },
    { title: 'Hábitos', icon: Coffee, description: 'Rotina e aprendizado' },
    { title: 'Avaliação Final', icon: Brain, description: 'Seu resultado hoje' }
  ]

  const updateData = (field: keyof CheckInData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess(true)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : 'Erro ao salvar check-in')
    } finally {
      setLoading(false)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Sono
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Qualidade do Sono</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Em uma escala de 1 a 10, como você avalia a qualidade do seu sono?
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Qualidade (1-10): {data.sleepQuality}</Label>
                <Slider
                  value={[data.sleepQuality]}
                  onValueChange={([value]) => updateData('sleepQuality', value)}
                  max={10}
                  min={1}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Terrible</span>
                  <span>Excelente</span>
                </div>
              </div>

              <div>
                <Label>Horas de sono: {data.sleepHours}h</Label>
                <Slider
                  value={[data.sleepHours]}
                  onValueChange={([value]) => updateData('sleepHours', value)}
                  max={12}
                  min={0}
                  step={0.5}
                  className="mt-2"
                />
              </div>
            </div>
          </div>
        )

      case 1: // Alimentação
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Hábitos Alimentares</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Marque as refeições que você fez hoje
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { key: 'breakfast', label: 'Café da Manhã', icon: '☕' },
                { key: 'lunch', label: 'Almoço', icon: '🍽️' },
                { key: 'dinner', label: 'Jantar', icon: '🍽️' },
                { key: 'snacks', label: 'Lanches/Snacks', icon: '🍎' }
              ].map(({ key, label, icon }) => (
                <Card
                  key={key}
                  className={`cursor-pointer transition-all ${
                    data[key as keyof CheckInData] ? 'border-primary bg-primary/5' : ''
                  }`}
                  onClick={() => updateData(key as keyof CheckInData, !data[key as keyof CheckInData])}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl mb-2">{icon}</div>
                    <div className="text-sm font-medium">{label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                💡 <strong>Dica:</strong> Uma alimentação balanceada fornece os nutrientes necessários para o funcionamento ideal do cérebro.
              </p>
            </div>
          </div>
        )

      case 2: // Atividade Física
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Atividade Física</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Movimento é essencial para a saúde cerebral
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-base">Você fez exercício hoje?</Label>
                <RadioGroup
                  value={data.exercise ? 'yes' : 'no'}
                  onValueChange={(value) => updateData('exercise', value === 'yes')}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="exercise-yes" />
                    <Label htmlFor="exercise-yes">Sim</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="exercise-no" />
                    <Label htmlFor="exercise-no">Não</Label>
                  </div>
                </RadioGroup>
              </div>

              {data.exercise && (
                <div>
                  <Label>Minutos de exercício: {data.exerciseMinutes} min</Label>
                  <Slider
                    value={[data.exerciseMinutes]}
                    onValueChange={([value]) => updateData('exerciseMinutes', value)}
                    max={120}
                    min={0}
                    step={5}
                    className="mt-2"
                  />
                </div>
              )}
            </div>

            <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg">
              <p className="text-sm text-green-800 dark:text-green-200">
                🏃‍♂️ <strong>Benefício:</strong> O exercício aumenta o fluxo sanguíneo para o cérebro e ajuda na formação de novas conexões neurais.
              </p>
            </div>
          </div>
        )

      case 3: // Bem-estar
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Bem-estar Mental</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Como você está se sentindo hoje?
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <Label>Nível de estresse (1-10): {data.stressLevel}</Label>
                <Slider
                  value={[data.stressLevel]}
                  onValueChange={([value]) => updateData('stressLevel', value)}
                  max={10}
                  min={1}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Relaxado</span>
                  <span>Muito Ansioso</span>
                </div>
              </div>

              <div>
                <Label>Humor geral (1-10): {data.mood}</Label>
                <Slider
                  value={[data.mood]}
                  onValueChange={([value]) => updateData('mood', value)}
                  max={10}
                  min={1}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Triste</span>
                  <span>Feliz</span>
                </div>
              </div>

              <div>
                <Label>Nível de energia (1-10): {data.energy}</Label>
                <Slider
                  value={[data.energy]}
                  onValueChange={([value]) => updateData('energy', value)}
                  max={10}
                  min={1}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Cansado</span>
                  <span>Cheio de Energia</span>
                </div>
              </div>

              <div>
                <Label className="text-base">Praticou meditação ou mindfulness hoje?</Label>
                <RadioGroup
                  value={data.meditation ? 'yes' : 'no'}
                  onValueChange={(value) => updateData('meditation', value === 'yes')}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="meditation-yes" />
                    <Label htmlFor="meditation-yes">Sim</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="meditation-no" />
                    <Label htmlFor="meditation-no">Não</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        )

      case 4: // Hábitos
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Hábitos Cotidianos</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Como foi sua rotina hoje?
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <Label>Horas de tela (smartphone/computador): {data.screenTime}h</Label>
                <Slider
                  value={[data.screenTime]}
                  onValueChange={([value]) => updateData('screenTime', value)}
                  max={12}
                  min={0}
                  step={0.5}
                  className="mt-2"
                />
              </div>

              <div>
                <Label>Interação social (1-10): {data.socialInteraction}</Label>
                <Slider
                  value={[data.socialInteraction]}
                  onValueChange={([value]) => updateData('socialInteraction', value)}
                  max={10}
                  min={1}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Sozinho</span>
                  <span>Muito Social</span>
                </div>
              </div>

              <div>
                <Label className="text-base">Aprendeu algo novo hoje?</Label>
                <RadioGroup
                  value={data.learning ? 'yes' : 'no'}
                  onValueChange={(value) => updateData('learning', value === 'yes')}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="learning-yes" />
                    <Label htmlFor="learning-yes">Sim</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="learning-no" />
                    <Label htmlFor="learning-no">Não</Label>
                  </div>
                </RadioGroup>
              </div>

              {data.learning && (
                <div>
                  <Label>Minutos dedicados ao aprendizado: {data.learningMinutes} min</Label>
                  <Slider
                    value={[data.learningMinutes]}
                    onValueChange={([value]) => updateData('learningMinutes', value)}
                    max={180}
                    min={0}
                    step={15}
                    className="mt-2"
                  />
                </div>
              )}

              <div>
                <Label htmlFor="notes">Observações (opcional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Como foi seu dia? Algum evento especial ou desafio?"
                  value={data.notes}
                  onChange={(e) => updateData('notes', e.target.value)}
                  className="mt-2"
                />
              </div>
            </div>
          </div>
        )

      case 5: // Resultado Final
        const score = calculateForgettingScore(data)
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto mb-6 w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                <Brain className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Seu Resultado Hoje</h3>
              <div className="text-6xl font-bold text-primary mb-2">{score}%</div>
              <p className="text-lg text-muted-foreground">
                Risco de Esquecimento
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-card p-4 rounded-lg border">
                <h4 className="font-medium mb-2">Análise do Seu Dia</h4>
                <div className="space-y-2 text-sm">
                  {score <= 30 && (
                    <p className="text-green-600">🎉 Excelente! Seu risco de esquecimento está muito baixo hoje.</p>
                  )}
                  {score > 30 && score <= 50 && (
                    <p className="text-yellow-600">⚠️ Atenção! Há algumas oportunidades de melhoria.</p>
                  )}
                  {score > 50 && (
                    <p className="text-red-600">🚨 Cuidado! Seu risco de esquecimento está elevado hoje.</p>
                  )}
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-lg">
                <h4 className="font-medium text-amber-800 dark:text-amber-200 mb-2">💡 Recomendações Personalizadas</h4>
                <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                  {data.sleepHours < 7 && <li>• Considere melhorar sua rotina de sono</li>}
                  {!data.exercise && <li>• Adicione pelo menos 15 minutos de atividade física</li>}
                  {data.stressLevel > 7 && <li>• Pratique técnicas de relaxamento</li>}
                  {data.screenTime > 4 && <li>• Reduza o tempo de tela antes de dormir</li>}
                  {!data.learning && <li>• Dedique tempo para aprender algo novo</li>}
                </ul>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              size="lg"
              className="w-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Salvando...
                </>
              ) : (
                'Finalizar Check-in'
              )}
            </Button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Passo {currentStep + 1} de {steps.length}</span>
          <span>{steps[currentStep].title}</span>
        </div>
        <Progress value={((currentStep + 1) / steps.length) * 100} />
      </div>

      {/* Step Header */}
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            {(() => {
              const IconComponent = steps[currentStep].icon
              return <IconComponent className="w-6 h-6 text-primary" />
            })()}
          </div>
          <CardTitle>{steps[currentStep].title}</CardTitle>
          <CardDescription>{steps[currentStep].description}</CardDescription>
        </CardHeader>
      </Card>

      {/* Step Content */}
      <Card>
        <CardContent className="p-6">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      {currentStep < steps.length - 1 && (
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            Anterior
          </Button>
          <Button onClick={nextStep}>
            Próximo
          </Button>
        </div>
      )}
    </div>
  )
}