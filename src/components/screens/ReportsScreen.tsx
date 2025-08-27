import React, { useState } from 'react';
import { ArrowLeft, Download, Calendar, TrendingUp, TrendingDown, Users, AlertTriangle, FileText, Filter, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';

interface ReportsScreenProps {
  onBack: () => void;
  userRole: 'director' | 'ministry';
}

export function ReportsScreen({ onBack, userRole }: ReportsScreenProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const directorReports = [
    {
      id: 'gender-analysis',
      title: 'Analyse comparative Filles/Garçons',
      description: 'Comparaison détaillée des performances par genre',
      lastGenerated: new Date(2025, 0, 20),
      type: 'analysis',
      status: 'ready',
      insights: [
        'Les filles ont 0.8 points de moyenne supérieure',
        'Taux d\'absentéisme similaire (4.2% vs 4.8%)',
        'Écart plus marqué en sciences (-1.2 points)',
        'Meilleure assiduité féminine en mathématiques'
      ]
    },
    {
      id: 'risk-evolution',
      title: 'Évolution des élèves à risque',
      description: 'Suivi mensuel des profils de décrochage',
      lastGenerated: new Date(2025, 0, 19),
      type: 'monitoring',
      status: 'ready',
      insights: [
        'Diminution de 8% des élèves à risque élevé',
        '15 nouveaux profils détectés ce mois',
        'Efficacité des interventions : 73%',
        'Zone prioritaire : 3ème A et 2nde B'
      ]
    },
    {
      id: 'classroom-performance',
      title: 'Performance par classe',
      description: 'Analyse des résultats et assiduité par salle',
      lastGenerated: new Date(2025, 0, 18),
      type: 'performance',
      status: 'ready',
      insights: [
        'Meilleure classe : 1ère C (moyenne 14.2)',
        'Classe nécessitant soutien : 3ème A',
        'Taux de présence global : 91.3%',
        'Progression notable en 2nde B (+1.1 points)'
      ]
    }
  ];

  const ministryReports = [
    {
      id: 'national-gender-gap',
      title: 'Écarts de genre nationaux',
      description: 'Analyse des disparités éducatives par région',
      lastGenerated: new Date(2025, 0, 21),
      type: 'national',
      status: 'ready',
      insights: [
        'Écart national : +0.6 points en faveur des filles',
        'Régions performantes : Dakar, Thiès',
        'Zones critiques : Kaolack, Tambacounda',
        'Amélioration de 12% en zone rurale'
      ]
    },
    {
      id: 'scholarship-impact',
      title: 'Impact des bourses féminines',
      description: 'Évaluation de l\'efficacité des programmes de soutien',
      lastGenerated: new Date(2025, 0, 20),
      type: 'evaluation',
      status: 'ready',
      insights: [
        '2,340 bourses attribuées cette année',
        'Taux de rétention : 94.2%',
        'ROI estimé : 3.8x sur 5 ans',
        'Satisfaction bénéficiaires : 89%'
      ]
    },
    {
      id: 'critical-zones',
      title: 'Cartographie des zones critiques',
      description: 'Identification et priorisation des interventions',
      lastGenerated: new Date(2025, 0, 19),
      type: 'mapping',
      status: 'ready',
      insights: [
        '12 zones critiques identifiées',
        'Budget nécessaire : 2.4M FCFA',
        'Impact potentiel : 4,850 élèves',
        'Priorité absolue : 3 zones urbaines'
      ]
    }
  ];

  const reports = userRole === 'director' ? directorReports : ministryReports;

  const generateReport = (reportId: string) => {
    alert(`Génération du rapport ${reportId} en cours...`);
  };

  const downloadReport = (reportId: string) => {
    alert(`Téléchargement du rapport ${reportId}...`);
  };

  const getStatusBadge = (status: string) => {
    const config = {
      ready: { label: 'Prêt', color: 'bg-green-100 text-green-800' },
      generating: { label: 'En cours', color: 'bg-blue-100 text-blue-800' },
      error: { label: 'Erreur', color: 'bg-red-100 text-red-800' }
    };
    return config[status as keyof typeof config] || config.ready;
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      analysis: TrendingUp,
      monitoring: AlertTriangle,
      performance: Users,
      national: TrendingUp,
      evaluation: FileText,
      mapping: Eye
    };
    return icons[type as keyof typeof icons] || FileText;
  };

  if (selectedReport) {
    const report = reports.find(r => r.id === selectedReport);
    if (!report) return null;

    return (
      <div className="pb-20 min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white px-4 py-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setSelectedReport(null)}
              className="p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="font-bold text-gray-900">{report.title}</h1>
              <p className="text-sm text-gray-600">{report.description}</p>
            </div>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => downloadReport(report.id)}
            >
              <Download className="w-4 h-4 mr-1" />
              Exporter
            </Button>
          </div>
        </div>

        <div className="p-4">
          {/* Report Content */}
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
              <TabsTrigger value="details">Détails</TabsTrigger>
              <TabsTrigger value="recommendations">Recommandations</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              {/* Key Insights */}
              <div className="bg-white rounded-lg p-6">
                <h2 className="font-medium text-gray-900 mb-4">Points clés</h2>
                <div className="space-y-3">
                  {report.insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-blue-900">{insight}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Charts Simulation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-6">
                  <h3 className="font-medium text-gray-900 mb-4">Évolution mensuelle</h3>
                  <div className="h-40 bg-gradient-to-t from-purple-100 to-blue-100 rounded flex items-end justify-center">
                    <p className="text-gray-600 text-sm">Graphique interactif</p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-6">
                  <h3 className="font-medium text-gray-900 mb-4">Répartition par catégorie</h3>
                  <div className="h-40 bg-gradient-to-br from-green-100 to-yellow-100 rounded flex items-center justify-center">
                    <p className="text-gray-600 text-sm">Graphique circulaire</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="details" className="space-y-4">
              {/* Detailed Metrics */}
              <div className="bg-white rounded-lg p-6">
                <h2 className="font-medium text-gray-900 mb-4">Métriques détaillées</h2>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Performance académique</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Moyenne générale filles</span>
                        <span className="font-medium">13.2/20</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Moyenne générale garçons</span>
                        <span className="font-medium">12.4/20</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Écart de performance</span>
                        <span className="font-medium text-green-600">+0.8 points</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Assiduité</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Taux présence filles</span>
                        <span className="font-medium">94.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Taux présence garçons</span>
                        <span className="font-medium">91.8%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Différence</span>
                        <span className="font-medium text-green-600">+2.4%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trends */}
              <div className="bg-white rounded-lg p-6">
                <h2 className="font-medium text-gray-900 mb-4">Tendances</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">Amélioration continue</p>
                        <p className="text-sm text-green-700">Performance féminine en progression</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-green-600">+12%</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="font-medium text-orange-900">Zone d'attention</p>
                        <p className="text-sm text-orange-700">Écart sciences à surveiller</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-orange-600">-1.2pts</span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="recommendations" className="space-y-4">
              {/* Action Plan */}
              <div className="bg-white rounded-lg p-6">
                <h2 className="font-medium text-gray-900 mb-4">Plan d'action recommandé</h2>
                
                <div className="space-y-4">
                  <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-red-100 text-red-800">Priorité haute</Badge>
                      <h3 className="font-medium text-red-900">Renforcement sciences physiques</h3>
                    </div>
                    <p className="text-sm text-red-800 mb-3">
                      Mettre en place un programme de soutien spécifique pour réduire l'écart en sciences.
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-red-600 hover:bg-red-700">
                        Planifier intervention
                      </Button>
                      <Button size="sm" variant="outline">
                        Voir détails
                      </Button>
                    </div>
                  </div>

                  <div className="border border-yellow-200 rounded-lg p-4 bg-yellow-50">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-yellow-100 text-yellow-800">Priorité moyenne</Badge>
                      <h3 className="font-medium text-yellow-900">Consolidation acquis</h3>
                    </div>
                    <p className="text-sm text-yellow-800 mb-3">
                      Maintenir les bonnes performances en mathématiques et français.
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Programmer suivi
                      </Button>
                    </div>
                  </div>

                  <div className="border border-green-200 rounded-lg p-4 bg-green-50">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-green-100 text-green-800">Bonne pratique</Badge>
                      <h3 className="font-medium text-green-900">Modèle d'assiduité</h3>
                    </div>
                    <p className="text-sm text-green-800 mb-3">
                      Capitaliser sur les bonnes pratiques d'assiduité féminine.
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Partager méthodologie
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Resource Allocation */}
              <div className="bg-white rounded-lg p-6">
                <h2 className="font-medium text-gray-900 mb-4">Allocation recommandée</h2>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Budget soutien scolaire</span>
                    <div className="flex items-center gap-2">
                      <Progress value={75} className="w-20 h-2" />
                      <span className="text-sm font-medium">750k FCFA</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Heures enseignement renforcé</span>
                    <div className="flex items-center gap-2">
                      <Progress value={60} className="w-20 h-2" />
                      <span className="text-sm font-medium">12h/semaine</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Formation équipe pédagogique</span>
                    <div className="flex items-center gap-2">
                      <Progress value={40} className="w-20 h-2" />
                      <span className="text-sm font-medium">8 enseignants</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-bold text-gray-900">
              {userRole === 'director' ? 'Rapports établissement' : 'Rapports nationaux'}
            </h1>
            <p className="text-sm text-gray-600">
              Analyses et insights générés par l'IA SchulData
            </p>
          </div>
          <Button 
            size="sm" 
            className="bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
          >
            Nouveau rapport
          </Button>
        </div>

        {/* Period Filter */}
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Cette semaine</SelectItem>
            <SelectItem value="month">Ce mois</SelectItem>
            <SelectItem value="quarter">Ce trimestre</SelectItem>
            <SelectItem value="year">Cette année</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reports Grid */}
      <div className="p-4">
        <div className="grid gap-4">
          {reports.map((report) => {
            const statusConfig = getStatusBadge(report.status);
            const TypeIcon = getTypeIcon(report.type);
            
            return (
              <div
                key={report.id}
                className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedReport(report.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                      <TypeIcon className="w-5 h-5 text-[var(--schuldata-primary)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{report.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{report.description}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        <span>Généré le {report.lastGenerated.toLocaleDateString('fr-FR')}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Badge className={statusConfig.color}>
                    {statusConfig.label}
                  </Badge>
                </div>

                {/* Key Insights Preview */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Aperçu des insights</h4>
                  <div className="space-y-1">
                    {report.insights.slice(0, 2).map((insight, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-xs text-gray-600">{insight}</p>
                      </div>
                    ))}
                    {report.insights.length > 2 && (
                      <p className="text-xs text-[var(--schuldata-primary)] font-medium">
                        +{report.insights.length - 2} autres insights
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      generateReport(report.id);
                    }}
                  >
                    Régénérer
                  </Button>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadReport(report.id);
                      }}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Télécharger
                    </Button>
                    <Button 
                      size="sm"
                      className="bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Consulter
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}