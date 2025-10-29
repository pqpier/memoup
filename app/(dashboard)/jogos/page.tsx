'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { MemoryGame } from '@/components/games/memory-game'
import { CognitiveQuiz } from '@/components/games/cognitive-quiz'

export default function JogosPage() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null)

  if (selectedGame === 'memory') {
    return (
      <MemoryGame
        onComplete={(score) => {
          console.log('Pontuação do jogo da memória:', score)
          // Aqui seria salvo no BaaS
        }}
      />
    )
  }

  if (selectedGame === 'quiz') {
    return <CognitiveQuiz />
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Jogos para o Cérebro</h1>
        <p className="text-muted-foreground">
          Desafie sua mente com jogos projetados para melhorar memória, atenção e cognição
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-card rounded-lg p-6 border hover:shadow-lg transition-shadow">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🧠</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Jogo da Memória</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Encontre os pares de cartas idênticos. Excelente para memória visual.
            </p>
            <Button className="w-full" onClick={() => setSelectedGame('memory')}>
              Jogar Agora
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border hover:shadow-lg transition-shadow">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">❓</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Quiz Cognitivo</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Teste seus conhecimentos sobre memória, atenção, lógica e saúde cerebral.
            </p>
            <Button className="w-full" onClick={() => setSelectedGame('quiz')}>
              Fazer Quiz
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border hover:shadow-lg transition-shadow">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🔗</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Associações</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Conecte palavras relacionadas. Melhore sua capacidade de associação.
            </p>
            <Button className="w-full" disabled>
              Em Breve
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border hover:shadow-lg transition-shadow">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🔢</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Sequências</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Memorize e repita sequências numéricas cada vez maiores.
            </p>
            <Button className="w-full" disabled>
              Em Breve
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border hover:shadow-lg transition-shadow">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Atenção Visual</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Encontre diferenças entre imagens similares rapidamente.
            </p>
            <Button className="w-full" disabled>
              Em Breve
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border hover:shadow-lg transition-shadow">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Reação Rápida</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Teste seus reflexos e velocidade de processamento.
            </p>
            <Button className="w-full" disabled>
              Em Breve
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-muted/50 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">📊 Seus Resultados Recentes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-background rounded-lg p-4">
            <h3 className="font-medium mb-2">Jogo da Memória</h3>
            <p className="text-2xl font-bold text-primary">85 pontos</p>
            <p className="text-sm text-muted-foreground">Melhor pontuação</p>
          </div>
          <div className="bg-background rounded-lg p-4">
            <h3 className="font-medium mb-2">Quiz Cognitivo</h3>
            <p className="text-2xl font-bold text-primary">92%</p>
            <p className="text-sm text-muted-foreground">Taxa de acerto</p>
          </div>
          <div className="bg-background rounded-lg p-4">
            <h3 className="font-medium mb-2">Sequências</h3>
            <p className="text-2xl font-bold text-primary">12 níveis</p>
            <p className="text-sm text-muted-foreground">Sequência máxima</p>
          </div>
        </div>
      </div>
    </div>
  )
}