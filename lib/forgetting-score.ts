// lib/forgetting-score.ts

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

interface UserProfile {
  age: number
  familyHistory: string
  takesMedication: boolean
  hasDiseases: boolean
  diseases: string
  lifestyle: string
  exerciseFrequency: string
  diet: string
  education: string
  cognitiveConcerns: string
}

export function calculateForgettingScore(checkInData: CheckInData, userProfile?: UserProfile): number {
  let score = 0
  const totalQuestions = Object.keys(questions).length
  const maxScore = 100

  // Fatores de Sono (25% do peso)
  const sleepScore = calculateSleepScore(checkInData)
  score += sleepScore * 0.25

  // Fatores de Alimentação (20% do peso)
  const nutritionScore = calculateNutritionScore(checkInData)
  score += nutritionScore * 0.20

  // Fatores de Atividade Física (20% do peso)
  const exerciseScore = calculateExerciseScore(checkInData)
  score += exerciseScore * 0.20

  // Fatores de Bem-estar Mental (15% do peso)
  const mentalScore = calculateMentalScore(checkInData)
  score += mentalScore * 0.15

  // Fatores de Hábitos Cognitivos (10% do peso)
  const cognitiveScore = calculateCognitiveScore(checkInData)
  score += cognitiveScore * 0.10

  // Fatores do Perfil do Usuário (10% do peso) - se disponível
  if (userProfile) {
    const profileScore = calculateProfileScore(userProfile)
    score += profileScore * 0.10
  }

  // Garantir que o score esteja entre 0 e 100
  score = Math.max(0, Math.min(100, score))

  return Math.round(score)
}

function calculateSleepScore(data: CheckInData): number {
  let score = 0

  // Qualidade do sono (0-10)
  score += (data.sleepQuality / 10) * 60

  // Horas de sono
  if (data.sleepHours >= 7 && data.sleepHours <= 9) {
    score += 40
  } else if (data.sleepHours >= 6 && data.sleepHours <= 10) {
    score += 25
  } else {
    score += 10
  }

  return score
}

function calculateNutritionScore(data: CheckInData): number {
  let score = 0
  const meals = [data.breakfast, data.lunch, data.dinner].filter(Boolean).length
  const hasSnacks = data.snacks

  // Refeições principais
  score += (meals / 3) * 70

  // Lanches saudáveis
  if (hasSnacks) {
    score += 30
  }

  return score
}

function calculateExerciseScore(data: CheckInData): number {
  let score = 0

  if (data.exercise) {
    // Fez exercício
    score += 40

    // Duração do exercício
    if (data.exerciseMinutes >= 30) {
      score += 60
    } else if (data.exerciseMinutes >= 15) {
      score += 40
    } else {
      score += 20
    }
  } else {
    score += 10
  }

  return score
}

function calculateMentalScore(data: CheckInData): number {
  let score = 0

  // Nível de estresse (inverte a escala)
  score += ((10 - data.stressLevel) / 10) * 40

  // Humor
  score += (data.mood / 10) * 30

  // Energia
  score += (data.energy / 10) * 20

  // Meditação
  if (data.meditation) {
    score += 10
  }

  return score
}

function calculateCognitiveScore(data: CheckInData): number {
  let score = 0

  // Tempo de tela (inverte a escala - menos tela é melhor)
  const screenTimeScore = Math.max(0, 100 - (data.screenTime * 10))
  score += screenTimeScore * 0.4

  // Interação social
  score += (data.socialInteraction / 10) * 30

  // Aprendizado
  if (data.learning) {
    score += 30
    if (data.learningMinutes >= 30) {
      score += 40
    } else {
      score += 20
    }
  } else {
    score += 10
  }

  return score
}

function calculateProfileScore(profile: UserProfile): number {
  let score = 100 // Começar com score máximo

  // Fator etário
  if (profile.age > 65) {
    score -= 20
  } else if (profile.age > 50) {
    score -= 10
  } else if (profile.age < 30) {
    score -= 5
  }

  // Histórico familiar
  if (profile.familyHistory && profile.familyHistory.toLowerCase().includes('alzheimer')) {
    score -= 25
  } else if (profile.familyHistory && (
    profile.familyHistory.toLowerCase().includes('demência') ||
    profile.familyHistory.toLowerCase().includes('parkinson') ||
    profile.familyHistory.toLowerCase().includes('neurológic')
  )) {
    score -= 15
  }

  // Medicações
  if (profile.takesMedication) {
    score -= 10
  }

  // Doenças
  if (profile.hasDiseases) {
    if (profile.diseases.toLowerCase().includes('diabetes')) {
      score -= 10
    }
    if (profile.diseases.toLowerCase().includes('hipertensão')) {
      score -= 8
    }
    if (profile.diseases.toLowerCase().includes('depressão') || profile.diseases.toLowerCase().includes('ansiedade')) {
      score -= 12
    }
    // Outras doenças podem afetar
    score -= 5
  }

  // Estilo de vida
  switch (profile.lifestyle) {
    case 'very':
      score += 10
      break
    case 'moderately':
      score += 5
      break
    case 'lightly':
      score -= 5
      break
    case 'sedentary':
      score -= 15
      break
  }

  // Frequência de exercícios
  switch (profile.exerciseFrequency) {
    case 'daily':
      score += 10
      break
    case 'regularly':
      score += 5
      break
    case 'sometimes':
      score -= 5
      break
    case 'rarely':
      score -= 10
      break
    case 'never':
      score -= 20
      break
  }

  // Alimentação
  switch (profile.diet) {
    case 'strict':
      score += 10
      break
    case 'healthy':
      score += 5
      break
    case 'mixed':
      score -= 5
      break
    case 'unhealthy':
      score -= 15
      break
  }

  // Escolaridade (educação protege contra declínio cognitivo)
  switch (profile.education) {
    case 'pos':
      score += 10
      break
    case 'superior':
      score += 5
      break
    case 'medio':
      score -= 5
      break
    case 'fundamental':
      score -= 10
      break
  }

  // Preocupações cognitivas
  if (profile.cognitiveConcerns && profile.cognitiveConcerns.trim().length > 0) {
    score -= 10
  }

  return Math.max(0, Math.min(100, score))
}

// Função auxiliar para interpretar o score
export function getScoreInterpretation(score: number): {
  level: 'excellent' | 'good' | 'moderate' | 'concerning' | 'critical'
  message: string
  color: string
} {
  if (score >= 80) {
    return {
      level: 'excellent',
      message: 'Excelente! Seu risco de esquecimento está muito baixo.',
      color: 'text-green-600'
    }
  } else if (score >= 60) {
    return {
      level: 'good',
      message: 'Bom! Continue com seus hábitos positivos.',
      color: 'text-blue-600'
    }
  } else if (score >= 40) {
    return {
      level: 'moderate',
      message: 'Moderado. Há oportunidades para melhorar.',
      color: 'text-yellow-600'
    }
  } else if (score >= 20) {
    return {
      level: 'concerning',
      message: 'Preocupante. Considere mudanças significativas.',
      color: 'text-orange-600'
    }
  } else {
    return {
      level: 'critical',
      message: 'Crítico. Busque ajuda profissional imediatamente.',
      color: 'text-red-600'
    }
  }
}