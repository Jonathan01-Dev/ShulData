import React, { useState } from 'react';
import { ArrowLeft, AlertTriangle, Filter, Users, TrendingDown, Calendar, MessageSquare } from 'lucide-react';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { StudentCard } from '../StudentCard';
import { mockStudents } from '../mockData';

interface TeacherAlertsScreenProps {
  onBack: () => void;
  onStudentClick: (student: any) => void;
}

export function TeacherAlertsScreen({ onBack, onStudentClick }: TeacherAlertsScreenProps) {
  const [filterType, setFilterType] = useState('all');
  const [filterClass, setFilterClass] = useState('all');
  const [sortBy, setSortBy] = useState('risk-score');

  const alerts = [
    {
      id: '1',
      studentId: '1',
      student: mockStudents[0],
      type: 'absences',
      severity: 'high',
      message: '8 absences ce mois (seuil critique atteint)',
      aiScore: 95,
      lastUpdate: '2h',
      trend: 'worsening',
      details: {
        absences: 8,
        consecutiveAbsences: 3,
        attendanceRate: 72
      }
    },
    {
      id: '2',
      studentId: '2',
      student: mockStudents[1],
      type: 'grades',
      severity: 'medium',
      message: 'Chute de 3.5 points en mathématiques',
      aiScore: 68,
      lastUpdate: '4h',
      trend: 'worsening',
      details: {
        previousGrade: 16,
        currentGrade: 12.5,
        difference: -3.5
      }
    },
    {
      id: '3',
      studentId: '4',
      student: mockStudents[3],
      type: 'tardiness',
      severity: 'medium',
      message: '12 retards ce mois, pattern matinal détecté',
      aiScore: 62,
      lastUpdate: '1j',
      trend: 'stable',
      details: {
        tardiness: 12,
        timePattern: 'Matinal (8h-10h)',
        avgDelay: '15min'
      }
    },
    {
      id: '4',
      studentId: '5',
      student: mockStudents[4],
      type: 'behavior',
      severity: 'low',
      message: 'Engagement en classe en baisse (IA sentiment)',
      aiScore: 35,
      lastUpdate: '2j',
      trend: 'improving',
      details: {
        sentimentScore: 35,
        participationRate: 45,
        previousMonth: 65
      }
    }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'absences':
        return <Calendar className="w-5 h-5 text-red-600" />;
      case 'grades':
        return <TrendingDown className="w-5 h-5 text-orange-600" />;
      case 'tardiness':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'behavior':
        return <MessageSquare className="w-5 h-5 text-blue-600" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'worsening':
        return <span className="text-red-600">↗️</span>;
      case 'improving':
        return <span className="text-green-600">↘️</span>;
      default:
        return <span className="text-gray-600">→</span>;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filterType !== 'all' && alert.type !== filterType) return false;
    if (filterClass !== 'all' && alert.student.class !== filterClass) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === 'risk-score') return b.aiScore - a.aiScore;
    if (sortBy === 'recent') return new Date(b.lastUpdate).getTime() - new Date(a.lastUpdate).getTime();
    return 0;
  });

  const classes = Array.from(new Set(mockStudents.map(s => s.class)));
  const highPriorityCount = alerts.filter(a => a.severity === 'high').length;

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
            <h1 className="font-bold text-gray-900">Alertes élèves</h1>
            <p className="text-sm text-gray-600">{alerts.length} alertes • {highPriorityCount} priorité haute</p>
          </div>
          <Button 
            size="sm" 
            className="bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
          >
            <AlertTriangle className="w-4 h-4 mr-1" />
            Rapport IA
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-3 gap-3">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous types</SelectItem>
              <SelectItem value="absences">Absences</SelectItem>
              <SelectItem value="grades">Notes</SelectItem>
              <SelectItem value="tardiness">Retards</SelectItem>
              <SelectItem value="behavior">Comportement</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterClass} onValueChange={setFilterClass}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes classes</SelectItem>
              {classes.map(cls => (
                <SelectItem key={cls} value={cls}>{cls}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="risk-score">Score IA</SelectItem>
              <SelectItem value="recent">Plus récent</SelectItem>
              <SelectItem value="severity">Gravité</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-900">Priorité haute</span>
            </div>
            <p className="text-lg font-bold text-red-900">{highPriorityCount}</p>
            <p className="text-xs text-red-700">Intervention immédiate</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Total élèves</span>
            </div>
            <p className="text-lg font-bold text-blue-900">{new Set(alerts.map(a => a.studentId)).size}</p>
            <p className="text-xs text-blue-700">Nécessitent suivi</p>
          </div>
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {filteredAlerts.map((alert) => (
            <div 
              key={alert.id}
              className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="mt-1">
                  {getAlertIcon(alert.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-gray-900">{alert.student.firstName} {alert.student.lastName}</h3>
                      <p className="text-sm text-gray-600">{alert.student.class}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`text-xs ${getSeverityColor(alert.severity)}`}>
                        {alert.severity === 'high' ? 'Urgent' : 
                         alert.severity === 'medium' ? 'Important' : 'À surveiller'}
                      </Badge>
                      <div className="text-right">
                        <p className="text-sm font-bold text-[var(--schuldata-primary)]">{alert.aiScore}</p>
                        <p className="text-xs text-gray-500">Score IA</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-800 mb-2">{alert.message}</p>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span>Mis à jour il y a {alert.lastUpdate}</span>
                    <div className="flex items-center gap-1">
                      <span>Tendance:</span>
                      {getTrendIcon(alert.trend)}
                    </div>
                  </div>

                  {/* Alert Details */}
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <h4 className="text-xs font-medium text-gray-700 mb-2">Détails détectés par l'IA</h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {alert.type === 'absences' && (
                        <>
                          <div>
                            <span className="text-gray-600">Absences totales:</span>
                            <span className="font-medium text-gray-900 ml-1">{alert.details.absences}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Taux présence:</span>
                            <span className="font-medium text-gray-900 ml-1">{alert.details.attendanceRate}%</span>
                          </div>
                        </>
                      )}
                      {alert.type === 'grades' && (
                        <>
                          <div>
                            <span className="text-gray-600">Avant:</span>
                            <span className="font-medium text-gray-900 ml-1">{alert.details.previousGrade}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Maintenant:</span>
                            <span className="font-medium text-gray-900 ml-1">{alert.details.currentGrade}</span>
                          </div>
                        </>
                      )}
                      {alert.type === 'tardiness' && (
                        <>
                          <div>
                            <span className="text-gray-600">Retards:</span>
                            <span className="font-medium text-gray-900 ml-1">{alert.details.tardiness}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Pattern:</span>
                            <span className="font-medium text-gray-900 ml-1">{alert.details.timePattern}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 h-8 text-xs"
                      onClick={() => onStudentClick(alert.student)}
                    >
                      Voir fiche élève
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 h-8 text-xs bg-[var(--schuldata-secondary)] hover:bg-[var(--schuldata-secondary)]/90"
                      onClick={() => alert('Contacter parents')}
                    >
                      Contacter parents
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="font-medium text-gray-900 mb-2">Aucune alerte</h3>
            <p className="text-gray-600 text-sm">
              {filterType === 'all' && filterClass === 'all' 
                ? 'Aucune alerte détectée pour le moment' 
                : 'Aucune alerte ne correspond à vos filtres'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper component for Clock icon (since it's not imported)
function Clock({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12,6 12,12 16,14"/>
    </svg>
  );
}