'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, Mail, Lock, User, Calendar, Phone } from 'lucide-react'
import Image from 'next/image'

export default function SignupPage() {
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    emergencyContact: '',
    medications: '',
    diseases: '',
    familyHistory: '',
    takesBlackLabelMeds: false,
    exercisesRegularly: '',
    sleepHours: '',
    stressLevel: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const calculateAge = (birthDate: string) => {
    if (!birthDate) return ''
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }

    return age > 0 ? `${age} anos` : ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validate basic fields
    if (!formData.name || !formData.email || !formData.password) {
      setError('Preencha os campos obrigatórios')
      return
    }

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem')
      return
    }

    // Validate password strength
    if (formData.password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres')
      return
    }

    setLoading(true)

    try {
      // Using BaaS authentication
      // const { signUp } = await import('@/lib/baas/auth-context')

      // For development, just redirect
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
      router.push('/dashboard')
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : 'Falha ao criar conta')
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Vamos começar!</h3>
              <p className="text-sm text-muted-foreground">
                Precisamos de algumas informações básicas para personalizar seu acompanhamento
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome completo *</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome completo"
                    value={formData.name}
                    onChange={(e) => updateFormData('name', e.target.value)}
                    className="pl-10 text-base"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    className="pl-10 text-base"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthDate">Data de nascimento *</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => updateFormData('birthDate', e.target.value)}
                    className="pl-10 text-base"
                    required
                    disabled={loading}
                  />
                </div>
                {formData.birthDate && (
                  <p className="text-sm text-muted-foreground">
                    Idade: {calculateAge(formData.birthDate)}
                  </p>
                )}
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Sobre sua saúde</h3>
              <p className="text-sm text-muted-foreground">
                Essas informações são essenciais para calcular seu Forgetting Score
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Contato de emergência *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="emergencyContact"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={formData.emergencyContact}
                    onChange={(e) => updateFormData('emergencyContact', e.target.value)}
                    className="pl-10 text-base"
                    required
                    disabled={loading}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Usado apenas em situações de emergência
                </p>
              </div>

              <div className="space-y-3">
                <Label>Você toma algum medicamento regularmente?</Label>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant={formData.takesBlackLabelMeds === false ? "default" : "outline"}
                    onClick={() => updateFormData('takesBlackLabelMeds', false)}
                    className="text-sm py-3"
                    disabled={loading}
                  >
                    Não
                  </Button>
                  <Button
                    type="button"
                    variant={formData.takesBlackLabelMeds === true ? "default" : "outline"}
                    onClick={() => updateFormData('takesBlackLabelMeds', true)}
                    className="text-sm py-3"
                    disabled={loading}
                  >
                    Sim
                  </Button>
                </div>
              </div>

              {formData.takesBlackLabelMeds && (
                <div className="space-y-2">
                  <Label htmlFor="medications">Quais medicamentos? *</Label>
                  <Input
                    id="medications"
                    placeholder="Ex: AAS 100mg, Omeprazol 20mg..."
                    value={formData.medications}
                    onChange={(e) => updateFormData('medications', e.target.value)}
                    className="text-base"
                    required
                    disabled={loading}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="diseases">Doenças ou condições diagnosticadas</Label>
                <Input
                  id="diseases"
                  placeholder="Ex: Hipertensão, Diabetes..."
                  value={formData.diseases}
                  onChange={(e) => updateFormData('diseases', e.target.value)}
                  className="text-base"
                  disabled={loading}
                />
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Seu estilo de vida</h3>
              <p className="text-sm text-muted-foreground">
                Ajude-nos a entender melhor seus hábitos diários
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-3">
                <Label>Prática exercícios físicos regularmente?</Label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    type="button"
                    variant={formData.exercisesRegularly === 'nao' ? "default" : "outline"}
                    onClick={() => updateFormData('exercisesRegularly', 'nao')}
                    className="text-sm py-3"
                    disabled={loading}
                  >
                    Não
                  </Button>
                  <Button
                    type="button"
                    variant={formData.exercisesRegularly === 'as_vezes' ? "default" : "outline"}
                    onClick={() => updateFormData('exercisesRegularly', 'as_vezes')}
                    className="text-sm py-3"
                    disabled={loading}
                  >
                    Às vezes
                  </Button>
                  <Button
                    type="button"
                    variant={formData.exercisesRegularly === 'sim' ? "default" : "outline"}
                    onClick={() => updateFormData('exercisesRegularly', 'sim')}
                    className="text-sm py-3"
                    disabled={loading}
                  >
                    Sim
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Horas de sono por noite (média)</Label>
                <div className="grid grid-cols-4 gap-2">
                  {['Menos 5h', '5-6h', '7-8h', 'Mais 8h'].map((option) => (
                    <Button
                      key={option}
                      type="button"
                      variant={formData.sleepHours === option ? "default" : "outline"}
                      onClick={() => updateFormData('sleepHours', option)}
                      className="text-xs py-3"
                      disabled={loading}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Seu nível de stress diário</Label>
                <div className="grid grid-cols-3 gap-2">
                  {['Baixo', 'Médio', 'Alto'].map((option) => (
                    <Button
                      key={option}
                      type="button"
                      variant={formData.stressLevel === option ? "default" : "outline"}
                      onClick={() => updateFormData('stressLevel', option)}
                      className="text-sm py-3"
                      disabled={loading}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Últimas informações</h3>
              <p className="text-sm text-muted-foreground">
                Crie sua senha e finalize o cadastro
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Senha *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => updateFormData('password', e.target.value)}
                    className="pl-10 text-base"
                    required
                    disabled={loading}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Mínimo 6 caracteres
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmar senha *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                    className="pl-10 text-base"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="familyHistory">Histórico familiar (opcional)</Label>
                <textarea
                  id="familyHistory"
                  placeholder="Ex: Avô materno com Alzheimer..."
                  value={formData.familyHistory}
                  onChange={(e) => updateFormData('familyHistory', e.target.value)}
                  className="w-full min-h-[80px] p-3 border rounded-md resize-none text-base"
                  disabled={loading}
                />
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>💡 Por que essas informações?</strong><br />
                  Elas nos ajudam a calcular seu Forgetting Score personalizado e fornecer recomendações mais precisas para manter sua memória saudável.
                </p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="space-y-4 text-center">
          {/* Logo */}
          <div className="flex justify-center">
            <Image
              src="/images/logo.png"
              alt="Memo Up"
              width={48}
              height={48}
              className="rounded"
            />
          </div>

          <div>
            <CardTitle className="text-2xl font-bold">Memo Up</CardTitle>
            <CardDescription>
              Cadastro simplificado - {currentStep} de 4 passos
            </CardDescription>
          </div>

          {/* Progress indicator */}
          <div className="flex justify-center space-x-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`w-2 h-2 rounded-full ${
                  step <= currentStep ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {renderStepContent()}
          </CardContent>

          <CardFooter className="flex flex-col space-y-4">
            <div className="flex w-full gap-2">
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={loading}
                  className="flex-1 text-base py-3"
                >
                  Anterior
                </Button>
              )}

              {currentStep < 4 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={loading}
                  className="flex-1 text-base py-3"
                >
                  Próximo
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="flex-1 text-base py-3"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Criando conta...
                    </>
                  ) : (
                    'Criar Minha Conta'
                  )}
                </Button>
              )}
            </div>

            {currentStep === 1 && (
              <>
                <div className="relative w-full">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                      Ou cadastre-se com
                    </span>
                  </div>
                </div>

                <Button variant="outline" type="button" className="w-full text-base py-3" disabled={loading}>
                  <img src="/google.png" alt="Google" className="h-5 w-5 mr-2" />
                  Continuar com Google
                </Button>
              </>
            )}

            <p className="text-center text-sm text-muted-foreground">
              Já tem uma conta?{' '}
              <Link
                href="/login"
                className="text-primary hover:underline font-medium"
              >
                Entrar
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}