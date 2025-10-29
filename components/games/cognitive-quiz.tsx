'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Brain, Clock, Target, ArrowLeft, RotateCcw } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface Question {
  id: number
  type: 'memory' | 'attention' | 'logic' | 'knowledge'
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface QuizResult {
  score: number
  totalQuestions: number
  timeSpent: number
  correctAnswers: number
  answers: { questionId: number; selectedAnswer: number; isCorrect: boolean; timeSpent: number }[]
}

// Sample questions for different cognitive areas
const SAMPLE_QUESTIONS: Question[] = [
  // Memory questions
  {
    id: 1,
    type: 'memory',
    question: 'Qual das seguintes frutas foi mencionada anteriormente nesta sessão?',
    options: ['Banana', 'Maçã', 'Laranja', 'Uva'],
    correctAnswer: 1,
    explanation: 'A maçã foi mencionada como exemplo de fruta saudável para o cérebro.'
  },
  {
    id: 2,
    type: 'attention',
    question: 'Quantas vezes a letra "A" (maiúscula ou minúscula) aparece nesta frase: "Ana ama andar de bicicleta no parque aos domingos"?',
    options: ['7', '8', '9', '10'],
    correctAnswer: 2,
    explanation: 'A letra "A" aparece 9 vezes na frase: AnA, AmA, AndAr, bicicleTA, Aos, domingos (contando maiúsculas e minúsculas).'
  },
  {
    id: 3,
    type: 'logic',
    question: 'Se todos os médicos são profissionais da saúde e alguns profissionais da saúde são professores, então:',
    options: [
      'Todos os professores são médicos',
      'Alguns médicos podem ser professores',
      'Todos os médicos são professores',
      'Nenhum médico é professor'
    ],
    correctAnswer: 1,
    explanation: 'A conclusão correta é que alguns médicos podem ser professores, já que há sobreposição entre os conjuntos.'
  },
  {
    id: 4,
    type: 'knowledge',
    question: 'Qual vitamina é especialmente importante para a saúde cerebral e é encontrada em peixes, nozes e sementes?',
    options: ['Vitamina A', 'Vitamina D', 'Vitamina B12', 'Vitamina E'],
    correctAnswer: 2,
    explanation: 'A vitamina B12 é crucial para a saúde do sistema nervoso e é encontrada em peixes, nozes e sementes.'
  },
  {
    id: 5,
    type: 'memory',
    question: 'Qual foi o primeiro jogo mencionado nesta aplicação?',
    options: ['Jogo da Memória', 'Quiz Cognitivo', 'Quebra-cabeça', 'Sudoku'],
    correctAnswer: 0,
    explanation: 'O Jogo da Memória foi o primeiro jogo implementado nesta aplicação.'
  },
  {
    id: 6,
    type: 'attention',
    question: 'Complete a sequência: 2, 4, 8, 16, ?',
    options: ['24', '32', '28', '20'],
    correctAnswer: 1,
    explanation: 'Esta é uma sequência de potências de 2: 2¹, 2², 2³, 2⁴, então o próximo é 2⁵ = 32.'
  },
  {
    id: 7,
    type: 'logic',
    question: 'Se "todos os cães são mamíferos" e "alguns mamíferos são domésticos", então:',
    options: [
      'Todos os cães são domésticos',
      'Alguns cães podem ser domésticos',
      'Nenhum cão é doméstico',
      'Todos os mamíferos são cães'
    ],
    correctAnswer: 1,
    explanation: 'A conclusão válida é que alguns cães podem ser domésticos, já que há interseção entre os conjuntos.'
  },
  {
    id: 8,
    type: 'knowledge',
    question: 'Qual atividade é mais recomendada para melhorar a memória de trabalho?',
    options: [
      'Assistir televisão por horas',
      'Praticar exercícios físicos regulares',
      'Dormir apenas 4 horas por noite',
      'Jogar jogos que desafiam a memória'
    ],
    correctAnswer: 3,
    explanation: 'Jogos que desafiam a memória, como o jogo da memória, ajudam a melhorar a memória de trabalho.'
  }
]

export function CognitiveQuiz() {
  const router = useRouter()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [quizStarted, setQuizStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [questionStartTime, setQuestionStartTime] = useState(0)
  const [quizStartTime, setQuizStartTime] = useState(0)
  const [answers, setAnswers] = useState<QuizResult['answers']>([])
  const [questions] = useState(() => {
    // Randomly select 6 questions from the pool
    const shuffled = [...SAMPLE_QUESTIONS].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 6)
  })

  const currentQuestion = questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === questions.length - 1

  // Reset selected answer when question changes
  useEffect(() => {
    setSelectedAnswer(null)
  }, [currentQuestionIndex])

  // Timer for the entire quiz (10 minutes)
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (quizStarted && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    } else if (timeLeft === 0 && quizStarted) {
      // Time's up - finish quiz
      finishQuiz()
    }
    return () => clearTimeout(timer)
  }, [timeLeft, quizStarted, finishQuiz])

  const startQuiz = () => {
    setQuizStarted(true)
    setQuizStartTime(Date.now())
    setQuestionStartTime(Date.now())
    setTimeLeft(600) // 10 minutes
  }

  const finishQuiz = useCallback(() => {
    const timeSpent = Math.floor((Date.now() - quizStartTime) / 1000)
    const correctAnswers = answers.filter(a => a.isCorrect).length
    const score = Math.round((correctAnswers / questions.length) * 100)

    // Here you could save the results to localStorage or send to BaaS
    console.log('Quiz completed:', {
      score,
      timeSpent,
      correctAnswers,
      totalQuestions: questions.length,
      answers
    })

    setQuizStarted(false)
    setShowResult(true)
  }, [answers, questions.length, quizStartTime])

  const nextQuestion = () => {
    if (selectedAnswer === null) return

    const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000)
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer

    const newAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
      timeSpent
    }

    setAnswers(prev => [...prev, newAnswer])

    if (isLastQuestion) {
      finishQuiz()
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null) // Reset selection
      setQuestionStartTime(Date.now())
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getTypeIcon = (type: Question['type']) => {
    switch (type) {
      case 'memory': return '🧠'
      case 'attention': return '👁️'
      case 'logic': return '🧩'
      case 'knowledge': return '📚'
      default: return '❓'
    }
  }

  const getTypeName = (type: Question['type']) => {
    switch (type) {
      case 'memory': return 'Memória'
      case 'attention': return 'Atenção'
      case 'logic': return 'Lógica'
      case 'knowledge': return 'Conhecimento'
      default: return 'Desconhecido'
    }
  }

  if (showResult) {
    const timeSpent = Math.floor((Date.now() - quizStartTime) / 1000)
    const correctAnswers = answers.filter(a => a.isCorrect).length
    const score = Math.round((correctAnswers / questions.length) * 100)

    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.push('/jogos')} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Voltar aos Jogos
          </Button>
        </div>

        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
          <CardContent className="p-8 text-center">
            <Brain className="w-16 h-16 mx-auto mb-4 text-blue-500" />
            <h2 className="text-3xl font-bold mb-2">Quiz Concluído!</h2>
            <p className="text-lg mb-6">Aqui estão seus resultados:</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="text-3xl font-bold text-blue-600 mb-1">{score}%</div>
                <div className="text-sm text-muted-foreground">Pontuação</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="text-3xl font-bold text-green-600 mb-1">{correctAnswers}/{questions.length}</div>
                <div className="text-sm text-muted-foreground">Acertos</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="text-3xl font-bold text-purple-600 mb-1">{formatTime(timeSpent)}</div>
                <div className="text-sm text-muted-foreground">Tempo Total</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="text-3xl font-bold text-orange-600 mb-1">{formatTime(Math.round(timeSpent / questions.length))}</div>
                <div className="text-sm text-muted-foreground">Tempo Médio</div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">📊 Análise por Tipo de Questão</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['memory', 'attention', 'logic', 'knowledge'].map(type => {
                  const typeQuestions = answers.filter(a =>
                    questions.find(q => q.id === a.questionId)?.type === type
                  )
                  const typeCorrect = typeQuestions.filter(a => a.isCorrect).length
                  const typeScore = typeQuestions.length > 0 ? Math.round((typeCorrect / typeQuestions.length) * 100) : 0

                  return (
                    <div key={type} className="text-center">
                      <div className="text-2xl mb-1">{getTypeIcon(type as Question['type'])}</div>
                      <div className="text-sm font-medium">{getTypeName(type as Question['type'])}</div>
                      <div className="text-lg font-bold text-blue-600">{typeScore}%</div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => window.location.reload()} size="lg">
                <RotateCcw className="w-4 h-4 mr-2" />
                Fazer Novamente
              </Button>
              <Button variant="outline" onClick={() => router.push('/jogos')} size="lg">
                Voltar aos Jogos
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!quizStarted) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.push('/jogos')} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Voltar aos Jogos
          </Button>
        </div>

        <Card>
          <CardContent className="p-8 text-center">
            <Brain className="w-16 h-16 mx-auto mb-4 text-blue-500" />
            <h1 className="text-3xl font-bold mb-2">Quiz Cognitivo</h1>
            <p className="text-lg text-muted-foreground mb-6">
              Teste seus conhecimentos sobre memória, atenção, lógica e saúde cerebral
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                <div className="text-2xl mb-2">🧠</div>
                <div className="font-medium">Memória</div>
                <div className="text-sm text-muted-foreground">Recordação e retenção</div>
              </div>
              <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg">
                <div className="text-2xl mb-2">👁️</div>
                <div className="font-medium">Atenção</div>
                <div className="text-sm text-muted-foreground">Foco e concentração</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded-lg">
                <div className="text-2xl mb-2">🧩</div>
                <div className="font-medium">Lógica</div>
                <div className="text-sm text-muted-foreground">Raciocínio e análise</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-950/20 p-4 rounded-lg">
                <div className="text-2xl mb-2">📚</div>
                <div className="font-medium">Conhecimento</div>
                <div className="text-sm text-muted-foreground">Informações gerais</div>
              </div>
            </div>

            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h3 className="font-semibold mb-3">📋 Regras do Quiz:</h3>
              <ul className="text-sm text-left space-y-2">
                <li>• <strong>6 perguntas</strong> de diferentes áreas cognitivas</li>
                <li>• <strong>10 minutos</strong> para completar o quiz</li>
                <li>• Cada resposta correta vale <strong>1 ponto</strong></li>
                <li>• Não há penalidade por erros</li>
                <li>• Receba explicações detalhadas após cada resposta</li>
              </ul>
            </div>

            <Button onClick={startQuiz} size="lg" className="px-8">
              <Target className="w-5 h-5 mr-2" />
              Iniciar Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.push('/jogos')} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Voltar aos Jogos
        </Button>
      </div>

      {/* Header with progress and timer */}
      <div className="flex justify-between items-center">
        <div className="text-lg font-semibold">
          Questão {currentQuestionIndex + 1} de {questions.length}
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-red-600">
            <Clock className="w-4 h-4" />
            <span className="font-mono">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} className="h-2" />

      {/* Question Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{getTypeIcon(currentQuestion.type)}</span>
            <Badge variant="outline">{getTypeName(currentQuestion.type)}</Badge>
          </div>
          <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <RadioGroup 
            key={`question-${currentQuestionIndex}`}
            value={selectedAnswer?.toString()} 
            onValueChange={(value) => setSelectedAnswer(parseInt(value))}
          >
            {currentQuestion.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>

          <div className="flex justify-between pt-4">
            <div className="text-sm text-muted-foreground">
              Questão {currentQuestionIndex + 1} de {questions.length}
            </div>
            <Button
              onClick={nextQuestion}
              disabled={selectedAnswer === null}
              size="lg"
            >
              {isLastQuestion ? 'Finalizar Quiz' : 'Próxima Questão'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{answers.filter(a => a.isCorrect).length}</div>
            <div className="text-sm text-muted-foreground">Acertos</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{currentQuestionIndex + 1}</div>
            <div className="text-sm text-muted-foreground">Respondidas</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {answers.length > 0 ? Math.round(answers.reduce((acc, a) => acc + a.timeSpent, 0) / answers.length) : 0}s
            </div>
            <div className="text-sm text-muted-foreground">Tempo Médio</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}