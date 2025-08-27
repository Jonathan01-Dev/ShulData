import React, { useState } from 'react';
import { Button } from './ui/button';
import { AttendanceTracker } from './teacher/AttendanceTracker';
import { EnterGrades } from './teacher/EnterGrades';
import { AttendanceOverview } from './teacher/AttendanceOverview';
import { GradesOverview } from './teacher/GradesOverview';

export function TeacherNavigation() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'attendance':
        return <AttendanceTracker onBack={() => setCurrentView('dashboard')} />;
      case 'enter-grades':
        return <EnterGrades onBack={() => setCurrentView('dashboard')} />;
      case 'attendance-overview':
        return <AttendanceOverview onBack={() => setCurrentView('dashboard')} />;
      case 'grades-overview':
        return <GradesOverview onBack={() => setCurrentView('dashboard')} />;
      default:
        return (
          <div className="p-4 space-y-4">
            <h1 className="text-2xl font-bold">Navigation du Professeur</h1>
            <div className="grid grid-cols-2 gap-4">
              <Button onClick={() => setCurrentView('attendance')}>
                Faire l'appel
              </Button>
              <Button onClick={() => setCurrentView('enter-grades')}>
                Saisir notes
              </Button>
              <Button onClick={() => setCurrentView('attendance-overview')}>
                Vue présences
              </Button>
              <Button onClick={() => setCurrentView('grades-overview')}>
                Vue notes
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderView()}
    </div>
  );
}
