import React, { useState } from 'react';
import { TrendingUp, Users, AlertTriangle, CheckCircle, BarChart3 } from 'lucide-react';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { mockStudents } from '../mockData';
import { ShpataaLogo } from '../ShpataaLogo';

interface GradesOverviewProps {
  onBack: () => void;
}

export function GradesOverview({ onBack }: GradesOverviewProps) {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const classes = ['3ème A', '3ème B', '2nde A', '2nde B', '1ère C'];
  const subjects = ['Mathématiques', 'Français', 'Histoire-Géographie', 'Sciences Physiques', 'SVT', 'Anglais'];

  const classStudents = mockStudents.filter(s => s.class === selectedClass);

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack} className="p-2">
              ←
            </Button>
            <h1 className="font-bold text-gray-900">Vue d'ensemble des notes</h1>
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

          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sélectionner matière" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((subject) => (
                <SelectItem key={subject} value={subject}>{subject}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedClass && selectedSubject ? (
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
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-600">12.5/20</p>
              <p className="text-sm text-gray-600">Moyenne classe</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-orange-600">3</p>
              <p className="text-sm text-gray-600">En difficulté</p>
            </div>

            <div className="bg-white rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-purple-600">5</p>
              <p className="text-sm text-gray-600">Excellents</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">Actions rapides</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button className="bg-green-600 hover:bg-green-700">
                <TrendingUp className="w-4 h-4 mr-2" />
                Saisir notes
              </Button>
              <Button variant="outline">
                <BarChart3 className="w-4 h-4 mr-2" />
                Voir graphiques
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4">
          <div className="bg-white rounded-lg p-8 text-center">
            <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="font-medium text-gray-900 mb-2">Sélectionnez une classe et une matière</h3>
            <p className="text-gray-600">Choisissez une classe et une matière pour voir les statistiques des notes</p>
          </div>
        </div>
      )}
    </div>
  );
}
