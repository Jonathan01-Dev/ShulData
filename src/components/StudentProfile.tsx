import React, { useState } from 'react';
import { ArrowLeft, Phone, MessageCircle, FileText, Calendar, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { RiskBadge } from './RiskBadge';
import { RiskValidationPanel } from './RiskValidationPanel';
import { Student } from './mockData';

interface StudentProfileProps {
  student: Student;
  onBack: () => void;
}

export function StudentProfile({ student, onBack }: StudentProfileProps) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'grades' | 'attendance'>('overview');

  const riskFactors = [
    { factor: 'Absences répétées', impact: 'high' },
    { factor: 'Baisse en mathématiques', impact: 'medium' },
    { factor: 'Retards matinaux', impact: 'low' }
  ];

  const recommendations = [
    {
      id: '1',
      title: 'Tutorat personnalisé',
      description: 'Mettre en place un tutorat en mathématiques',
      priority: 'high',
      action: 'Planifier RDV'
    },
    {
      id: '2',
      title: 'Suivi parental renforcé',
      description: 'Contacter les parents pour discuter des absences',
      priority: 'medium',
      action: 'Appeler'
    },
    {
      id: '3',
      title: 'Mentorat par les pairs',
      description: 'Jumeler avec une élève de terminale',
      priority: 'low',
      action: 'Organiser'
    }
  ];

  const mockGrades = [
    { subject: 'Mathématiques', grade: 8.5, trend: 'down' },
    { subject: 'Français', grade: 12.0, trend: 'stable' },
    { subject: 'Histoire', grade: 14.5, trend: 'up' },
    { subject: 'Sciences', grade: 10.0, trend: 'stable' }
  ];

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
          <h1 className="font-bold text-gray-900">Fiche Élève</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white text-xl font-medium">
            {student.firstName[0]}{student.lastName[0]}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">
              {student.firstName} {student.lastName}
            </h2>
            <p className="text-gray-600">{student.class} • {student.age} ans</p>
            <p className="text-sm text-gray-500">{student.school}</p>
          </div>
          <RiskBadge level={student.riskLevel} />
        </div>
      </div>

      {/* Risk Gauge */}
      <div className="p-4">
        <div className="bg-white rounded-lg p-4 mb-4">
          <h3 className="font-medium text-gray-900 mb-3">Score de risque IA</h3>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="2"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke={student.riskLevel === 'high' ? '#ef4444' : student.riskLevel === 'medium' ? '#f59e0b' : '#10b981'}
                  strokeWidth="2"
                  strokeDasharray={`${student.riskScore}, 100`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold">{student.riskScore}</span>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-2">
                Facteurs de risque détectés par l'IA
              </p>
              <div className="space-y-1">
                {riskFactors.map((factor, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs">
                    <div className={`w-2 h-2 rounded-full ${
                      factor.impact === 'high' ? 'bg-red-400' :
                      factor.impact === 'medium' ? 'bg-yellow-400' : 'bg-green-400'
                    }`} />
                    <span className="text-gray-600">{factor.factor}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Panneau de Validation IA */}
        <div className="mb-4">
          <RiskValidationPanel 
            student={student}
            onValidationChange={(isValid, confidence) => {
              console.log(`Validation: ${isValid}, Confiance: ${confidence}%`);
            }}
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="flex border-b border-gray-200 mb-4">
            {[
              { id: 'overview', label: 'Vue d\'ensemble', icon: FileText },
              { id: 'grades', label: 'Notes', icon: TrendingUp },
              { id: 'attendance', label: 'Présence', icon: Calendar }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as any)}
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                    selectedTab === tab.id
                      ? 'border-[var(--schuldata-primary)] text-[var(--schuldata-primary)]'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {selectedTab === 'overview' && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{student.averageGrade}</p>
                  <p className="text-xs text-gray-600">Moyenne générale</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{student.absences}</p>
                  <p className="text-xs text-gray-600">Absences</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                  <p className="text-xs text-gray-600">Retards</p>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'grades' && (
            <div className="space-y-3">
              {mockGrades.map((grade, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-900">{grade.subject}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{grade.grade}</span>
                    <span className={`text-xs ${
                      grade.trend === 'up' ? 'text-green-600' :
                      grade.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {grade.trend === 'up' ? '↗' : grade.trend === 'down' ? '↘' : '→'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedTab === 'attendance' && (
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">92%</p>
                <p className="text-sm text-gray-600">Taux de présence ce mois</p>
              </div>
              <div className="grid grid-cols-7 gap-1 text-xs">
                {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day) => (
                  <div key={day} className="text-center font-medium text-gray-500 py-1">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 21 }, (_, i) => (
                  <div
                    key={i}
                    className={`h-8 rounded flex items-center justify-center text-xs ${
                      Math.random() > 0.1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <h3 className="font-medium text-gray-900 mb-3">Recommandations IA</h3>
          <div className="space-y-3">
            {recommendations.map((rec) => (
              <div key={rec.id} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{rec.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    rec.priority === 'high' ? 'bg-red-100 text-red-700' :
                    rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {rec.priority === 'high' ? 'Urgent' : rec.priority === 'medium' ? 'Important' : 'Suggéré'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                <Button size="sm" variant="outline">
                  {rec.action}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            className="bg-[var(--schuldata-secondary)] hover:bg-[var(--schuldata-secondary)]/90"
            onClick={() => alert('Ouverture messagerie parents')}
          >
            <Phone className="w-4 h-4 mr-2" />
            Contacter parents
          </Button>
          <Button 
            variant="outline"
            onClick={() => alert('Ouverture plan d\'action')}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Plan d'action
          </Button>
        </div>
      </div>
    </div>
  );
}