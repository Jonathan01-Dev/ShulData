import React from 'react';
import { Building, Users, AlertTriangle, MapPin, FileText, Award } from 'lucide-react';
import { KPICard } from '../KPICard';
import { Button } from '../ui/button';
import { ShpataaLogo } from '../ShpataaLogo';

interface MinistryDashboardProps {
  onNavigate: (screen: string, options?: any) => void;
}

export function MinistryDashboard({ onNavigate }: MinistryDashboardProps) {
  const nationalStats = {
    totalSchools: 1150,
    totalStudents: 425000,
    femaleStudents: 220000,
    atRiskProfiles: 485,
    criticalZones: 12
  };

  const criticalZones = [
    { region: 'Dakar Nord', riskLevel: 'high', schools: 45, atRiskStudents: 142 },
    { region: 'Thiès Est', riskLevel: 'high', schools: 32, atRiskStudents: 98 },
    { region: 'Kaolack', riskLevel: 'medium', schools: 28, atRiskStudents: 76 }
  ];

  const scholarshipProfiles = [
    { id: '1', score: 95, region: 'Dakar', needLevel: 'high', status: 'pending' },
    { id: '2', score: 88, region: 'Thiès', needLevel: 'high', status: 'pending' },
    { id: '3', score: 82, region: 'Saint-Louis', needLevel: 'medium', status: 'approved' }
  ];

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <ShpataaLogo size="md" />
            <div>
              <h1 className="font-bold text-gray-900">Dr. Sanchez</h1>
              <p className="text-sm text-gray-600">Ministère de l'Éducation</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* National KPIs */}
        <div className="grid grid-cols-2 gap-4">
          <KPICard
            title="Établissements"
            value={nationalStats.totalSchools.toLocaleString()}
            icon={Building}
            onClick={() => onNavigate('ministry-reports')}
          />
          <KPICard
            title="Profils à risque"
            value={nationalStats.atRiskProfiles}
            icon={AlertTriangle}
            trend="down"
            trendValue="8%"
            onClick={() => onNavigate('female-profiles')}
          />
          <KPICard
            title="Étudiantes"
            value={`${(nationalStats.femaleStudents/1000).toFixed(0)}k`}
            icon={Users}
            trend="up"
            trendValue="3%"
            onClick={() => onNavigate('ministry-reports')}
          />
          <KPICard
            title="Zones critiques"
            value={nationalStats.criticalZones}
            icon={MapPin}
            trend="stable"
            trendValue="0"
            onClick={() => onNavigate('critical-zones')}
          />
        </div>

        {/* Gender Statistics */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Statistiques nationales genrées</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium">Taux de réussite</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-pink-600">Filles: 67%</span>
                <span className="text-sm text-blue-600">Garçons: 62%</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium">Assiduité moyenne</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-pink-600">Filles: 91%</span>
                <span className="text-sm text-blue-600">Garçons: 87%</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="text-sm font-medium">Écart de notes</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-green-600">+0.8 points en faveur des filles</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Map Preview */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Carte des zones critiques</h2>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate('critical-zones')}
            >
              <MapPin className="w-4 h-4 mr-1" />
              Carte complète
            </Button>
          </div>
          
          <div className="bg-gray-100 rounded-lg h-40 flex items-center justify-center mb-3">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Carte interactive du Togo</p>
              <p className="text-xs text-gray-500">{nationalStats.criticalZones} zones nécessitent une intervention</p>
            </div>
          </div>

          <div className="space-y-2">
            {criticalZones.map((zone, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-2 bg-red-50 rounded border cursor-pointer hover:bg-red-100"
                onClick={() => onNavigate('critical-zones', { selectedZone: zone })}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    zone.riskLevel === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                  }`} />
                  <span className="text-sm font-medium">{zone.region}</span>
                </div>
                <span className="text-xs text-gray-600">{zone.atRiskStudents} élèves</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scholarship Management */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Profils féminins prioritaires</h2>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate('female-profiles')}
            >
              Voir tous
            </Button>
          </div>
          
          <div className="space-y-3">
            {scholarshipProfiles.map((profile) => (
              <div 
                key={profile.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                onClick={() => onNavigate('scholarships', { selectedProfile: profile })}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white text-xs font-medium">
                    {profile.score}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Profil #{profile.id}</p>
                    <p className="text-xs text-gray-600">{profile.region}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    profile.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {profile.status === 'pending' ? 'En attente' : 'Approuvé'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Button 
            className="w-full mt-3 bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
            onClick={() => onNavigate('scholarships')}
          >
            <Award className="w-4 h-4 mr-2" />
            Gérer les bourses
          </Button>
        </div>
      </div>
    </div>
  );
}