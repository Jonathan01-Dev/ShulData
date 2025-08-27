import { TrendingUp, Calendar, BookOpen, Star, Target, MessageSquare } from 'lucide-react';
import { KPICard } from '../KPICard';
import { Button } from '../ui/button';
import { ShpataaLogo } from '../ShpataaLogo';

interface StudentDashboardProps {
  onNavigate: (screen: string, options?: any) => void;
}

export function StudentDashboard({ onNavigate }: StudentDashboardProps) {
  const studentData = {
    firstName: 'Aminata',
    class: '3ème A',
    averageGrade: 12.5,
    attendance: 92,
    absences: 3,
    monthlyGoal: 13.0,
    achievements: 5
  };

  const recentGrades = [
    { subject: 'Mathématiques', grade: 14, date: 'Aujourd\'hui', trend: 'up' },
    { subject: 'Français', grade: 12, date: 'Hier', trend: 'stable' },
    { subject: 'Histoire', grade: 15, date: '2 jours', trend: 'up' },
  ];

  const aiAlerts = [
    {
      id: '1',
      type: 'encouragement',
      message: 'Excellente progression en mathématiques ! Continue comme ça.',
      tone: 'positive'
    },
    {
      id: '2',
      type: 'suggestion',
      message: 'Pense à réviser le français pour le contrôle de vendredi.',
      tone: 'neutral'
    }
  ];

  const upcomingHomework = [
    { subject: 'Mathématiques', title: 'Exercices chapitre 5', dueDate: 'Demain', priority: 'high' },
    { subject: 'Français', title: 'Dissertation', dueDate: 'Vendredi', priority: 'medium' },
    { subject: 'Histoire', title: 'Fiche de lecture', dueDate: 'Lundi', priority: 'low' }
  ];

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <ShpataaLogo size="md" />
            <div>
              <h1 className="font-bold text-gray-900">Bonjour, {studentData.firstName} !</h1>
              <p className="text-sm text-gray-600">{studentData.class} • Lycée de Tokoin</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-3">
          <p className="text-sm text-purple-800 font-medium">✨ Tu es sur la bonne voie pour atteindre ton objectif du mois !</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Progress Cards */}
        <div className="grid grid-cols-2 gap-4">
          <KPICard
            title="Moyenne générale"
            value={studentData.averageGrade}
            icon={TrendingUp}
            trend="up"
            trendValue="0.3"
            onClick={() => onNavigate('student-progress')}
          />
          <KPICard
            title="Assiduité"
            value={`${studentData.attendance}%`}
            icon={Calendar}
            trend="stable"
            trendValue="0%"
            onClick={() => onNavigate('student-progress')}
          />
          <KPICard
            title="Objectif mensuel"
            value={studentData.monthlyGoal}
            icon={Target}
            trend="up"
            trendValue="0.5"
            onClick={() => onNavigate('student-progress')}
          />
          <KPICard
            title="Récompenses"
            value={studentData.achievements}
            icon={Star}
            trend="up"
            trendValue="2"
            onClick={() => onNavigate('student-progress')}
          />
        </div>

        {/* Progress Comparison */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Évolution cette année</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">2023-2024</span>
              <span className="text-sm font-medium text-gray-400">11.8</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">2024-2025 (actuel)</span>
              <span className="text-sm font-medium text-[var(--schuldata-primary)]">{studentData.averageGrade}</span>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-2">
              <p className="text-sm text-green-800 text-center">
                📈 Progression de +0.7 points cette année !
              </p>
            </div>
          </div>
          <Button 
            className="w-full mt-3" 
            variant="outline"
            onClick={() => onNavigate('student-progress')}
          >
            Voir mes progrès détaillés
          </Button>
        </div>

        {/* Recent Grades */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Notes récentes</h2>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate('student-progress')}
            >
              Voir toutes
            </Button>
          </div>
          
          <div className="space-y-3">
            {recentGrades.map((grade, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{grade.subject}</h3>
                  <p className="text-xs text-gray-600">{grade.date}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg">{grade.grade}</span>
                  <span className={`text-xs ${
                    grade.trend === 'up' ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {grade.trend === 'up' ? '↗' : '→'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Alerts */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Messages personnalisés IA</h2>
          <div className="space-y-3">
            {aiAlerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-3 rounded-lg border ${
                  alert.tone === 'positive' ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-200'
                }`}
              >
                <p className={`text-sm ${
                  alert.tone === 'positive' ? 'text-green-800' : 'text-blue-800'
                }`}>
                  {alert.message}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Homework */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Devoirs à venir</h2>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate('student-homework')}
            >
              Voir tous
            </Button>
          </div>
          
          <div className="space-y-3">
            {upcomingHomework.map((homework, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                onClick={() => onNavigate('student-homework', { selectedHomework: homework })}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    homework.priority === 'high' ? 'bg-red-500' :
                    homework.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />
                  <div>
                    <h3 className="font-medium text-gray-900 text-sm">{homework.title}</h3>
                    <p className="text-xs text-gray-600">{homework.subject}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{homework.dueDate}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Actions rapides</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => onNavigate('student-homework')}
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-sm">Mes devoirs</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => onNavigate('student-messages')}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm">Messages profs</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}