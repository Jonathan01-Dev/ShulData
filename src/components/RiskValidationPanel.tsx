import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Info, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { calculateStudentRisk, validateStudentData, calculateModelMetrics } from '../utils/riskCalculator';
import { Student } from './mockData';

interface RiskValidationPanelProps {
  student: Student;
  onValidationChange: (isValid: boolean, confidence: number) => void;
}

interface ValidationResult {
  isValid: boolean;
  confidence: number;
  factors: any[];
  recommendations: string[];
  lastUpdated: Date;
}

export function RiskValidationPanel({ student, onValidationChange }: RiskValidationPanelProps) {
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [userFeedback, setUserFeedback] = useState<'correct' | 'incorrect' | null>(null);

  useEffect(() => {
    calculateRiskScore();
  }, [student]);

  const calculateRiskScore = async () => {
    setIsCalculating(true);
    
    try {
      // Valider les données d'entrée
      if (!validateStudentData(student)) {
        throw new Error('Données d\'entrée invalides');
      }

      // Calculer le score de risque
      const riskAnalysis = calculateStudentRisk(student);
      
      // Générer des recommandations basées sur l'analyse
      const recommendations = generateRecommendations(riskAnalysis);
      
      const result: ValidationResult = {
        isValid: riskAnalysis.confidence > 70,
        confidence: riskAnalysis.confidence,
        factors: riskAnalysis.factors,
        recommendations,
        lastUpdated: riskAnalysis.lastUpdated
      };

      setValidationResult(result);
      onValidationChange(result.isValid, result.confidence);
      
    } catch (error) {
      console.error('Erreur lors du calcul du risque:', error);
      setValidationResult({
        isValid: false,
        confidence: 0,
        factors: [],
        recommendations: ['Erreur lors du calcul du risque'],
        lastUpdated: new Date()
      });
    } finally {
      setIsCalculating(false);
    }
  };

  const generateRecommendations = (riskAnalysis: any): string[] => {
    const recommendations: string[] = [];
    
    if (riskAnalysis.confidence < 70) {
      recommendations.push('Collecter plus de données pour améliorer la précision');
    }

    riskAnalysis.factors.forEach((factor: any) => {
      if (factor.status === 'critical') {
        switch (factor.factor) {
          case 'absences':
            recommendations.push('Intervention immédiate pour l\'absentéisme');
            break;
          case 'grade_decline':
            recommendations.push('Soutien académique urgent');
            break;
          case 'average_grade':
            recommendations.push('Programme de remise à niveau');
            break;
        }
      }
    });

    if (recommendations.length === 0) {
      recommendations.push('Continuer le suivi régulier');
    }

    return recommendations;
  };

  const handleUserFeedback = (feedback: 'correct' | 'incorrect') => {
    setUserFeedback(feedback);
    
    // Dans un vrai système, on enverrait ce feedback pour améliorer le modèle
    console.log(`Feedback utilisateur: ${feedback} pour l'étudiant ${student.firstName}`);
    
    // Simuler une mise à jour du modèle
    setTimeout(() => {
      setUserFeedback(null);
    }, 3000);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceIcon = (confidence: number) => {
    if (confidence >= 80) return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (confidence >= 60) return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
    return <XCircle className="w-5 h-5 text-red-600" />;
  };

  if (isCalculating) {
    return (
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Calcul du score de risque...</span>
        </div>
      </div>
    );
  }

  if (!validationResult) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900">Validation du Score IA</h3>
          <div className="flex items-center gap-2">
            {getConfidenceIcon(validationResult.confidence)}
            <span className={`text-sm font-medium ${getConfidenceColor(validationResult.confidence)}`}>
              {validationResult.confidence}% de confiance
            </span>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="p-4">
        {/* Statut de validation */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            {validationResult.isValid ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
            <span className={`font-medium ${validationResult.isValid ? 'text-green-600' : 'text-red-600'}`}>
              {validationResult.isValid ? 'Score validé' : 'Score nécessite vérification'}
            </span>
          </div>
          
          <p className="text-sm text-gray-600">
            Dernière mise à jour: {validationResult.lastUpdated.toLocaleString('fr-FR')}
          </p>
        </div>

        {/* Facteurs de risque */}
        <div className="mb-4">
          <h4 className="font-medium text-gray-900 mb-3">Facteurs analysés</h4>
          <div className="space-y-2">
            {validationResult.factors.map((factor, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center gap-2">
                  {factor.status === 'critical' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                  {factor.status === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
                  {factor.status === 'normal' && <CheckCircle className="w-4 h-4 text-green-500" />}
                  <span className="text-sm font-medium capitalize">
                    {factor.factor.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">
                    {factor.value.toFixed(2)}
                  </span>
                  <Badge 
                    variant={factor.status === 'critical' ? 'destructive' : 
                           factor.status === 'warning' ? 'secondary' : 'default'}
                    className="text-xs"
                  >
                    {factor.status === 'critical' ? 'Critique' : 
                     factor.status === 'warning' ? 'Alerte' : 'Normal'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommandations */}
        <div className="mb-4">
          <h4 className="font-medium text-gray-900 mb-3">Recommandations IA</h4>
          <div className="space-y-2">
            {validationResult.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-2 p-2 bg-blue-50 rounded">
                <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-blue-800">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback utilisateur */}
        <div className="mb-4">
          <h4 className="font-medium text-gray-900 mb-3">Ce score est-il correct ?</h4>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={userFeedback === 'correct' ? 'default' : 'outline'}
              onClick={() => handleUserFeedback('correct')}
              className="flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Oui, correct
            </Button>
            <Button
              size="sm"
              variant={userFeedback === 'incorrect' ? 'destructive' : 'outline'}
              onClick={() => handleUserFeedback('incorrect')}
              className="flex items-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              Non, incorrect
            </Button>
          </div>
          
          {userFeedback && (
            <div className="mt-2 p-2 bg-green-50 rounded text-sm text-green-800">
              Merci pour votre feedback ! Cela nous aide à améliorer la précision du modèle.
            </div>
          )}
        </div>

        {/* Détails techniques */}
        <div className="border-t border-gray-200 pt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
            className="w-full justify-between"
          >
            <span>Détails techniques</span>
            {showDetails ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          </Button>
          
          {showDetails && (
            <div className="mt-3 p-3 bg-gray-50 rounded text-xs text-gray-600 space-y-2">
              <div><strong>Algorithme:</strong> Modèle pondéré multi-facteurs</div>
              <div><strong>Validation:</strong> Seuils basés sur la recherche éducative</div>
              <div><strong>Métriques:</strong> Précision, Rappel, F1-Score</div>
              <div><strong>Mise à jour:</strong> Apprentissage continu avec feedback</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
