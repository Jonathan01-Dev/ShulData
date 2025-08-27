import React, { useState } from 'react';
import { Calendar, TrendingUp, Users, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { mockStudents } from '../mockData';
import { ShpataaLogo } from '../ShpataaLogo';

interface AttendanceOverviewProps {
  onBack: () => void;
}

export function AttendanceOverview({ onBack }: AttendanceOverviewProps) {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const classes = ['3ème A', '3ème B', '2nde A', '2nde B', '1ère C'];
  const periods = [
    { value: 'week', label: 'Cette semaine' },
    { value: 'month', label: 'Ce mois' },
    { value: 'quarter', label: 'Ce trimestre' }
  ];

  const classStudents = mockStudents.filter(s => s.class === selectedClass);

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack} className="p-2">
              ←
            </Button>
            <h1 className="font-bold text-gray-900">Vue d'ensemble des présences</h1>
          </div>
          <ShpataaLogo size="sm" />
        </div>

        <div className="flex gap-3">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sélectionner classe" />
            </SelectTrigger>
            <SelectContent>
              {classes.map((cls) => (
                <SelectItem key={cls} value={cls}>{cls}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {periods.map((period) => (
                <SelectItem key={period.value} value={period.value}>{period.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedClass ? (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{classStudents.length}</p>
              <p className="text-sm text-gray-600">Élèves</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-600">87.5%</p>
              <p className="text-sm text-gray-600">Présence moyenne</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-orange-600">2</p>
              <p className="text-sm text-gray-600">À risque</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-red-600">1</p>
              <p className="text-sm text-gray-600">Alertes</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">Actions rapides</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Calendar className="w-4 h-4 mr-2" />
                Faire l'appel
              </Button>
              <Button variant="outline">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Gérer alertes
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4">
          <div className="bg-white rounded-lg p-8 text-center">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="font-medium text-gray-900 mb-2">Sélectionnez une classe</h3>
            <p className="text-gray-600">Choisissez une classe pour voir les statistiques de présence</p>
          </div>
        </div>
      )}
    </div>
  );
}
