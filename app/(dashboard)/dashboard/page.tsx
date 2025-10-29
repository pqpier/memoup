'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CheckInForm } from '@/components/check-in-form'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Brain, TrendingUp, Target, Calendar, Award, Shield } from 'lucide-react'

export default function DashboardPage() {
  const [isCheckInOpen, setIsCheckInOpen] = useState(false)

  // Dados mockados - em produção viriam do BaaS
  const todayScore = 75
  const weeklyAverage = 68
  const streakDays = 12
  const lastCheckIn = new Date().toLocaleDateString('pt-BR')

  return (
    <div className="space-y-8">
      {/* Header com saudação personalizada */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Bem-vindo de volta, Marcos! 👋
        </h1>
        <p className="text-xl text-muted-foreground">
          Seu guardião da memória está aqui para proteger sua mente
        </p>
      </div>

      {/* Card principal do Check-in Diário */}
      <Card className="border-2 border-primary/20 shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <Brain className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Check-in Diário da Memória</CardTitle>
          <CardDescription className="text-lg">
            Avalie seu dia e receba insights sobre sua saúde cerebral
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">{todayScore}%</div>
              <div className="text-sm text-muted-foreground">Pontuação Hoje</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-green-600">{streakDays}</div>
              <div className="text-sm text-muted-foreground">Dias de Sequência</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-blue-600">{weeklyAverage}%</div>
              <div className="text-sm text-muted-foreground">Média Semanal</div>
            </div>
          </div>

          <Dialog open={isCheckInOpen} onOpenChange={setIsCheckInOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="w-full text-lg py-6">
                <Brain className="mr-2 h-5 w-5" />
                Fazer Check-in Diário
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">Check-in Diário da Memória</DialogTitle>
                <DialogDescription>
                  Responda as perguntas abaixo para avaliar sua saúde cerebral hoje
                </DialogDescription>
              </DialogHeader>
              <CheckInForm onComplete={() => setIsCheckInOpen(false)} />
            </DialogContent>
          </Dialog>

          <div className="text-center text-sm text-muted-foreground">
            Último check-in: {lastCheckIn}
          </div>
        </CardContent>
      </Card>

      {/* Métricas de Saúde Cerebral */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risco de Esquecimento</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">25%</div>
            <Progress value={25} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              Risco baixo - Parabéns! 🎉
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sequência Atual</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{streakDays} dias</div>
            <p className="text-xs text-muted-foreground mt-1">
              Sua melhor marca: 18 dias
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jogos Hoje</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3/5</div>
            <Progress value={60} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              Meta diária atingida
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Próximo Lembrete</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14:30</div>
            <p className="text-xs text-muted-foreground mt-1">
              Exercícios de respiração
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Benefícios Premium */}
      <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-amber-600" />
            Desbloqueie seu Potencial Cerebral
          </CardTitle>
          <CardDescription>
            Atualize para o plano premium e tenha acesso a recursos avançados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start space-x-3">
              <Badge variant="secondary" className="mt-1">Premium</Badge>
              <div>
                <h4 className="font-medium">Relatórios Detalhados</h4>
                <p className="text-sm text-muted-foreground">Análises profundas do seu progresso</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Badge variant="secondary" className="mt-1">Premium</Badge>
              <div>
                <h4 className="font-medium">Jogos Personalizados</h4>
                <p className="text-sm text-muted-foreground">Exercícios adaptados ao seu nível</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Badge variant="secondary" className="mt-1">Premium</Badge>
              <div>
                <h4 className="font-medium">Consultoria Especializada</h4>
                <p className="text-sm text-muted-foreground">Acesso a neurologistas e especialistas</p>
              </div>
            </div>
          </div>
          <Button className="w-full mt-6" variant="outline">
            Conhecer Plano Premium - R$ 9,90/mês
          </Button>
        </CardContent>
      </Card>

      {/* Seções do App */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <CardTitle className="text-lg">Jogos Cognitivos</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground">
              Exercite seu cérebro com jogos divertidos e desafiadores
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
              <Brain className="w-6 h-6 text-green-600" />
            </div>
            <CardTitle className="text-lg">Respiração</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground">
              Técnicas de respiração para reduzir estresse e melhorar foco
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-2">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <CardTitle className="text-lg">Agenda</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground">
              Organize suas atividades e lembretes inteligentes
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2">
              <Shield className="w-6 h-6 text-red-600" />
            </div>
            <CardTitle className="text-lg">Medicamentos</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground">
              Controle e lembretes para sua medicação
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}