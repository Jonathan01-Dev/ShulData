import React, { useState } from 'react';
import { ArrowLeft, Save, Users, Calendar, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Textarea } from '../ui/textarea';
import { mockStudents } from '../mockData';
import { ShpataaLogo } from '../ShpataaLogo';

interface AttendanceTrackerProps {
  onBack: () => void;
}

export function AttendanceTracker({ onBack }: AttendanceTrackerProps) {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | 'late'>>({});
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const classes = ['3ème A', '3ème B', '2nde A', '2nde B', '1ère C'];
  const periods = ['8h-9h', '9h-10h', '10h15-11h15', '11h15-12h15', '14h-15h', '15h-16h', '16h15-17h15'];

  const classStudents = mockStudents.filter(s => 
    s.class === selectedClass && 
    (searchTerm === '' || 
     s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
     s.lastName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAttendanceChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleReasonChange = (studentId: string, reason: string) => {
    setReasons(prev => ({
      ...prev,
      [studentId]: reason
    }));
  };

  const getAttendanceStats = () => {
    const total = classStudents.length;
    const present = Object.values(attendance).filter(a => a === 'present').length;
    const absent = Object.values(attendance).filter(a => a === 'absent').length;
    const late = Object.values(attendance).filter(a => a === 'late').length;
    
    return { total, present, absent, late };
  };

  const handleSave = () => {
    alert('Appel sauvegardé avec succès !');
  };

  const handleComplete = () => {
    alert('Appel clôturé ! Les alertes ont été mises à jour.');
  };

  const stats = getAttendanceStats();

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onBack}
              className="p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="font-bold text-gray-900">Présence / Appel</h1>
          </div>
          <ShpataaLogo size="sm" />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Configuration */}
        <div className="bg-white rounded-lg p-4 space-y-4">
          <h2 className="font-medium text-gray-900">Configuration de l'appel</h2>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="class">Classe</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="period">Créneau</Label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  {periods.map((period) => (
                    <SelectItem key={period} value={period}>{period}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">Mode scan QR</h3>
              <p className="text-sm text-gray-600">Scanner les cartes étudiantes</p>
            </div>
            <Button variant="outline" size="sm">
              Activer scan
            </Button>
          </div>
        </div>

        {/* Search */}
        {selectedClass && (
          <div className="bg-white rounded-lg p-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Rechercher un élève..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        )}

        {/* Attendance Stats */}
        {selectedClass && Object.keys(attendance).length > 0 && (
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">Statistiques temps réel</h3>
            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="p-2 bg-gray-50 rounded">
                <p className="text-lg font-bold text-gray-900">{stats.total}</p>
                <p className="text-xs text-gray-600">Total</p>
              </div>
              <div className="p-2 bg-green-50 rounded">
                <p className="text-lg font-bold text-green-600">{stats.present}</p>
                <p className="text-xs text-gray-600">Présents</p>
              </div>
              <div className="p-2 bg-red-50 rounded">
                <p className="text-lg font-bold text-red-600">{stats.absent}</p>
                <p className="text-xs text-gray-600">Absents</p>
              </div>
              <div className="p-2 bg-yellow-50 rounded">
                <p className="text-lg font-bold text-yellow-600">{stats.late}</p>
                <p className="text-xs text-gray-600">Retards</p>
              </div>
            </div>
          </div>
        )}

        {/* Students List */}
        {selectedClass && (
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-medium text-gray-900">
                Appel - {selectedClass} ({classStudents.length} élèves)
              </h2>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => {
                  const newAttendance: Record<string, 'present' | 'absent' | 'late'> = {};
                  classStudents.forEach(s => newAttendance[s.id] = 'present');
                  setAttendance(newAttendance);
                }}>
                  Tous présents
                </Button>
                <Button size="sm" variant="outline" onClick={() => {
                  const newAttendance: Record<string, 'present' | 'absent' | 'late'> = {};
                  classStudents.forEach(s => newAttendance[s.id] = 'absent');
                  setAttendance(newAttendance);
                }}>
                  Tous absents
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              {classStudents.length > 0 ? (
                classStudents.map((student) => (
                  <div key={student.id} className="border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {student.firstName[0]}{student.lastName[0]}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 text-sm">
                            {student.firstName} {student.lastName}
                          </h3>
                          <p className="text-xs text-gray-600">{student.class}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 mb-2">
                      {(['present', 'absent', 'late'] as const).map((status) => (
                        <Button
                          key={status}
                          size="sm"
                          variant={attendance[student.id] === status ? "default" : "outline"}
                          className={`flex-1 h-8 text-xs ${
                            attendance[student.id] === status 
                              ? status === 'present' ? 'bg-green-600 hover:bg-green-700' :
                                status === 'absent' ? 'bg-red-600 hover:bg-red-700' :
                                'bg-yellow-600 hover:bg-yellow-700'
                              : ''
                          }`}
                          onClick={() => handleAttendanceChange(student.id, status)}
                        >
                          {status === 'present' ? 'Présent' : status === 'absent' ? 'Absent' : 'Retard'}
                        </Button>
                      ))}
                    </div>

                    {(attendance[student.id] === 'absent' || attendance[student.id] === 'late') && (
                      <div className="mt-2">
                        <Label htmlFor={`reason-${student.id}`} className="text-xs">Motif (optionnel)</Label>
                        <Input
                          id={`reason-${student.id}`}
                          placeholder="Maladie, transport, famille..."
                          value={reasons[student.id] || ''}
                          onChange={(e) => handleReasonChange(student.id, e.target.value)}
                          className="mt-1 h-8 text-xs"
                        />
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500">Aucun élève trouvé</p>
                </div>
              )}
            </div>

            {classStudents.length > 0 && (
              <div className="mt-6 flex gap-3">
                <Button 
                  className="flex-1"
                  variant="outline"
                  onClick={handleSave}
                >
                  <Save className="w-4 h-4 mr-2" />
                  Sauvegarder
                </Button>
                <Button 
                  className="flex-1 bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                  onClick={handleComplete}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Clôturer l'appel
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Historique des présences */}
        {selectedClass && (
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">Historique des présences</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-3 text-center text-sm">
                <div className="p-2 bg-gray-50 rounded">
                  <p className="font-medium text-gray-900">Lundi</p>
                  <p className="text-xs text-gray-600">85%</p>
                </div>
                <div className="p-2 bg-gray-50 rounded">
                  <p className="font-medium text-gray-900">Mardi</p>
                  <p className="text-xs text-gray-600">92%</p>
                </div>
                <div className="p-2 bg-gray-50 rounded">
                  <p className="font-medium text-gray-900">Mercredi</p>
                  <p className="text-xs text-gray-600">78%</p>
                </div>
                <div className="p-2 bg-gray-50 rounded">
                  <p className="font-medium text-gray-900">Jeudi</p>
                  <p className="text-xs text-gray-600">88%</p>
                </div>
              </div>
              
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">Tendance hebdomadaire</span>
                </div>
                <p className="text-xs text-blue-700">
                  La classe {selectedClass} a une moyenne de présence de 85.8% cette semaine, 
                  en hausse de 2.3% par rapport à la semaine dernière.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}