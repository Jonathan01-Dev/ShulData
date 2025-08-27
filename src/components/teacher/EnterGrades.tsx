import React, { useState } from 'react';
import { ArrowLeft, Save, Send, Plus, Download, Upload } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { mockStudents } from '../mockData';
import { ShpataaLogo } from '../ShpataaLogo';

interface EnterGradesProps {
  onBack: () => void;
}

export function EnterGrades({ onBack }: EnterGradesProps) {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [gradeScale, setGradeScale] = useState('20');
  const [publishToParents, setPublishToParents] = useState(false);
  const [grades, setGrades] = useState<Record<string, string>>({});

  const classes = ['3ème A', '3ème B', '2nde A', '2nde B', '1ère C'];
  const subjects = ['Mathématiques', 'Français', 'Histoire-Géographie', 'Sciences Physiques', 'SVT', 'Anglais'];
  const periods = ['Trimestre 1', 'Trimestre 2', 'Trimestre 3', 'Contrôle continu'];

  const classStudents = mockStudents.filter(s => s.class === selectedClass);

  const handleGradeChange = (studentId: string, grade: string) => {
    setGrades(prev => ({
      ...prev,
      [studentId]: grade
    }));
  };

  const handleSave = () => {
    alert('Notes sauvegardées avec succès !');
  };

  const handlePublish = () => {
    alert('Notes publiées aux élèves et parents !');
  };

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
            <h1 className="font-bold text-gray-900">Saisie des notes</h1>
          </div>
          <ShpataaLogo size="sm" />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Selection Form */}
        <div className="bg-white rounded-lg p-4 space-y-4">
          <h2 className="font-medium text-gray-900">Configuration</h2>
          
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
              <Label htmlFor="subject">Matière</Label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="period">Période</Label>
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
            <div>
              <Label htmlFor="scale">Barème</Label>
              <Select value={gradeScale} onValueChange={setGradeScale}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="20">Sur 20</SelectItem>
                  <SelectItem value="10">Sur 10</SelectItem>
                  <SelectItem value="100">Sur 100</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div>
              <Label htmlFor="publish">Publier aux élèves/parents</Label>
              <p className="text-sm text-gray-600">Les notes seront visibles immédiatement</p>
            </div>
            <Switch
              id="publish"
              checked={publishToParents}
              onCheckedChange={setPublishToParents}
            />
          </div>
        </div>

        {/* Students Grades Table */}
        {selectedClass && selectedSubject && (
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-medium text-gray-900">
                {selectedSubject} - {selectedClass}
              </h2>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Plus className="w-4 h-4 mr-1" />
                  Ajouter élève
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="w-4 h-4 mr-1" />
                  Importer CSV
                </Button>
                <Button size="sm" variant="outline">
                  <Upload className="w-4 h-4 mr-1" />
                  Exporter
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              {classStudents.length > 0 ? (
                classStudents.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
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
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        placeholder="Note"
                        className={`w-16 h-8 text-center ${
                          grades[student.id] && parseFloat(grades[student.id]) < parseFloat(gradeScale) * 0.4 
                            ? 'border-red-500 bg-red-50' 
                            : grades[student.id] && parseFloat(grades[student.id]) < parseFloat(gradeScale) * 0.6
                            ? 'border-orange-500 bg-orange-50'
                            : ''
                        }`}
                        min="0"
                        max={gradeScale}
                        value={grades[student.id] || ''}
                        onChange={(e) => handleGradeChange(student.id, e.target.value)}
                      />
                      <span className="text-sm text-gray-500">/{gradeScale}</span>
                      {grades[student.id] && parseFloat(grades[student.id]) < parseFloat(gradeScale) * 0.4 && (
                        <div className="w-2 h-2 bg-red-500 rounded-full" title="Note très faible - Attention requise" />
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">Aucun élève trouvé pour cette classe</p>
                  <Button className="mt-2" variant="outline">
                    <Plus className="w-4 h-4 mr-1" />
                    Ajouter des élèves
                  </Button>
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
                  onClick={handlePublish}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Publier
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Quick Statistics */}
        {Object.keys(grades).length > 0 && (
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">Statistiques</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {Object.values(grades).filter(g => g && parseFloat(g) >= parseFloat(gradeScale) * 0.5).length}
                </p>
                <p className="text-xs text-gray-600">Au-dessus moyenne</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {Object.values(grades).length > 0 ? 
                    (Object.values(grades).reduce((acc, g) => acc + (g ? parseFloat(g) : 0), 0) / Object.values(grades).filter(g => g).length).toFixed(1) : 
                    '0'
                  }
                </p>
                <p className="text-xs text-gray-600">Moyenne classe</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {Object.values(grades).filter(g => g).length}
                </p>
                <p className="text-xs text-gray-600">Notes saisies</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}