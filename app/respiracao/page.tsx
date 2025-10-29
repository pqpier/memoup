import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Wind, Play, Pause, RotateCcw, Timer, Heart } from 'lucide-react'

interface BreathingExercise {
  id: string
  name: string
  description: string
  inhaleTime: number
  holdTime: number
  exhaleTime: number
  cycles: number
  benefits: string[]
}

const BREATHING_EXERCISES: BreathingExercise[] = [
  {
    id: '4-7-8',
    name: 'Técnica 4-7-8',
    description: 'Respiração relaxante para reduzir ansiedade e melhorar o sono',
    inhaleTime: 4,
    holdTime: 7,
    exhaleTime: 8,
    cycles: 4,
    benefits: ['Reduz ansiedade', 'Melhora sono', 'Controla estresse']
  },
  {
    id: 'box',
    name: 'Respiração Quadrada',
    description: 'Técnica equilibrada para foco e calma mental',
    inhaleTime: 4,
    holdTime: 4,
    exhaleTime: 4,
    cycles: 5,
    benefits: ['Melhora foco', 'Reduz estresse', 'Equilibra energia']
  },
  {
    id: 'deep',
    name: 'Respiração Profunda',
    description: 'Respiração básica para relaxamento geral',
    inhaleTime: 5,
    holdTime: 0,
    exhaleTime: 5,
    cycles: 10,
    benefits: ['Relaxamento', 'Oxigenação', 'Clareza mental']
  },
  {
    id: 'alternate',
    name: 'Respiração Alternada',
    description: 'Técnica para equilibrar hemisférios cerebrais',
    inhaleTime: 4,
    holdTime: 4,
    exhaleTime: 4,
    cycles: 6,
    benefits: ['Equilibra mente', 'Melhora concentração', 'Reduz tensão']
  }
]

export default function RespiracaoPage() {
  const [selectedExercise, setSelectedExercise] = useState<BreathingExercise | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [currentPhase, setCurrentPhase] = useState<'inhale' | 'hold' | 'exhale' | 'rest'>('rest')
  const [currentCycle, setCurrentCycle] = useState(0)
  const [progress, setProgress] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [totalTime, setTotalTime] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isActive && selectedExercise) {
      const cycleTime = selectedExercise.inhaleTime + selectedExercise.holdTime + selectedExercise.exhaleTime
      const exerciseTime = cycleTime * selectedExercise.cycles
      setTotalTime(exerciseTime)

      let phaseStartTime = Date.now()
      let currentPhaseDuration = 0

      const runExercise = () => {
        const now = Date.now()
        const elapsed = (now - phaseStartTime) / 1000

        if (currentPhase === 'rest') {
          setCurrentPhase('inhale')
          setTimeLeft(selectedExercise.inhaleTime)
          phaseStartTime = now
          currentPhaseDuration = selectedExercise.inhaleTime
        } else if (currentPhase === 'inhale' && elapsed >= selectedExercise.inhaleTime) {
          setCurrentPhase('hold')
          setTimeLeft(selectedExercise.holdTime)
          phaseStartTime = now
          currentPhaseDuration = selectedExercise.holdTime
        } else if (currentPhase === 'hold' && elapsed >= selectedExercise.holdTime) {
          setCurrentPhase('exhale')
          setTimeLeft(selectedExercise.exhaleTime)
          phaseStartTime = now
          currentPhaseDuration = selectedExercise.exhaleTime
        } else if (currentPhase === 'exhale' && elapsed >= selectedExercise.exhaleTime) {
          if (currentCycle < selectedExercise.cycles - 1) {
            setCurrentCycle(prev => prev + 1)
            setCurrentPhase('inhale')
            setTimeLeft(selectedExercise.inhaleTime)
            phaseStartTime = now
            currentPhaseDuration = selectedExercise.inhaleTime
          } else {
            setIsActive(false)
            setCurrentPhase('rest')
            setCurrentCycle(0)
            setProgress(100)
            return
          }
        }

        const phaseProgress = (elapsed / currentPhaseDuration) * 100
        const totalProgress = ((currentCycle * cycleTime + elapsed) / exerciseTime) * 100
        setProgress(Math.min(totalProgress, 100))
        setTimeLeft(Math.max(0, currentPhaseDuration - elapsed))
      }

      runExercise()
      interval = setInterval(runExercise, 100)
    }

    return () => clearInterval(interval)
  }, [isActive, selectedExercise, currentPhase, currentCycle])

  const startExercise = (exercise: BreathingExercise) => {
    setSelectedExercise(exercise)
    setIsActive(true)
    setCurrentPhase('rest')
    setCurrentCycle(0)
    setProgress(0)
  }

  const stopExercise = () => {
    setIsActive(false)
    setCurrentPhase('rest')
    setCurrentCycle(0)
    setProgress(0)
  }

  const resetExercise = () => {
    stopExercise()
    setSelectedExercise(null)
  }

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'inhale': return 'text-blue-500'
      case 'hold': return 'text-yellow-500'
      case 'exhale': return 'text-green-500'
      default: return 'text-gray-500'
    }
  }

  const getPhaseText = (phase: string) => {
    switch (phase) {
      case 'inhale': return 'Inspire'
      case 'hold': return 'Segure'
      case 'exhale': return 'Expire'
      case 'rest': return 'Pronto'
      default: return 'Pronto'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Exercícios de Respiração</h1>
        <p className="text-muted-foreground">
          Pratique técnicas de respiração para melhorar sua saúde mental e reduzir o estresse
        </p>
      </div>

      {!selectedExercise ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BREATHING_EXERCISES.map((exercise) => (
            <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wind className="h-5 w-5 text-blue-500" />
                  {exercise.name}
                </CardTitle>
                <CardDescription>{exercise.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">{exercise.inhaleTime}s</div>
                      <div className="text-sm text-muted-foreground">Inspiração</div>
                    </div>
                    {exercise.holdTime > 0 && (
                      <div>
                        <div className="text-2xl font-bold text-yellow-600">{exercise.holdTime}s</div>
                        <div className="text-sm text-muted-foreground">Segurar</div>
                      </div>
                    )}
                    <div>
                      <div className="text-2xl font-bold text-green-600">{exercise.exhaleTime}s</div>
                      <div className="text-sm text-muted-foreground">Expiração</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-muted-foreground mb-2">Benefícios:</div>
                    <div className="flex flex-wrap gap-1">
                      {exercise.benefits.map((benefit, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={() => startExercise(exercise)}
                    className="w-full"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Começar Exercício
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{selectedExercise.name}</CardTitle>
              <CardDescription>{selectedExercise.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className={`text-6xl font-bold mb-2 ${getPhaseColor(currentPhase)}`}>
                  {isActive ? timeLeft.toFixed(1) : '0.0'}
                </div>
                <div className={`text-xl font-medium ${getPhaseColor(currentPhase)}`}>
                  {getPhaseText(currentPhase)}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Ciclo {currentCycle + 1} de {selectedExercise.cycles}</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-3" />
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <Heart className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">Inspire</div>
                    <div className="font-medium">{selectedExercise.inhaleTime}s</div>
                  </div>
                  {selectedExercise.holdTime > 0 && (
                    <div>
                      <Timer className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                      <div className="text-sm text-muted-foreground">Segure</div>
                      <div className="font-medium">{selectedExercise.holdTime}s</div>
                    </div>
                  )}
                  <div>
                    <Wind className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">Expire</div>
                    <div className="font-medium">{selectedExercise.exhaleTime}s</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                {!isActive ? (
                  <Button onClick={() => startExercise(selectedExercise)} size="lg">
                    <Play className="mr-2 h-5 w-5" />
                    Iniciar
                  </Button>
                ) : (
                  <Button onClick={stopExercise} variant="outline" size="lg">
                    <Pause className="mr-2 h-5 w-5" />
                    Pausar
                  </Button>
                )}
                <Button onClick={resetExercise} variant="outline" size="lg">
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Reiniciar
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dicas para Melhorar a Respiração</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Sente-se em uma posição confortável com a coluna ereta</li>
                <li>• Respire pelo nariz, expire pela boca se preferir</li>
                <li>• Foque na respiração, deixando pensamentos passarem</li>
                <li>• Pratique diariamente para melhores resultados</li>
                <li>• Comece devagar e aumente a duração gradualmente</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}