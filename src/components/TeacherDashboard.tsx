import React, { useState } from 'react';
import { Users, TrendingUp, Calendar, AlertTriangle, Plus } from 'lucide-react';
import { KPICard } from './KPICard';
import { StudentCard } from './StudentCard';
import { Button } from './ui/button';
import { mockStudents, mockAlerts, Student } from './mockData';
import { AttendanceTracker } from './teacher/AttendanceTracker';
import { EnterGrades } from './teacher/EnterGrades';
import { AttendanceOverview } from './teacher/AttendanceOverview';
import { GradesOverview } from './teacher/GradesOverview';
import { ShpataaLogo } from './ShpataaLogo';
import { AppHeader } from './AppHeader';

interface TeacherDashboardProps {
  onStudentClick: (student: Student) => void;
}

export function TeacherDashboard({ onStudentClick }: TeacherDashboardProps) {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // Filter students for teacher's classes
  const teacherStudents = mockStudents.filter(student => 
    student.school === 'Lycée de Tokoin'
  );

  const atRiskStudents = teacherStudents.filter(s => s.riskLevel === 'high' || s.riskLevel === 'medium').length;
  const averageAttendance = Math.round(teacherStudents.reduce((acc, s) => acc + (100 - (s.absences * 2)), 0) / teacherStudents.length);

  const handleQuickAction = (action: string) => {
    setSelectedAction(action);
  };

  const handleBack = () => {
    setSelectedAction(null);
  };

  // Rendu conditionnel des composants
  if (selectedAction === 'attendance') {
    return <AttendanceTracker onBack={handleBack} />;
  }

  if (selectedAction === 'enter-grades') {
    return <EnterGrades onBack={handleBack} />;
  }

  if (selectedAction === 'attendance-overview') {
    return <AttendanceOverview onBack={handleBack} />;
  }

  if (selectedAction === 'grades-overview') {
    return <GradesOverview onBack={handleBack} />;
  }

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      <AppHeader 
        title="Kossi Agbeko" 
        subtitle="Lycée de Tokoin"
        showLogo={true}
      />

      {/* KPI Cards */}
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <KPICard
            title="Élèves suivis"
            value={teacherStudents.length}
            icon={Users}
            onClick={() => handleQuickAction('students')}
          />
          <KPICard
            title="Filles à risque"
            value={atRiskStudents}
            icon={AlertTriangle}
            trend="down"
            trendValue="2%"
            onClick={() => handleQuickAction('at-risk')}
          />
          <KPICard
            title="Taux de présence"
            value={`${averageAttendance}%`}
            icon={Calendar}
            trend="up"
            trendValue="3%"
            onClick={() => handleQuickAction('attendance')}
          />
          <KPICard
            title="Moyenne générale"
            value="12.5"
            icon={TrendingUp}
            trend="stable"
            trendValue="0.2"
            onClick={() => handleQuickAction('grades')}
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Actions rapides</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => handleQuickAction('enter-grades')}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm">Entrer des notes</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => handleQuickAction('attendance')}
            >
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Présence/Appel</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => handleQuickAction('attendance-overview')}
            >
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Vue présences</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => handleQuickAction('grades-overview')}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm">Vue notes</span>
            </Button>
          </div>
        </div>

        {/* Tâches quotidiennes */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Tâches quotidiennes</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Appel de présence</h3>
                  <p className="text-sm text-gray-600">3ème A - 8h00</p>
                </div>
              </div>
              <Button 
                size="sm" 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => handleQuickAction('attendance')}
              >
                Faire l'appel
              </Button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Saisie des notes</h3>
                  <p className="text-sm text-gray-600">Mathématiques - 3ème A</p>
                </div>
              </div>
              <Button 
                size="sm" 
                className="bg-green-600 hover:bg-green-700"
                onClick={() => handleQuickAction('enter-grades')}
              >
                Saisir notes
              </Button>
            </div>

            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Suivi élèves à risque</h3>
                  <p className="text-sm text-gray-600">2 élèves nécessitent attention</p>
                </div>
              </div>
              <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                Voir détails
              </Button>
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Mes élèves</h2>
            <Button 
              size="sm" 
              className="bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
              onClick={() => handleQuickAction('add-student')}
            >
              <Plus className="w-4 h-4 mr-1" />
              Ajouter
            </Button>
          </div>
          
          <div className="space-y-3">
            {teacherStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onClick={onStudentClick}
              />
            ))}
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Alertes récentes</h2>
          <div className="space-y-3">
            {mockAlerts.slice(0, 2).map((alert) => (
              <div key={alert.id} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-red-800">{alert.message}</p>
                  <p className="text-xs text-red-600 mt-1">
                    {alert.date.toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}