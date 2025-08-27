import { Home, Users, Bell, FileText, Settings, Map, BookOpen, MessageSquare } from 'lucide-react';

interface NavItem {
  icon: React.ComponentType<any>;
  label: string;
  id: string;
  active?: boolean;
}

interface BottomNavigationProps {
  role: 'student' | 'parent' | 'teacher' | 'director' | 'ministry';
  activeItem: string;
  onItemClick: (itemId: string) => void;
}

export function BottomNavigation({ role, activeItem, onItemClick }: BottomNavigationProps) {
  const navigationItems: Record<string, NavItem[]> = {
    student: [
      { icon: Home, label: 'Accueil', id: 'home' },
      { icon: BookOpen, label: 'Progrès', id: 'progress' },
      { icon: FileText, label: 'Devoirs', id: 'homework' },
      { icon: MessageSquare, label: 'Messages', id: 'messages' },
      { icon: Settings, label: 'Paramètres', id: 'settings' }
    ],
    parent: [
      { icon: Home, label: 'Accueil', id: 'home' },
      { icon: BookOpen, label: 'Progression', id: 'progress' },
      { icon: MessageSquare, label: 'Messages', id: 'messages' },
      { icon: Settings, label: 'Réglages', id: 'settings' },
      { icon: Bell, label: 'Aide', id: 'help' }
    ],
    teacher: [
      { icon: Home, label: 'Accueil', id: 'home' },
      { icon: Users, label: 'Mes élèves', id: 'students' },
      { icon: FileText, label: 'Import', id: 'import' },
      { icon: Bell, label: 'Notifications', id: 'notifications' },
      { icon: Settings, label: 'Paramètres', id: 'settings' }
    ],
    director: [
      { icon: Home, label: 'Accueil', id: 'home' },
      { icon: Users, label: 'Salles', id: 'classrooms' },
      { icon: Bell, label: 'Élèves à risque', id: 'at-risk' },
      { icon: FileText, label: 'Rapports', id: 'reports' },
      { icon: Settings, label: 'Paramètres', id: 'settings' }
    ],
    ministry: [
      { icon: Home, label: 'Accueil', id: 'home' },
      { icon: Map, label: 'Carte', id: 'map' },
      { icon: Users, label: 'Profils', id: 'profiles' },
      { icon: FileText, label: 'Rapports', id: 'reports' },
      { icon: Settings, label: 'Paramètres', id: 'settings' }
    ]
  };

  const items = navigationItems[role] || [];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom">
      <div className="flex justify-between max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={`flex flex-col items-center p-2 min-h-[44px] min-w-[44px] rounded-lg transition-colors ${
                isActive 
                  ? 'text-[var(--schuldata-primary)] bg-[var(--schuldata-light-purple)]' 
                  : 'text-gray-600 hover:text-[var(--schuldata-primary)]'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}