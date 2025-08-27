import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Target, AlertTriangle, CheckCircle, BarChart3, Activity, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { calculateModelMetrics } from '../../utils/riskCalculator';

interface ModelPerformance {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  totalPredictions: number;
  lastUpdated: Date;
  trend: 'improving' | 'stable' | 'declining';
}

interface PerformanceMetric {
  name: string;
  value: number;
  target: number;
  status: 'excellent' | 'good' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
}

export function ModelPerformanceDashboard() {
  const [performance, setPerformance] = useState<ModelPerformance | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter'>('month');

  useEffect(() => {
    loadPerformanceData();
  }, [selectedPeriod]);

  const loadPerformanceData = async () => {
    setIsLoading(true);
    
    // Simuler le chargement des données de performance
    setTimeout(() => {
      const mockPerformance: ModelPerformance = {
        accuracy: 87.3,
        precision: 82.1,
        recall: 89.5,
        f1Score: 85.6,
        totalPredictions: 1247,
        lastUpdated: new Date(),
        trend: 'improving'
      };
      
      setPerformance(mockPerformance);
      setIsLoading(false);
    }, 1000);
  };

  const getMetricStatus = (value: number, target: number): 'excellent' | 'good' | 'warning' | 'critical' => {
    const percentage = (value / target) * 100;
    if (percentage >= 95) return 'excellent';
    if (percentage >= 85) return 'good';
    if (percentage >= 70) return 'warning';
    return 'critical';
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Chargement des performances...</span>
        </div>
      </div>
    );
  }

  if (!performance) {
    return (
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <div className="text-center text-gray-500">
          Aucune donnée de performance disponible
        </div>
      </div>
    );
  }

  const metrics: PerformanceMetric[] = [
    {
      name: 'Précision',
      value: performance.accuracy,
      target: 90,
      status: getMetricStatus(performance.accuracy, 90),
      trend: 'up'
    },
    {
      name: 'Rappel',
      value: performance.recall,
      target: 85,
      status: getMetricStatus(performance.recall, 85),
      trend: 'up'
    },
    {
      name: 'F1-Score',
      value: performance.f1Score,
      target: 87,
      status: getMetricStatus(performance.f1Score, 87),
      trend: 'up'
    },
    {
      name: 'Exactitude',
      value: performance.precision,
      target: 80,
      status: getMetricStatus(performance.precision, 80),
      trend: 'stable'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Performance du Modèle IA</h2>
            <p className="text-sm text-gray-600">
              Surveillance des métriques de détection des risques de décrochage
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              variant={performance.trend === 'improving' ? 'default' : 
                     performance.trend === 'stable' ? 'secondary' : 'destructive'}
              className="flex items-center gap-1"
            >
              {performance.trend === 'improving' && <TrendingUp className="w-4 h-4" />}
              {performance.trend === 'declining' && <TrendingDown className="w-4 h-4" />}
              {performance.trend === 'stable' && <Activity className="w-4 h-4" />}
              {performance.trend === 'improving' ? 'Amélioration' : 
               performance.trend === 'stable' ? 'Stable' : 'Déclin'}
            </Badge>
            <span className="text-sm text-gray-500">
              Dernière mise à jour: {performance.lastUpdated.toLocaleString('fr-FR')}
            </span>
          </div>
        </div>

        {/* Sélecteur de période */}
        <div className="flex gap-2 mb-6">
          {(['week', 'month', 'quarter'] as const).map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod(period)}
            >
              {period === 'week' ? 'Semaine' : 
               period === 'month' ? 'Mois' : 'Trimestre'}
            </Button>
          ))}
        </div>

        {/* Métriques principales */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">{metric.name}</span>
                {getTrendIcon(metric.trend)}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">
                  {metric.value.toFixed(1)}%
                </span>
                <span className="text-sm text-gray-500">/ {metric.target}%</span>
              </div>
              <div className="mt-2">
                <Badge className={getStatusColor(metric.status)}>
                  {metric.status === 'excellent' ? 'Excellent' :
                   metric.status === 'good' ? 'Bon' :
                   metric.status === 'warning' ? 'Attention' : 'Critique'}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {/* Statistiques globales */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Prédictions Totales</span>
            </div>
            <p className="text-2xl font-bold text-blue-900">{performance.totalPredictions}</p>
            <p className="text-sm text-blue-700">Analyses effectuées</p>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">Taux de Succès</span>
            </div>
            <p className="text-2xl font-bold text-green-900">
              {((performance.accuracy + performance.recall) / 2).toFixed(1)}%
            </p>
            <p className="text-sm text-green-700">Moyenne précision/rappel</p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">Efficacité</span>
            </div>
            <p className="text-2xl font-bold text-purple-900">{performance.f1Score.toFixed(1)}%</p>
            <p className="text-sm text-purple-700">Score F1 optimal</p>
          </div>
        </div>
      </div>

      {/* Graphiques et tendances */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Tendances et Évolution</h3>
        
        <div className="space-y-4">
          {/* Simulation de graphique */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-gray-700">Évolution de la Précision</span>
              <span className="text-sm text-gray-500">30 derniers jours</span>
            </div>
            <div className="h-32 bg-white rounded border flex items-end justify-around p-2">
              {Array.from({ length: 30 }, (_, i) => {
                const height = 60 + Math.random() * 40; // Simulation de données
                return (
                  <div
                    key={i}
                    className="w-2 bg-blue-500 rounded-t"
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Il y a 30j</span>
              <span>Aujourd'hui</span>
            </div>
          </div>

          {/* Alertes et recommandations */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Alertes et Recommandations</h4>
            
            <div className="space-y-2">
              <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-yellow-800">
                    Précision en baisse sur les élèves de 3ème
                  </p>
                  <p className="text-xs text-yellow-700 mt-1">
                    Recommandation: Recalibrer le modèle avec les données récentes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-green-800">
                    Amélioration de la détection des absences
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    Le modèle a appris des patterns plus précis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Actions sur le Modèle</h3>
        
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Recalibrer le Modèle
          </Button>
          
          <Button variant="outline" className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Tester sur Nouvelles Données
          </Button>
          
          <Button variant="outline" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Optimiser les Poids
          </Button>
          
          <Button variant="outline" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Mettre à Jour l'Algorithme
          </Button>
        </div>
      </div>
    </div>
  );
}
