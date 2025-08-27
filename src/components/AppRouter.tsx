import React, { useState } from 'react';

export type UserRole = 'student' | 'parent' | 'teacher' | 'director' | 'ministry';

export type AppScreen = 
  // Auth screens
  | 'login' | 'register' | 'forgot-password'
  // Dashboard screens
  | 'teacher-dashboard' | 'director-dashboard' | 'ministry-dashboard' 
  | 'parent-dashboard' | 'student-dashboard'
  // Teacher flows
  | 'enter-grades' | 'attendance' | 'import-file' | 'teacher-alerts'
  // General screens
  | 'student-profile' | 'notifications' | 'messaging' | 'settings'
  // Director screens
  | 'at-risk-students' | 'vulnerable-classrooms' | 'director-reports'
  // Ministry screens
  | 'critical-zones' | 'female-profiles' | 'ministry-reports' | 'scholarships'
  // Student screens
  | 'student-progress' | 'student-homework' | 'student-messages'
  // Parent screens
  | 'parent-progress' | 'parent-messages' | 'parent-settings';

interface NavigationState {
  currentScreen: AppScreen;
  userRole: UserRole | null;
  isAuthenticated: boolean;
  selectedStudent?: any;
  previousScreen?: AppScreen;
}

export function useAppRouter() {
  const [navState, setNavState] = useState<NavigationState>({
    currentScreen: 'login',
    userRole: null,
    isAuthenticated: false
  });

  const navigate = (screen: AppScreen, options?: { selectedStudent?: any; replace?: boolean }) => {
    setNavState(prev => ({
      ...prev,
      previousScreen: options?.replace ? prev.previousScreen : prev.currentScreen,
      currentScreen: screen,
      selectedStudent: options?.selectedStudent || prev.selectedStudent
    }));
  };

  const goBack = () => {
    if (navState.previousScreen) {
      setNavState(prev => ({
        ...prev,
        currentScreen: prev.previousScreen!,
        previousScreen: undefined
      }));
    }
  };

  const login = (role: UserRole) => {
    setNavState(prev => ({
      ...prev,
      userRole: role,
      isAuthenticated: true,
      currentScreen: `${role}-dashboard` as AppScreen
    }));
  };

  const logout = () => {
    setNavState({
      currentScreen: 'login',
      userRole: null,
      isAuthenticated: false
    });
  };

  return {
    navState,
    navigate,
    goBack,
    login,
    logout
  };
}