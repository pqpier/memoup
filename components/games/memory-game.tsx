'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { RotateCcw, Trophy, Clock, Target, ArrowLeft, Award } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

// Configurações para diferentes níveis de dificuldade
const DIFFICULTY_LEVELS = {
  facil: {
    name: 'Fácil',
    pairs: 6, // 12 cartas (6 pares)
    timeLimit: 120, // 2 minutos
    points: 10,
    description: '6 pares - 2 minutos'
  },
  medio: {
    name: 'Médio',
    pairs: 8, // 16 cartas (8 pares)
    timeLimit: 180, // 3 minutos
    points: 20,
    description: '8 pares - 3 minutos'
  },
  dificil: {
    name: 'Difícil',
    pairs: 12, // 24 cartas (12 pares)
    timeLimit: 240, // 4 minutos
    points: 30,
    description: '12 pares - 4 minutos'
  }
}

type Difficulty = keyof typeof DIFFICULTY_LEVELS

// Símbolos disponíveis - garante que temos símbolos suficientes para todos os níveis
const AVAILABLE_SYMBOLS = ['🌟', '🎈', '🎁', '🎂', '🎉', '🎊', '🎈', '🎁', '🎂', '🎉', '🎊', '🌟', '🔥', '💎', '⚡', '🌈', '🎮', '🎯', '🎲', '🎪', '🎨', '🎭', '🎺', '🎸', '🎹', '🎤', '🎧', '📱', '💻', '⌚', '📷', '📸']

// Interface para recordes pessoais
interface PersonalRecords {
  facil: { bestTime: number | null; bestMoves: number | null; date: string | null }
  medio: { bestTime: number | null; bestMoves: number | null; date: string | null }
  dificil: { bestTime: number | null; bestMoves: number | null; date: string | null }
}

export function MemoryGame() {
  const router = useRouter()
  const [gameStarted, setGameStarted] = useState(false)
  const [difficulty, setDifficulty] = useState<'facil' | 'medio' | 'dificil'>('facil')
  const [cards, setCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedPairs, setMatchedPairs] = useState(0)
  const [moves, setMoves] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [gameWon, setGameWon] = useState(false)
  const [score, setScore] = useState(0)
  const [showDifficultySelection, setShowDifficultySelection] = useState(true)
  const [personalRecords, setPersonalRecords] = useState<PersonalRecords>({
    facil: { bestTime: null, bestMoves: null, date: null },
    medio: { bestTime: null, bestMoves: null, date: null },
    dificil: { bestTime: null, bestMoves: null, date: null }
  })
  const [newRecord, setNewRecord] = useState<{ type: 'time' | 'moves'; value: number } | null>(null)
  const [elapsedTime, setElapsedTime] = useState(0)

  // Carregar recordes do localStorage
  useEffect(() => {
    const savedRecords = localStorage.getItem('memory-game-records')
    if (savedRecords) {
      setPersonalRecords(JSON.parse(savedRecords))
    }
  }, [])

  // Salvar recordes no localStorage
  const saveRecords = (records: PersonalRecords) => {
    localStorage.setItem('memory-game-records', JSON.stringify(records))
    setPersonalRecords(records)
  }

  const initializeGame = useCallback(() => {
    const config = DIFFICULTY_LEVELS[difficulty]
    // Usar apenas símbolos únicos para evitar duplicatas
    const uniqueSymbols = [...new Set(AVAILABLE_SYMBOLS)]
    const gameSymbols = uniqueSymbols.slice(0, config.pairs)
    const gameCards = [...gameSymbols, ...gameSymbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({
        id: index,
        symbol,
        isFlipped: false,
        isMatched: false
      }))

    setCards(gameCards)
    setFlippedCards([])
    setMatchedPairs(0)
    setMoves(0)
    setTimeLeft(config.timeLimit)
    setGameStarted(false)
    setGameWon(false)
    setScore(0)
    setElapsedTime(0)
    setNewRecord(null)
  }, [difficulty])

  useEffect(() => {
    initializeGame()
  }, [initializeGame])

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (gameStarted && timeLeft > 0 && !gameWon) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    } else if (timeLeft === 0 && gameStarted) {
      setGameStarted(false)
    }
    return () => clearTimeout(timer)
  }, [timeLeft, gameStarted, gameWon])

  // Cronômetro para tempo decorrido
  useEffect(() => {
    if (gameStarted && !gameWon) {
      const timer = setTimeout(() => setElapsedTime(prev => prev + 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [gameStarted, gameWon])

  useEffect(() => {
    if (gameCompleted) {
      // Handle game completion
    }
  }, []); // Remove gameCompleted from dependencies

  useEffect(() => {
    const config = DIFFICULTY_LEVELS[difficulty]
    if (matchedPairs === config.pairs && gameStarted) {
      setGameStarted(false)
      setGameWon(true)
      
      // Calcular tempo gasto
      const timeSpent = elapsedTime
      
      // Verificar recordes
      const currentRecord = personalRecords[difficulty]
      let newRecordAchieved = null
      
      if (currentRecord.bestTime === null || timeSpent < currentRecord.bestTime) {
        newRecordAchieved = { type: 'time' as const, value: timeSpent }
      } else if (currentRecord.bestMoves === null || moves < currentRecord.bestMoves) {
        newRecordAchieved = { type: 'moves' as const, value: moves }
      }
      
      // Atualizar recordes se necessário
      if (newRecordAchieved) {
        const updatedRecords = {
          ...personalRecords,
          [difficulty]: {
            bestTime: currentRecord.bestTime === null || timeSpent < currentRecord.bestTime ? timeSpent : currentRecord.bestTime,
            bestMoves: currentRecord.bestMoves === null || moves < currentRecord.bestMoves ? moves : currentRecord.bestMoves,
            date: new Date().toISOString()
          }
        }
        saveRecords(updatedRecords)
        setNewRecord(newRecordAchieved)
      }
      
      // Calcular pontuação
      const timeBonus = Math.floor((timeLeft / config.timeLimit) * 50)
      const movePenalty = Math.max(0, 50 - moves)
      const finalScore = config.points + timeBonus + movePenalty
      setScore(finalScore)
    }
  }, [matchedPairs, gameStarted, difficulty, timeLeft, moves, personalRecords])

  const handleCardClick = useCallback((cardId: number) => {
    if (!gameStarted) {
      setGameStarted(true)
    }

    if (flippedCards.length === 2 || cards[cardId]?.isFlipped || cards[cardId]?.isMatched) {
      return
    }

    const newFlippedCards = [...flippedCards, cardId]
    setFlippedCards(newFlippedCards)

    setCards(prevCards => prevCards.map(card =>
      card.id === cardId ? { ...card, isFlipped: true } : card
    ))

    if (newFlippedCards.length === 2) {
      setMoves(prevMoves => prevMoves + 1)

      const [firstCard, secondCard] = newFlippedCards
      const firstCardSymbol = cards[firstCard]?.symbol
      const secondCardSymbol = cards[secondCard]?.symbol

      if (firstCardSymbol === secondCardSymbol) {
        setTimeout(() => {
          setCards(prevCards => prevCards.map(card =>
            card.id === firstCard || card.id === secondCard
              ? { ...card, isMatched: true }
              : card
          ))
          setMatchedPairs(prevPairs => prevPairs + 1)
          setFlippedCards([])
        }, 500)
      } else {
        setTimeout(() => {
          setCards(prevCards => prevCards.map(card =>
            card.id === firstCard || card.id === secondCard
              ? { ...card, isFlipped: false }
              : card
          ))
          setFlippedCards([])
        }, 1000)
      }
    }
  }, [cards, flippedCards, gameStarted])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const config = DIFFICULTY_LEVELS[difficulty]
  const progress = (matchedPairs / config.pairs) * 100
  const currentRecord = personalRecords[difficulty]

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Back Button */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => router.push('/jogos')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar aos Jogos
        </Button>
      </div>

      {/* Logo */}
      <div className="flex justify-center mb-4">
        <Image
          src="/images/logo.png"
          alt="Memo Up"
          width={48}
          height={48}
          className="rounded"
        />
      </div>

      {/* Cabeçalho */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Jogo da Memória</h1>
        <p className="text-muted-foreground">
          Encontre os pares idênticos para estimular sua memória
        </p>
      </div>

      {/* Seleção de Dificuldade */}
      {(!gameStarted && !gameWon && !showDifficultySelection) || showDifficultySelection ? (
        <Card>
          <CardContent className="p-4">
            <h3 className="text-lg font-semibold mb-3">Escolha a Dificuldade</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(Object.keys(DIFFICULTY_LEVELS) as Difficulty[]).map((key) => {
                const level = DIFFICULTY_LEVELS[key]
                const record = personalRecords[key]
                return (
                  <Card key={key} className={`cursor-pointer transition-all ${difficulty === key ? 'border-primary' : ''}`}>
                    <CardContent className="p-3">
                      <Button
                        variant={difficulty === key ? "default" : "ghost"}
                        className="w-full h-auto p-3 flex flex-col items-center space-y-1"
                        onClick={() => {
                          setDifficulty(key)
                          setShowDifficultySelection(false)
                          initializeGame()
                        }}
                      >
                        <div className="text-xl font-bold">{level.name}</div>
                        <div className="text-xs text-muted-foreground">{level.description}</div>
                        <Badge variant="secondary" className="text-xs">{level.points} pts</Badge>
                      </Button>
                      
                      {/* Recordes Pessoais - compactos */}
                      {(record.bestTime !== null || record.bestMoves !== null) && (
                        <div className="mt-2 pt-2 border-t w-full">
                          <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                            <Award className="w-3 h-3" />
                            Recordes
                          </div>
                          <div className="flex justify-between text-xs">
                            {record.bestTime !== null && (
                              <span>⏱️ {formatTime(record.bestTime)}</span>
                            )}
                            {record.bestMoves !== null && (
                              <span>🎯 {record.bestMoves}</span>
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </CardContent>
        </Card>
      ) : null}

      {/* Status do Jogo */}
      {gameStarted && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-6 h-6 mx-auto mb-2 text-blue-500" />
              <div className="text-2xl font-bold">{formatTime(timeLeft)}</div>
              <div className="text-sm text-muted-foreground">Tempo</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Target className="w-6 h-6 mx-auto mb-2 text-green-500" />
              <div className="text-2xl font-bold">{moves}</div>
              <div className="text-sm text-muted-foreground">Movimentos</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
              <div className="text-2xl font-bold">{matchedPairs}/{config.pairs}</div>
              <div className="text-sm text-muted-foreground">Pares</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold">{difficulty === 'facil' ? '🐣' : difficulty === 'medio' ? '🦁' : '🐉'}</div>
              <div className="text-sm text-muted-foreground">{config.name}</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Barra de Progresso */}
      {gameStarted && (
        <Card>
          <CardContent className="p-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progresso</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </CardContent>
        </Card>
      )}

      {/* Cronômetro */}
      {gameStarted && (
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-card px-4 py-2 rounded-lg border">
            <Clock className="w-4 h-4 text-blue-500" />
            <span className="text-lg font-mono font-bold">{formatTime(elapsedTime)}</span>
          </div>
        </div>
      )}

      {/* Grade de Cartas */}
      <div className={`grid gap-2 ${
        config.pairs <= 6 ? 'grid-cols-4' :
        config.pairs <= 8 ? 'grid-cols-4 max-w-md' : 'grid-cols-6'
      } mx-auto`}>
        {cards.map((card) => (
          <Card
            key={card.id}
            className={`aspect-square cursor-pointer transition-all duration-300 hover:scale-105 ${
              card.isFlipped || card.isMatched
                ? 'bg-primary/10 border-primary'
                : 'bg-muted hover:bg-muted/80'
            } ${card.isMatched ? 'opacity-60' : ''} ${
              config.pairs <= 8 ? 'w-16 h-16' : 'w-12 h-12'
            }`}
            onClick={() => handleCardClick(card.id)}
          >
            <CardContent className="p-0 h-full flex items-center justify-center">
              <div className={`${
                config.pairs <= 6 ? 'text-3xl md:text-4xl' :
                config.pairs <= 8 ? 'text-2xl' : 'text-xl'
              }`}>
                {(card.isFlipped || card.isMatched) ? card.symbol : '❓'}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tela de Vitória */}
      {gameWon && (
        <Card className={`bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 ${newRecord ? 'ring-2 ring-yellow-400' : ''}`}>
          <CardContent className="p-8 text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
              <Trophy className="w-16 h-16 text-yellow-500" />
              {newRecord && <Award className="w-8 h-8 text-yellow-600 animate-bounce" />}
            </div>
            
            <h2 className="text-3xl font-bold mb-2">
              {newRecord ? 'NOVO RECORDE! 🏆' : 'Parabéns! 🎉'}
            </h2>
            
            {newRecord && (
              <div className="mb-4 p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <p className="text-yellow-800 dark:text-yellow-200 font-medium">
                  🎉 Novo recorde pessoal em {newRecord.type === 'time' ? 'tempo' : 'movimentos'}!
                </p>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  {newRecord.type === 'time' 
                    ? `Completou em ${formatTime(newRecord.value)}`
                    : `Apenas ${newRecord.value} movimentos`
                  }
                </p>
              </div>
            )}
            
            <p className="text-lg mb-4">Você completou o jogo da memória!</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <div className="text-2xl font-bold text-blue-600">{formatTime(elapsedTime)}</div>
                <div className="text-sm text-muted-foreground">Tempo Gasto</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{moves}</div>
                <div className="text-sm text-muted-foreground">Movimentos</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{matchedPairs}</div>
                <div className="text-sm text-muted-foreground">Pares Encontrados</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-yellow-600">{score}</div>
                <div className="text-sm text-muted-foreground">Pontuação</div>
              </div>
            </div>
            
            {/* Comparação com recordes */}
            <div className="mb-6 p-4 bg-muted/50 rounded-lg">
              <h4 className="font-medium mb-3">📊 Seus Recordes Pessoais - {config.name}</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">
                    {currentRecord.bestTime ? formatTime(currentRecord.bestTime) : '--:--'}
                  </div>
                  <div className="text-muted-foreground">Melhor Tempo</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">
                    {currentRecord.bestMoves ?? '--'}
                  </div>
                  <div className="text-muted-foreground">Menos Movimentos</div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 justify-center">
              <Button onClick={initializeGame} size="lg">
                Jogar Novamente
              </Button>
              <Button variant="outline" onClick={() => {
                setGameWon(false)
                setShowDifficultySelection(true)
              }} size="lg">
                Mudar Dificuldade
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Game Over por tempo */}
      {timeLeft === 0 && gameStarted && !gameWon && (
        <Card className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">⏰</div>
            <h2 className="text-3xl font-bold mb-2">Tempo Esgotado!</h2>
            <p className="text-lg mb-4">Você encontrou {matchedPairs} de {config.pairs} pares.</p>
            <div className="flex gap-4 justify-center">
              <Button onClick={initializeGame} size="lg">
                Tentar Novamente
              </Button>
              <Button variant="outline" onClick={() => setDifficulty('facil')} size="lg">
                Escolher Nível Mais Fácil
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Controles */}
      <div className="flex justify-center gap-4">
        <Button variant="outline" onClick={initializeGame}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Reiniciar
        </Button>
      </div>

      {/* Dicas */}
      <Card>
        <CardContent className="p-4">
          <h4 className="font-medium mb-2">💡 Dicas para Melhorar a Memória:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Foque em padrões visuais para encontrar pares mais rapidamente</li>
            <li>• Memorize a posição dos símbolos já virados</li>
            <li>• Comece pelos cantos para reduzir as possibilidades</li>
            <li>• Pratique regularmente para melhorar sua memória de curto prazo</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}