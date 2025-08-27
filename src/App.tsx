import React, { useState } from 'react';
import { useAppRouter, AppScreen, UserRole } from './components/AppRouter';
import { AuthScreens } from './components/AuthScreens';
import { TeacherDashboard } from './components/TeacherDashboard';
import { DirectorDashboard } from './components/dashboards/DirectorDashboard';
import { MinistryDashboard } from './components/dashboards/MinistryDashboard';
import { ParentDashboard } from './components/dashboards/ParentDashboard';
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { StudentProfile } from './components/StudentProfile';
import { EnterGrades } from './components/teacher/EnterGrades';
import { AttendanceTracker } from './components/teacher/AttendanceTracker';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { TeacherAlertsScreen } from './components/screens/TeacherAlertsScreen';
import { ImportFileScreen } from './components/screens/ImportFileScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { MessagingScreen } from './components/screens/MessagingScreen';
import { HomeworkScreen } from './components/screens/HomeworkScreen';
import { ReportsScreen } from './components/screens/ReportsScreen';
import { ChatBot } from './components/ChatBot';
import { BottomNavigation } from './components/BottomNavigation';
import { Student } from './components/mockData';
import { LogoTest } from './components/LogoTest';

export default function App() {
  const { navState, navigate, goBack, login, logout } = useAppRouter();

  const handleNavItemClick = (itemId: string) => {
    switch (itemId) {
      case 'home':
        if (navState.userRole) {
          navigate(`${navState.userRole}-dashboard` as AppScreen);
        }
        break;
      case 'students':
        navigate('teacher-alerts');
        break;
      case 'notifications':
        navigate('notifications');
        break;
      case 'settings':
        navigate('settings');
        break;
      case 'messages':
        if (navState.userRole === 'parent') {
          navigate('parent-messages');
        } else if (navState.userRole === 'student') {
          navigate('student-messages');
        } else {
          navigate('messaging');
        }
        break;
      case 'progress':
        if (navState.userRole === 'parent') {
          navigate('parent-progress');
        } else if (navState.userRole === 'student') {
          navigate('student-progress');
        }
        break;
      case 'homework':
        navigate('student-homework');
        break;
      case 'at-risk':
        navigate('at-risk-students');
        break;
      case 'classrooms':
        navigate('vulnerable-classrooms');
        break;
      case 'reports':
        if (navState.userRole === 'director') {
          navigate('director-reports');
        } else if (navState.userRole === 'ministry') {
          navigate('ministry-reports');
        }
        break;
      case 'map':
        navigate('critical-zones');
        break;
      case 'profiles':
        navigate('female-profiles');
        break;
      case 'import':
        navigate('import-file');
        break;
      default:
        alert(`Navigation vers: ${itemId}`);
    }
  };

  const handleStudentClick = (student: Student) => {
    navigate('student-profile', { selectedStudent: student });
  };

  const handleGenericNavigation = (screen: string, options?: any) => {
    navigate(screen as AppScreen, options);
  };

  const getUserName = () => {
    if (!navState.userRole) return '';
    
    const names = {
      teacher: 'Kossi Agbeko',
      student: 'Akossiwa',
      parent: 'Mme Adzogble',
      director: 'M. Agbeko',
      ministry: 'Dr. Tchalla'
    };
    
    return names[navState.userRole] || '';
  };

  // Render current screen
  const renderCurrentScreen = () => {
    if (!navState.isAuthenticated) {
      return <AuthScreens onLogin={login} />;
    }

    switch (navState.currentScreen) {
      // Test route for logo
      case 'logo-test':
        return <LogoTest />;
      
      // Dashboard screens
      case 'teacher-dashboard':
        return <TeacherDashboard onStudentClick={handleStudentClick} />;
      
      case 'director-dashboard':
        return <DirectorDashboard onNavigate={handleGenericNavigation} />;
      
      case 'ministry-dashboard':
        return <MinistryDashboard onNavigate={handleGenericNavigation} />;
      
      case 'parent-dashboard':
        return <ParentDashboard onNavigate={handleGenericNavigation} />;
      
      case 'student-dashboard':
        return <StudentDashboard onNavigate={handleGenericNavigation} />;

      // Teacher flows
      case 'enter-grades':
        return <EnterGrades onBack={goBack} />;
      
      case 'attendance':
        return <AttendanceTracker onBack={goBack} />;

      // Student profile
      case 'student-profile':
        if (navState.selectedStudent) {
          return <StudentProfile student={navState.selectedStudent} onBack={goBack} />;
        }
        return <div className="p-4">Étudiant non trouvé</div>;

      // Complete functional screens
      case 'notifications':
        return <NotificationsScreen onBack={goBack} userRole={navState.userRole || 'teacher'} />;
      
      case 'teacher-alerts':
        return <TeacherAlertsScreen onBack={goBack} onStudentClick={handleStudentClick} />;
      
      case 'import-file':
        return <ImportFileScreen onBack={goBack} />;
      
      case 'settings':
        return <SettingsScreen onBack={goBack} onLogout={logout} userRole={navState.userRole || 'teacher'} />;

      // Messaging screens
      case 'messaging':
      case 'parent-messages':
      case 'student-messages':
        return <MessagingScreen onBack={goBack} userRole={navState.userRole || 'teacher'} />;

      // Homework screen
      case 'student-homework':
        return <HomeworkScreen onBack={goBack} />;

      // Reports screens
      case 'director-reports':
        return <ReportsScreen onBack={goBack} userRole="director" />;
      
      case 'ministry-reports':
        return <ReportsScreen onBack={goBack} userRole="ministry" />;

      // Enhanced complete screens
      case 'at-risk-students':
        return (
          <div className="pb-20 min-h-screen bg-gray-50">
            <div className="bg-white px-4 py-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button onClick={goBack} className="p-2 hover:bg-gray-100 rounded">
                  ←
                </button>
                <h1 className="font-bold text-gray-900">Élèves à risque</h1>
              </div>
            </div>
            <div className="p-4">
              <div className="bg-white rounded-lg p-6 text-center mb-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h2 className="font-bold text-gray-900 mb-2">35 élèves nécessitent un suivi</h2>
                <p className="text-gray-600 mb-4">Analyse IA des profils de décrochage potentiel</p>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-red-50 rounded">
                    <p className="text-lg font-bold text-red-600">12</p>
                    <p className="text-xs text-red-700">Risque élevé</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded">
                    <p className="text-lg font-bold text-orange-600">18</p>
                    <p className="text-xs text-orange-700">Risque moyen</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded">
                    <p className="text-lg font-bold text-yellow-600">5</p>
                    <p className="text-xs text-yellow-700">À surveiller</p>
                  </div>
                </div>
              </div>
              
              {/* Students List */}
              <div className="space-y-3">
                {[
                  { name: 'Akossiwa Adzogble', class: '3ème A', risk: 'high', score: 85, issue: 'Absences répétées' },
                  { name: 'Fafali Kouassi', class: '2nde B', risk: 'medium', score: 62, issue: 'Chute des notes' },
                  { name: 'Afi Agbeko', class: '1ère C', risk: 'medium', score: 58, issue: 'Désengagement' },
                  { name: 'Mawulolo Tchalla', class: '3ème B', risk: 'low', score: 35, issue: 'Retards matinaux' }
                ].map((student, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 border-l-4 border-l-red-500">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium text-gray-900">{student.name}</h3>
                        <p className="text-sm text-gray-600">{student.class}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-red-600">{student.score}</span>
                        <p className="text-xs text-gray-500">Score IA</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{student.issue}</p>
                    <div className="flex gap-2">
                      <button 
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                        onClick={() => alert(`Voir profil ${student.name}`)}
                      >
                        Voir profil
                      </button>
                      <button 
                        className="px-3 py-1 bg-green-100 text-green-800 rounded text-xs"
                        onClick={() => alert(`Contacter parents ${student.name}`)}
                      >
                        Contacter parents
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'vulnerable-classrooms':
        return (
          <div className="pb-20 min-h-screen bg-gray-50">
            <div className="bg-white px-4 py-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button onClick={goBack} className="p-2 hover:bg-gray-100 rounded">
                  ←
                </button>
                <h1 className="font-bold text-gray-900">Salles vulnérables</h1>
              </div>
            </div>
            <div className="p-4 space-y-4">
              <div className="bg-white rounded-lg p-4 mb-4">
                <h2 className="font-medium text-gray-900 mb-3">Analyse par salle</h2>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-red-50 rounded">
                    <p className="text-lg font-bold text-red-600">3</p>
                    <p className="text-sm text-red-700">Salles prioritaires</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded">
                    <p className="text-lg font-bold text-orange-600">7</p>
                    <p className="text-sm text-orange-700">À surveiller</p>
                  </div>
                </div>
              </div>

              {[
                { name: '3ème A', risk: 'high', students: 8, total: 25, teacher: 'Mme Agbeko', issues: ['Absentéisme élevé', 'Chute des notes'] },
                { name: '2nde B', risk: 'medium', students: 4, total: 28, teacher: 'M. Kouassi', issues: ['Retards fréquents', 'Désengagement'] },
                { name: '1ère C', risk: 'low', students: 2, total: 22, teacher: 'Mme Adzogble', issues: ['Quelques difficultés en sciences'] }
              ].map((classroom) => (
                <div key={classroom.name} className="bg-white rounded-lg p-4 border-l-4 border-l-red-500">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900">{classroom.name}</h3>
                      <p className="text-sm text-gray-600">{classroom.teacher}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${
                      classroom.risk === 'high' ? 'bg-red-100 text-red-800' :
                      classroom.risk === 'medium' ? 'bg-orange-100 text-orange-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {classroom.risk === 'high' ? 'Risque élevé' :
                       classroom.risk === 'medium' ? 'Risque moyen' : 'À surveiller'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">
                    {classroom.students}/{classroom.total} élèves à risque ({Math.round((classroom.students/classroom.total)*100)}%)
                  </p>
                  <div className="mb-3">
                    <p className="text-xs font-medium text-gray-700 mb-1">Problèmes identifiés :</p>
                    <div className="flex flex-wrap gap-1">
                      {classroom.issues.map((issue, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {issue}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                      onClick={() => alert(`Plan d'action ${classroom.name}`)}
                    >
                      Plan d'action
                    </button>
                    <button 
                      className="px-3 py-1 bg-purple-100 text-purple-800 rounded text-xs"
                      onClick={() => alert(`Détails ${classroom.name}`)}
                    >
                      Voir détails
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'critical-zones':
        return (
          <div className="pb-20 min-h-screen bg-gray-50">
            <div className="bg-white px-4 py-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button onClick={goBack} className="p-2 hover:bg-gray-100 rounded">
                  ←
                </button>
                <h1 className="font-bold text-gray-900">Zones critiques nationales</h1>
              </div>
            </div>
            <div className="p-4">
              <div className="bg-white rounded-lg p-4 mb-4">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg h-48 flex items-center justify-center mb-4">
                  <div className="text-center">
                    <span className="text-4xl mb-2 block">🗺️</span>
                    <p className="text-gray-700 font-medium">Carte interactive du Togo</p>
                    <p className="text-sm text-gray-600">12 zones critiques identifiées</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-red-50 rounded">
                    <p className="text-xl font-bold text-red-600">12</p>
                    <p className="text-sm text-red-700">Zones critiques</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded">
                    <p className="text-xl font-bold text-blue-600">1,150</p>
                    <p className="text-sm text-blue-700">Établissements</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded">
                    <p className="text-xl font-bold text-purple-600">485</p>
                    <p className="text-sm text-purple-700">Profils à risque</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                              {[
                { region: 'Lomé Commune', risk: 'high', schools: 45, students: 142, priority: 1, budget: '800k FCFA' },
                { region: 'Kara', risk: 'high', schools: 32, students: 98, priority: 2, budget: '600k FCFA' },
                { region: 'Sokodé', risk: 'medium', schools: 28, students: 76, priority: 3, budget: '400k FCFA' },
                { region: 'Kpalimé', risk: 'medium', schools: 24, students: 54, priority: 4, budget: '350k FCFA' }
              ].map((zone) => (
                  <div key={zone.region} className="bg-white rounded-lg p-4 border-l-4 border-l-red-500">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-medium text-gray-900">{zone.region}</h3>
                        <p className="text-sm text-gray-600">{zone.schools} établissements</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">{zone.students}</p>
                        <p className="text-xs text-gray-600">élèves à risque</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-gray-600">Priorité d'intervention</p>
                        <p className="font-medium text-gray-900">#{zone.priority}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Budget estimé</p>
                        <p className="font-medium text-gray-900">{zone.budget}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        className="px-3 py-1 bg-red-100 text-red-800 rounded text-xs"
                        onClick={() => alert(`Plan d'intervention ${zone.region}`)}
                      >
                        Plan d'intervention
                      </button>
                      <button 
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                        onClick={() => alert(`Détails ${zone.region}`)}
                      >
                        Voir détails
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'female-profiles':
        return (
          <div className="pb-20 min-h-screen bg-gray-50">
            <div className="bg-white px-4 py-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button onClick={goBack} className="p-2 hover:bg-gray-100 rounded">
                  ←
                </button>
                <h1 className="font-bold text-gray-900">Profils féminins prioritaires</h1>
              </div>
            </div>
            <div className="p-4">
              <div className="bg-white rounded-lg p-4 mb-4">
                <h2 className="font-medium text-gray-900 mb-3">485 profils analysés par l'IA</h2>
                <div className="grid grid-cols-3 gap-3 text-center mb-4">
                  <div className="p-3 bg-purple-50 rounded">
                    <p className="text-lg font-bold text-purple-600">156</p>
                    <p className="text-xs text-purple-700">Priorité haute</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded">
                    <p className="text-lg font-bold text-blue-600">234</p>
                    <p className="text-xs text-blue-700">Priorité moyenne</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded">
                    <p className="text-lg font-bold text-green-600">95</p>
                    <p className="text-xs text-green-700">Suivi standard</p>
                  </div>
                </div>
                
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    💡 <strong>IA Insight :</strong> 89% des profils prioritaires bénéficieraient d'une bourse d'études pour réduire le risque de décrochage.
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                              {[
                { id: '001', score: 95, region: 'Lomé', status: 'pending', risk: 'Précarité financière', potential: 'Excellence académique' },
                { id: '002', score: 88, region: 'Kara', status: 'approved', risk: 'Transport scolaire', potential: 'Leadership naturel' },
                { id: '003', score: 82, region: 'Sokodé', status: 'pending', risk: 'Charge familiale', potential: 'Motivation élevée' },
                { id: '004', score: 78, region: 'Kpalimé', status: 'reviewing', risk: 'Isolement géographique', potential: 'Persévérance' }
              ].map((profile) => (
                  <div key={profile.id} className="bg-white rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-white font-medium">
                          {profile.score}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">Profil #{profile.id}</h3>
                          <p className="text-sm text-gray-600">Région: {profile.region}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        profile.status === 'approved' ? 'bg-green-100 text-green-800' : 
                        profile.status === 'reviewing' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {profile.status === 'approved' ? 'Bourse approuvée' : 
                         profile.status === 'reviewing' ? 'En révision' :
                         'En attente'}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-xs font-medium text-red-700 mb-1">Facteur de risque</p>
                        <p className="text-sm text-gray-800">{profile.risk}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-green-700 mb-1">Potentiel identifié</p>
                        <p className="text-sm text-gray-800">{profile.potential}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button 
                        className="px-3 py-1 bg-purple-100 text-purple-800 rounded text-xs"
                        onClick={() => alert(`Voir profil complet ${profile.id}`)}
                      >
                        Profil complet
                      </button>
                      {profile.status === 'pending' && (
                        <button 
                          className="px-3 py-1 bg-green-100 text-green-800 rounded text-xs"
                          onClick={() => alert(`Approuver bourse ${profile.id}`)}
                        >
                          Approuver bourse
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      // Enhanced parent and student progress screens
      case 'parent-progress':
        return (
          <div className="pb-20 min-h-screen bg-gray-50">
            <div className="bg-white px-4 py-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button onClick={goBack} className="p-2 hover:bg-gray-100 rounded">
                  ←
                </button>
                <h1 className="font-bold text-gray-900">Progression d'Akossiwa</h1>
              </div>
            </div>
            <div className="p-4">
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-white font-medium">
                    AA
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900">Akossiwa Adzogble</h2>
                    <p className="text-sm text-gray-600">3ème A • Lycée de Tokoin</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">12.5</p>
                  <p className="text-sm text-gray-600">Moyenne générale</p>
                  <p className="text-xs text-green-600">+0.3 ce mois</p>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">92%</p>
                  <p className="text-sm text-gray-600">Assiduité</p>
                  <p className="text-xs text-gray-600">Stable</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 mb-4">
                <h3 className="font-medium text-gray-900 mb-3">Notes par matière</h3>
                <div className="space-y-3">
                  {[
                    { subject: 'Mathématiques', grade: 14, trend: 'up', teacher: 'Mme Agbeko' },
                    { subject: 'Français', grade: 12, trend: 'stable', teacher: 'M. Kouassi' },
                    { subject: 'Histoire', grade: 15, trend: 'up', teacher: 'Mme Adzogble' },
                    { subject: 'Sciences', grade: 10, trend: 'down', teacher: 'M. Tchalla' }
                  ].map((item) => (
                    <div key={item.subject} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-gray-900">{item.subject}</p>
                        <p className="text-xs text-gray-600">{item.teacher}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{item.grade}/20</span>
                        <span className={`text-sm ${
                          item.trend === 'up' ? 'text-green-600' :
                          item.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {item.trend === 'up' ? '↗' : item.trend === 'down' ? '↘' : '→'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-3">Recommandations IA</h3>
                <div className="space-y-2">
                  <div className="p-3 bg-green-50 rounded border border-green-200">
                    <p className="text-sm text-green-800">✅ Excellente progression en mathématiques, continuez le soutien</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded border border-orange-200">
                    <p className="text-sm text-orange-800">⚠️ Attention à la baisse en sciences, envisager un tutorat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'student-progress':
        return (
          <div className="pb-20 min-h-screen bg-gray-50">
            <div className="bg-white px-4 py-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button onClick={goBack} className="p-2 hover:bg-gray-100 rounded">
                  ←
                </button>
                <h1 className="font-bold text-gray-900">Mes progrès détaillés</h1>
              </div>
            </div>
            <div className="p-4">
              <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-4 mb-4 text-center">
                <span className="text-2xl mb-2 block">🎉</span>
                <h2 className="font-bold text-gray-900 mb-1">Félicitations Akossiwa !</h2>
                <p className="text-sm text-gray-700">+0.7 points de progression cette année</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-purple-600">12.5</p>
                  <p className="text-sm text-gray-600">Moyenne actuelle</p>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">13.0</p>
                  <p className="text-sm text-gray-600">Objectif mensuel</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 mb-4">
                <h3 className="font-medium text-gray-900 mb-3">Évolution cette année</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-gray-600">Septembre 2024</span>
                    <span className="font-medium">11.8</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded">
                    <span className="text-gray-600">Janvier 2025</span>
                    <span className="font-medium text-purple-600">12.5</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 mb-4">
                <h3 className="font-medium text-gray-900 mb-3">Mes forces</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 bg-green-50 rounded">
                    <span className="text-lg">💪</span>
                    <span className="text-sm text-green-800">Assiduité exemplaire (92%)</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 rounded">
                    <span className="text-lg">📚</span>
                    <span className="text-sm text-blue-800">Progression constante en maths</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-purple-50 rounded">
                    <span className="text-lg">🎯</span>
                    <span className="text-sm text-purple-800">Motivation élevée détectée par l'IA</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-3">Récompenses obtenues</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-yellow-50 rounded text-center">
                    <span className="text-2xl block mb-1">🏆</span>
                    <p className="text-xs font-medium">Meilleure progression</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded text-center">
                    <span className="text-2xl block mb-1">📚</span>
                    <p className="text-xs font-medium">Assiduité exemplaire</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded text-center">
                    <span className="text-2xl block mb-1">⭐</span>
                    <p className="text-xs font-medium">Élève modèle</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded text-center">
                    <span className="text-2xl block mb-1">🎯</span>
                    <p className="text-xs font-medium">Objectif atteint</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="pb-20 min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚧</span>
              </div>
              <h1 className="font-bold text-gray-900 mb-2">Page en construction</h1>
              <p className="text-gray-600 mb-6">Cette fonctionnalité sera bientôt disponible</p>
              <button 
                onClick={goBack}
                className="px-6 py-2 bg-[var(--schuldata-primary)] text-white rounded-lg hover:bg-[var(--schuldata-primary)]/90"
              >
                Retour
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      {renderCurrentScreen()}
      
      {/* ChatBot - Available everywhere when authenticated */}
      {navState.isAuthenticated && navState.userRole && (
        <ChatBot 
          userRole={navState.userRole} 
          userName={getUserName()}
        />
      )}
      
      {/* Bottom Navigation - Only show when authenticated and not on auth screens */}
      {navState.isAuthenticated && navState.userRole && (
        <BottomNavigation
          role={navState.userRole}
          activeItem="home"
          onItemClick={handleNavItemClick}
        />
      )}
    </>
  );
}