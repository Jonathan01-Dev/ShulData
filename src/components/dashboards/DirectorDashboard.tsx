import React from 'react';
import { Users, AlertTriangle, TrendingUp, Building, BarChart3, FileText } from 'lucide-react';
import { KPICard } from '../KPICard';
import { StudentCard } from '../StudentCard';
import { Button } from '../ui/button';
import { mockStudents, mockSchools } from '../mockData';
import { ShpataaLogo } from '../ShpataaLogo';

interface DirectorDashboardProps {
  onNavigate: (screen: string, options?: any) => void;
}

export function DirectorDashboard({ onNavigate }: DirectorDashboardProps) {
  const school = mockSchools[0]; // Lycée de Tokoin
  const atRiskStudents = mockStudents.filter(s => s.riskLevel === 'high' || s.riskLevel === 'medium');
  
  const vulnerableClassrooms = [
    { name: '3ème A', riskLevel: 'high', studentsAtRisk: 8, totalStudents: 25, teacher: 'Mme Diop' },
    { name: '2nde B', riskLevel: 'medium', studentsAtRisk: 4, totalStudents: 28, teacher: 'M. Fall' },
    { name: '1ère C', riskLevel: 'low', studentsAtRisk: 2, totalStudents: 22, teacher: 'Mme Ba' }
  ];

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <ShpataaLogo size="md" />
            <div>
              <h1 className="font-bold text-gray-900">Directeur Martin</h1>
              <p className="text-sm text-gray-600">{school.name}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4">
          <KPICard
            title="Effectif Total"
            value={school.totalStudents}
            icon={Users}
            onClick={() => onNavigate('at-risk-students')}
          />
          <KPICard
            title="Élèves à risque"
            value={school.atRiskStudents}
            icon={AlertTriangle}
            trend="down"
            trendValue="5%"
            onClick={() => onNavigate('at-risk-students')}
          />
          <KPICard
            title="Filles"
            value={`${school.femaleStudents} (${Math.round((school.femaleStudents/school.totalStudents)*100)}%)`}
            icon={TrendingUp}
            trend="up"
            trendValue="2%"
            onClick={() => onNavigate('director-reports')}
          />
          <KPICard
            title="Garçons"
            value={`${school.maleStudents} (${Math.round((school.maleStudents/school.totalStudents)*100)}%)`}
            icon={BarChart3}
            trend="stable"
            trendValue="0%"
            onClick={() => onNavigate('director-reports')}
          />
        </div>

        {/* Gender Comparison */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Comparatif Filles vs Garçons</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium">Notes moyennes</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-pink-600">Filles: 13.2</span>
                <span className="text-sm text-blue-600">Garçons: 12.8</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium">Taux de présence</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-pink-600">Filles: 94%</span>
                <span className="text-sm text-blue-600">Garçons: 91%</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <span className="text-sm font-medium">Élèves à risque</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-pink-600">Filles: 18</span>
                <span className="text-sm text-blue-600">Garçons: 17</span>
              </div>
            </div>
          </div>
          <Button 
            className="w-full mt-3" 
            variant="outline"
            onClick={() => onNavigate('director-reports')}
          >
            <FileText className="w-4 h-4 mr-2" />
            Voir rapport complet
          </Button>
        </div>

        {/* Vulnerable Classrooms */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Salles vulnérables</h2>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate('vulnerable-classrooms')}
            >
              Voir toutes
            </Button>
          </div>
          
          <div className="space-y-3">
            {vulnerableClassrooms.map((classroom) => (
              <div 
                key={classroom.name}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                onClick={() => onNavigate('vulnerable-classrooms', { selectedClassroom: classroom })}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    classroom.riskLevel === 'high' ? 'bg-red-500' :
                    classroom.riskLevel === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />
                  <div>
                    <h3 className="font-medium text-gray-900">{classroom.name}</h3>
                    <p className="text-sm text-gray-600">{classroom.teacher}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {classroom.studentsAtRisk}/{classroom.totalStudents}
                  </p>
                  <p className="text-xs text-gray-600">à risque</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* At Risk Students Preview */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Élèves à risque élevé</h2>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate('at-risk-students')}
            >
              Voir tous
            </Button>
          </div>
          
          <div className="space-y-3">
            {atRiskStudents.slice(0, 3).map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onClick={(student) => onNavigate('student-profile', { selectedStudent: student })}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}