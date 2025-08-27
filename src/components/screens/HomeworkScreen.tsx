import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, CheckCircle, AlertCircle, Plus, Filter, BookOpen, FileText, Download } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';

interface HomeworkScreenProps {
  onBack: () => void;
}

interface Homework {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: Date;
  assignedDate: Date;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';
  estimatedTime: number; // en minutes
  actualTime?: number;
  teacher: string;
  attachments?: string[];
  instructions?: string[];
  submission?: {
    content: string;
    submittedAt: Date;
    grade?: number;
    feedback?: string;
  };
}

export function HomeworkScreen({ onBack }: HomeworkScreenProps) {
  const [selectedHomework, setSelectedHomework] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');
  const [submissionText, setSubmissionText] = useState('');

  const homeworks: Homework[] = [
    {
      id: '1',
      title: 'Exercices Chapitre 5 - Fonctions',
      subject: 'Mathématiques',
      description: 'Résoudre les exercices 1 à 15 du chapitre sur les fonctions linéaires',
      dueDate: new Date(2025, 0, 23, 23, 59),
      assignedDate: new Date(2025, 0, 20, 10, 0),
      priority: 'high',
      status: 'pending',
      estimatedTime: 60,
      teacher: 'Mme Améganvi',
      instructions: [
        'Lire attentivement la leçon avant de commencer',
        'Montrer tous les calculs',
        'Vérifier vos réponses',
        'Soigner la présentation'
      ],
      attachments: ['Chapitre5_Exercices.pdf', 'Formulaire_Fonctions.pdf']
    },
    {
      id: '2',
      title: 'Dissertation - Le Romantisme',
      subject: 'Français',
      description: 'Rédigez une dissertation sur l\'évolution du mouvement romantique en France au XIXe siècle',
      dueDate: new Date(2025, 0, 26, 23, 59),
      assignedDate: new Date(2025, 0, 19, 14, 0),
      priority: 'medium',
      status: 'in-progress',
      estimatedTime: 180,
      actualTime: 45,
      teacher: 'M. Fall',
      instructions: [
        'Introduction avec problématique claire',
        'Plan en 3 parties minimum',
        'Utiliser au moins 3 références littéraires',
        'Conclusion avec ouverture'
      ],
      attachments: ['Consignes_Dissertation.pdf', 'Textes_Romantiques.pdf']
    },
    {
      id: '3',
      title: 'Fiche de lecture - Révolution française',
      subject: 'Histoire',
      description: 'Compléter la fiche de lecture sur la Révolution française de 1789',
      dueDate: new Date(2025, 0, 22, 23, 59),
      assignedDate: new Date(2025, 0, 18, 9, 0),
      priority: 'low',
      status: 'completed',
      estimatedTime: 45,
      actualTime: 50,
      teacher: 'Mme Ba',
      submission: {
        content: 'Fiche de lecture complétée avec analyse des causes et conséquences de la Révolution...',
        submittedAt: new Date(2025, 0, 21, 20, 30),
        grade: 16,
        feedback: 'Excellent travail ! Analyse très pertinente des événements.'
      }
    },
    {
      id: '4',
      title: 'Expérience - Lois de Newton',
      subject: 'Physique',
      description: 'Réaliser l\'expérience sur les lois de Newton et rédiger un compte-rendu',
      dueDate: new Date(2025, 0, 21, 23, 59),
      assignedDate: new Date(2025, 0, 15, 11, 0),
      priority: 'medium',
      status: 'overdue',
      estimatedTime: 90,
      teacher: 'M. Diop'
    }
  ];

  const filteredHomeworks = homeworks.filter(hw => {
    if (filter === 'pending') return hw.status === 'pending' || hw.status === 'in-progress';
    if (filter === 'completed') return hw.status === 'completed';
    if (filter === 'overdue') return hw.status === 'overdue';
    return true;
  }).sort((a, b) => {
    if (a.status === 'overdue' && b.status !== 'overdue') return -1;
    if (b.status === 'overdue' && a.status !== 'overdue') return 1;
    return a.dueDate.getTime() - b.dueDate.getTime();
  });

  const getStatusBadge = (status: string) => {
    const config = {
      pending: { label: 'À faire', color: 'bg-gray-100 text-gray-800' },
      'in-progress': { label: 'En cours', color: 'bg-blue-100 text-blue-800' },
      completed: { label: 'Terminé', color: 'bg-green-100 text-green-800' },
      overdue: { label: 'En retard', color: 'bg-red-100 text-red-800' }
    };
    return config[status as keyof typeof config] || config.pending;
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'border-green-400',
      medium: 'border-yellow-400',
      high: 'border-red-400'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const formatTimeRemaining = (dueDate: Date) => {
    const now = new Date();
    const diffInHours = (dueDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 0) return 'En retard';
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h restantes`;
    if (diffInHours < 48) return 'Demain';
    
    const days = Math.floor(diffInHours / 24);
    return `${days} jours`;
  };

  const getProgress = (homework: Homework) => {
    if (homework.status === 'completed') return 100;
    if (homework.status === 'pending') return 0;
    if (homework.actualTime && homework.estimatedTime) {
      return Math.min((homework.actualTime / homework.estimatedTime) * 100, 95);
    }
    return 25; // En cours par défaut
  };

  const handleSubmit = (homeworkId: string) => {
    alert(`Devoir soumis pour ${homeworkId}`);
    setSubmissionText('');
  };

  const totalHomeworks = homeworks.length;
  const completedHomeworks = homeworks.filter(hw => hw.status === 'completed').length;
  const overdueHomeworks = homeworks.filter(hw => hw.status === 'overdue').length;
  const pendingHomeworks = homeworks.filter(hw => hw.status === 'pending' || hw.status === 'in-progress').length;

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
            <h1 className="font-bold text-gray-900">Mes devoirs</h1>
            <p className="text-sm text-gray-600">{pendingHomeworks} à faire • {overdueHomeworks} en retard</p>
          </div>
          <Button 
            size="sm" 
            className="bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
          >
            <Plus className="w-4 h-4 mr-1" />
            Planning
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <p className="text-lg font-bold text-blue-600">{totalHomeworks}</p>
            <p className="text-xs text-blue-700">Total</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-lg">
            <p className="text-lg font-bold text-yellow-600">{pendingHomeworks}</p>
            <p className="text-xs text-yellow-700">À faire</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-lg font-bold text-green-600">{completedHomeworks}</p>
            <p className="text-xs text-green-700">Terminés</p>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <p className="text-lg font-bold text-red-600">{overdueHomeworks}</p>
            <p className="text-xs text-red-700">En retard</p>
          </div>
        </div>

        {/* Filter */}
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les devoirs</SelectItem>
            <SelectItem value="pending">À faire</SelectItem>
            <SelectItem value="completed">Terminés</SelectItem>
            <SelectItem value="overdue">En retard</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Homework List */}
      <div className="p-4">
        {!selectedHomework ? (
          <div className="space-y-3">
            {filteredHomeworks.map((homework) => {
              const statusConfig = getStatusBadge(homework.status);
              const progress = getProgress(homework);
              
              return (
                <div
                  key={homework.id}
                  className={`bg-white rounded-lg p-4 border-l-4 ${getPriorityColor(homework.priority)} cursor-pointer hover:shadow-md transition-shadow`}
                  onClick={() => setSelectedHomework(homework.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-gray-900">{homework.title}</h3>
                        <Badge className={statusConfig.color}>
                          {statusConfig.label}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{homework.subject} • {homework.teacher}</p>
                      <p className="text-sm text-gray-700">{homework.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{homework.dueDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{homework.estimatedTime}min</span>
                      </div>
                    </div>
                    <span className={`text-sm font-medium ${
                      homework.status === 'overdue' ? 'text-red-600' :
                      formatTimeRemaining(homework.dueDate).includes('h') ? 'text-orange-600' : 'text-gray-600'
                    }`}>
                      {formatTimeRemaining(homework.dueDate)}
                    </span>
                  </div>

                  {homework.status !== 'pending' && (
                    <div className="mb-2">
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                        <span>Progression</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  )}

                  {homework.submission?.grade && (
                    <div className="mt-2 p-2 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">
                          Note: {homework.submission.grade}/20
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            
            {filteredHomeworks.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="font-medium text-gray-900 mb-2">Aucun devoir</h3>
                <p className="text-gray-600 text-sm">
                  {filter === 'all' 
                    ? 'Vous n\'avez aucun devoir pour le moment'
                    : 'Aucun devoir ne correspond à ce filtre'
                  }
                </p>
              </div>
            )}
          </div>
        ) : (
          // Homework Detail View
          (() => {
            const homework = homeworks.find(hw => hw.id === selectedHomework);
            if (!homework) return null;

            const statusConfig = getStatusBadge(homework.status);

            return (
              <div className="space-y-4">
                {/* Back Button */}
                <Button 
                  variant="ghost" 
                  onClick={() => setSelectedHomework(null)}
                  className="mb-4"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour à la liste
                </Button>

                {/* Homework Header */}
                <div className="bg-white rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-xl font-bold text-gray-900">{homework.title}</h1>
                        <Badge className={statusConfig.color}>
                          {statusConfig.label}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-2">{homework.subject} • {homework.teacher}</p>
                      <p className="text-gray-800">{homework.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Date limite</p>
                      <p className="font-medium text-gray-900">
                        {homework.dueDate.toLocaleString('fr-FR', { 
                          day: 'numeric', 
                          month: 'long', 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Temps estimé</p>
                      <p className="font-medium text-gray-900">{homework.estimatedTime} minutes</p>
                    </div>
                  </div>
                </div>

                {/* Instructions */}
                {homework.instructions && (
                  <div className="bg-white rounded-lg p-6">
                    <h2 className="font-medium text-gray-900 mb-3">Instructions</h2>
                    <div className="space-y-2">
                      {homework.instructions.map((instruction, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[var(--schuldata-primary)] rounded-full mt-2 flex-shrink-0" />
                          <p className="text-sm text-gray-700">{instruction}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Attachments */}
                {homework.attachments && (
                  <div className="bg-white rounded-lg p-6">
                    <h2 className="font-medium text-gray-900 mb-3">Fichiers joints</h2>
                    <div className="space-y-2">
                      {homework.attachments.map((attachment, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <FileText className="w-5 h-5 text-blue-600" />
                          <span className="flex-1 text-sm text-gray-900">{attachment}</span>
                          <Button size="sm" variant="outline">
                            <Download className="w-4 h-4 mr-1" />
                            Télécharger
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Submission Area */}
                {homework.status !== 'completed' && (
                  <div className="bg-white rounded-lg p-6">
                    <h2 className="font-medium text-gray-900 mb-3">Mon travail</h2>
                    <Textarea
                      placeholder="Rédigez votre réponse ici ou décrivez votre travail..."
                      value={submissionText}
                      onChange={(e) => setSubmissionText(e.target.value)}
                      className="mb-4"
                      rows={6}
                    />
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Plus className="w-4 h-4 mr-1" />
                          Joindre fichier
                        </Button>
                      </div>
                      
                      <Button 
                        onClick={() => handleSubmit(homework.id)}
                        disabled={!submissionText.trim()}
                        className="bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                      >
                        Rendre le devoir
                      </Button>
                    </div>
                  </div>
                )}

                {/* Submission Result */}
                {homework.submission && (
                  <div className="bg-white rounded-lg p-6">
                    <h2 className="font-medium text-gray-900 mb-3">Travail rendu</h2>
                    
                    <div className="p-4 bg-gray-50 rounded-lg mb-4">
                      <p className="text-sm text-gray-800">{homework.submission.content}</p>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      <span>Rendu le {homework.submission.submittedAt.toLocaleDateString('fr-FR')}</span>
                      {homework.submission.grade && (
                        <span className="font-medium text-green-600">
                          Note: {homework.submission.grade}/20
                        </span>
                      )}
                    </div>

                    {homework.submission.feedback && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h3 className="font-medium text-green-900 mb-2">Commentaire du professeur</h3>
                        <p className="text-sm text-green-800">{homework.submission.feedback}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()
        )}
      </div>
    </div>
  );
}