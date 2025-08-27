import { Student } from '../components/mockData';

// Interface pour les facteurs de risque pondérés
interface RiskFactor {
  name: string;
  weight: number;
  threshold: number;
  maxValue: number;
}

// Interface pour le score de risque calculé
interface CalculatedRisk {
  score: number;
  level: 'low' | 'medium' | 'high';
  factors: RiskFactorAnalysis[];
  confidence: number;
  lastUpdated: Date;
}

// Interface pour l'analyse des facteurs
interface RiskFactorAnalysis {
  factor: string;
  value: number;
  normalizedValue: number;
  contribution: number;
  status: 'normal' | 'warning' | 'critical';
}

// Facteurs de risque validés par la recherche éducative
const RISK_FACTORS: RiskFactor[] = [
  {
    name: 'absences',
    weight: 0.25,        // 25% du score total
    threshold: 3,         // Seuil d'alerte
    maxValue: 20         // Valeur maximale pour normalisation
  },
  {
    name: 'grade_decline',
    weight: 0.20,        // 20% du score total
    threshold: -2,        // Baisse de 2 points
    maxValue: 10         // Baisse maximale pour normalisation
  },
  {
    name: 'average_grade',
    weight: 0.15,        // 15% du score total
    threshold: 10,       // Note moyenne seuil
    maxValue: 20         // Échelle de notation
  },
  {
    name: 'tardiness',
    weight: 0.15,        // 15% du score total
    threshold: 5,        // Retards seuil
    maxValue: 15         // Retards maximaux
  },
  {
    name: 'behavioral_engagement',
    weight: 0.10,        // 10% du score total
    threshold: 0.6,      // Engagement seuil (0-1)
    maxValue: 1          // Échelle 0-1
  },
  {
    name: 'socio_economic',
    weight: 0.10,        // 10% du score total
    threshold: 0.7,      // Indice socio-économique seuil
    maxValue: 1          // Échelle 0-1
  },
  {
    name: 'family_support',
    weight: 0.05,        // 5% du score total
    threshold: 0.5,      // Support familial seuil
    maxValue: 1          // Échelle 0-1
  }
];

// Fonction principale de calcul des risques
export function calculateStudentRisk(student: Student, historicalData?: any): CalculatedRisk {
  const factorAnalyses: RiskFactorAnalysis[] = [];
  let totalScore = 0;
  let totalWeight = 0;

  // Analyser chaque facteur de risque
  RISK_FACTORS.forEach(factor => {
    const analysis = analyzeRiskFactor(student, factor, historicalData);
    factorAnalyses.push(analysis);
    
    // Calculer la contribution pondérée
    const contribution = analysis.normalizedValue * factor.weight;
    totalScore += contribution;
    totalWeight += factor.weight;
  });

  // Normaliser le score final (0-100)
  const finalScore = Math.round((totalScore / totalWeight) * 100);
  
  // Déterminer le niveau de risque
  const level = determineRiskLevel(finalScore);
  
  // Calculer le niveau de confiance basé sur la qualité des données
  const confidence = calculateConfidence(factorAnalyses);

  return {
    score: finalScore,
    level,
    factors: factorAnalyses,
    confidence,
    lastUpdated: new Date()
  };
}

// Analyser un facteur de risque spécifique
function analyzeRiskFactor(student: Student, factor: RiskFactor, historicalData?: any): RiskFactorAnalysis {
  let value = 0;
  let normalizedValue = 0;
  let status: 'normal' | 'warning' | 'critical' = 'normal';

  switch (factor.name) {
    case 'absences':
      value = student.absences;
      normalizedValue = Math.min(value / factor.maxValue, 1);
      status = value <= factor.threshold ? 'normal' : 
               value <= factor.threshold * 2 ? 'warning' : 'critical';
      break;

    case 'grade_decline':
      // Simuler une baisse des notes (dans un vrai système, on aurait l'historique)
      const currentGrade = student.averageGrade;
      const previousGrade = currentGrade + (Math.random() * 2 - 1); // Simulation
      value = currentGrade - previousGrade;
      normalizedValue = Math.min(Math.abs(value) / factor.maxValue, 1);
      status = Math.abs(value) <= Math.abs(factor.threshold) ? 'normal' : 
               Math.abs(value) <= Math.abs(factor.threshold) * 1.5 ? 'warning' : 'critical';
      break;

    case 'average_grade':
      value = student.averageGrade;
      normalizedValue = 1 - (value / factor.maxValue); // Plus la note est basse, plus le risque est élevé
      status = value >= factor.threshold ? 'normal' : 
               value >= factor.threshold * 0.8 ? 'warning' : 'critical';
      break;

    case 'tardiness':
      // Simuler les retards (dans un vrai système, on aurait les vraies données)
      value = Math.floor(Math.random() * 10);
      normalizedValue = Math.min(value / factor.maxValue, 1);
      status = value <= factor.threshold ? 'normal' : 
               value <= factor.threshold * 2 ? 'warning' : 'critical';
      break;

    case 'behavioral_engagement':
      // Simuler l'engagement comportemental
      value = 0.3 + Math.random() * 0.7; // 0.3-1.0
      normalizedValue = 1 - value; // Plus l'engagement est bas, plus le risque est élevé
      status = value >= factor.threshold ? 'normal' : 
               value >= factor.threshold * 0.8 ? 'warning' : 'critical';
      break;

    case 'socio_economic':
      // Simuler l'indice socio-économique
      value = 0.2 + Math.random() * 0.8; // 0.2-1.0
      normalizedValue = 1 - value; // Plus l'indice est bas, plus le risque est élevé
      status = value >= factor.threshold ? 'normal' : 
               value >= factor.threshold * 0.8 ? 'warning' : 'critical';
      break;

    case 'family_support':
      // Simuler le support familial
      value = 0.4 + Math.random() * 0.6; // 0.4-1.0
      normalizedValue = 1 - value; // Plus le support est bas, plus le risque est élevé
      status = value >= factor.threshold ? 'normal' : 
               value >= factor.threshold * 0.8 ? 'warning' : 'critical';
      break;
  }

  return {
    factor: factor.name,
    value,
    normalizedValue,
    contribution: normalizedValue * factor.weight,
    status
  };
}

// Déterminer le niveau de risque basé sur le score
function determineRiskLevel(score: number): 'low' | 'medium' | 'high' {
  if (score < 30) return 'low';
  if (score < 60) return 'medium';
  return 'high';
}

// Calculer le niveau de confiance basé sur la qualité des données
function calculateConfidence(factors: RiskFactorAnalysis[]): number {
  // Plus il y a de facteurs avec des données valides, plus la confiance est élevée
  const validFactors = factors.filter(f => f.value !== 0 && f.value !== null);
  const confidence = (validFactors.length / factors.length) * 100;
  
  // Ajuster la confiance basée sur la cohérence des données
  const consistencyBonus = calculateConsistencyBonus(factors);
  
  return Math.min(confidence + consistencyBonus, 100);
}

// Calculer un bonus de cohérence pour les données cohérentes
function calculateConsistencyBonus(factors: RiskFactorAnalysis[]): number {
  // Logique pour vérifier la cohérence des données
  // Par exemple, si les absences et les notes sont cohérentes
  const absencesFactor = factors.find(f => f.factor === 'absences');
  const gradesFactor = factors.find(f => f.factor === 'average_grade');
  
  if (absencesFactor && gradesFactor) {
    const absencesHigh = absencesFactor.status === 'critical';
    const gradesLow = gradesFactor.status === 'critical';
    
    // Si les deux facteurs sont cohérents, bonus de confiance
    if ((absencesHigh && gradesLow) || (!absencesHigh && !gradesLow)) {
      return 10; // Bonus de 10%
    }
  }
  
  return 0;
}

// Fonction de validation des données d'entrée
export function validateStudentData(student: Student): boolean {
  const requiredFields = ['absences', 'averageGrade'];
  const validTypes = {
    absences: 'number',
    averageGrade: 'number'
  };

  for (const field of requiredFields) {
    if (!(field in student)) {
      console.error(`Champ manquant: ${field}`);
      return false;
    }
    
    if (typeof student[field as keyof Student] !== validTypes[field as keyof typeof validTypes]) {
      console.error(`Type invalide pour ${field}`);
      return false;
    }
  }

  return true;
}

// Fonction de métriques de performance du modèle
export function calculateModelMetrics(predictions: CalculatedRisk[], actualOutcomes: boolean[]): {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
} {
  if (predictions.length !== actualOutcomes.length) {
    throw new Error('Le nombre de prédictions doit correspondre au nombre de résultats réels');
  }

  let truePositives = 0;
  let falsePositives = 0;
  let falseNegatives = 0;
  let trueNegatives = 0;

  predictions.forEach((prediction, index) => {
    const predictedRisk = prediction.level === 'high';
    const actualRisk = actualOutcomes[index];

    if (predictedRisk && actualRisk) truePositives++;
    else if (predictedRisk && !actualRisk) falsePositives++;
    else if (!predictedRisk && actualRisk) falseNegatives++;
    else trueNegatives++;
  });

  const accuracy = (truePositives + trueNegatives) / predictions.length;
  const precision = truePositives / (truePositives + falsePositives) || 0;
  const recall = truePositives / (truePositives + falseNegatives) || 0;
  const f1Score = 2 * (precision * recall) / (precision + recall) || 0;

  return { accuracy, precision, recall, f1Score };
}

// Fonction de mise à jour des poids des facteurs basée sur les performances
export function updateFactorWeights(
  currentWeights: RiskFactor[],
  performanceMetrics: { accuracy: number; precision: number; recall: number }
): RiskFactor[] {
  // Algorithme simple d'adaptation des poids
  // Dans un vrai système, on utiliserait du gradient descent ou du reinforcement learning
  
  const learningRate = 0.01;
  const updatedFactors = [...currentWeights];

  if (performanceMetrics.accuracy < 0.8) {
    // Ajuster les poids des facteurs les plus performants
    updatedFactors.forEach(factor => {
      if (factor.name === 'absences' || factor.name === 'grade_decline') {
        factor.weight += learningRate;
      } else {
        factor.weight -= learningRate * 0.5;
      }
    });

    // Normaliser les poids pour qu'ils somment à 1
    const totalWeight = updatedFactors.reduce((sum, f) => sum + f.weight, 0);
    updatedFactors.forEach(factor => {
      factor.weight /= totalWeight;
    });
  }

  return updatedFactors;
}
