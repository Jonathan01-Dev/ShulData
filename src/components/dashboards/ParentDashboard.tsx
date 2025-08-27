import { Bell, MessageSquare, TrendingUp, Calendar, Settings, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { KPICard } from '../KPICard';
import { ShpataaLogo } from '../ShpataaLogo';

interface ParentDashboardProps {
  onNavigate: (screen: string, options?: any) => void;
}

export function ParentDashboard({ onNavigate }: ParentDashboardProps) {
  const childData = {
    name: 'Aminata',
    class: '3ème A',
    averageGrade: 12.5,
    attendance: 92,
    absences: 3,
    tardiness: 1
  };

  const recentNotifications = [
    {
      id: '1',
      type: 'grade',
      message: 'Nouvelle note en mathématiques : 14/20',
      time: '2h',
      read: false
    },
    {
      id: '2',
      type: 'absence',
      message: 'Absence signalée aujourd\'hui',
      time: '5h',
      read: false
    },
    {
      id: '3',
      type: 'message',
      message: 'Message de Mme Améganvi disponible',
      time: '1j',
      read: true
    }
  ];

  const recentMessages = [
    {
      id: '1',
      from: 'Mme Améganvi - Mathématiques',
      subject: 'Progrès d\'Aminata',
      preview: 'Bonjour, je souhaitais vous informer des progrès...',
      time: '2h',
      read: false
    },
    {
      id: '2',
      from: 'M. Fall - Français',
      subject: 'Devoir à rendre',
      preview: 'N\'oubliez pas le devoir de français pour vendredi...',
      time: '1j',
      read: true
    }
  ];

  return (
    <div className="pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <ShpataaLogo size="md" />
            <div>
              <h1 className="font-bold text-gray-900">Mme Diallo</h1>
              <p className="text-sm text-gray-600">Parent d'{childData.name}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Child Progress Overview */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-white font-medium">
              AD
            </div>
            <div>
              <h2 className="font-bold text-gray-900">{childData.name}</h2>
                              <p className="text-sm text-gray-600">{childData.class} • Lycée de Tokoin</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <KPICard
              title="Moyenne générale"
              value={childData.averageGrade}
              icon={TrendingUp}
              trend="up"
              trendValue="0.3"
              onClick={() => onNavigate('parent-progress')}
            />
            <KPICard
              title="Assiduité"
              value={`${childData.attendance}%`}
              icon={Calendar}
              trend="stable"
              trendValue="0%"
              onClick={() => onNavigate('parent-progress')}
            />
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Notifications récentes</h2>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate('notifications')}
            >
              Voir toutes
            </Button>
          </div>
          
          <div className="space-y-3">
            {recentNotifications.map((notification) => (
              <div 
                key={notification.id}
                className={`p-3 rounded-lg border cursor-pointer hover:bg-gray-50 ${
                  !notification.read ? 'bg-blue-50 border-blue-200' : 'border-gray-200'
                }`}
                onClick={() => onNavigate('notifications', { selectedNotification: notification })}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      notification.type === 'grade' ? 'bg-green-500' :
                      notification.type === 'absence' ? 'bg-red-500' : 'bg-blue-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">Il y a {notification.time}</p>
                    </div>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Bell className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-yellow-800 font-medium">Alerte : 3 absences cette semaine</p>
                <p className="text-xs text-yellow-700 mt-1">Nous recommandons de contacter l'école</p>
                <div className="flex gap-2 mt-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-7 text-xs"
                    onClick={() => onNavigate('parent-messages')}
                  >
                    Contacter l'école
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-7 text-xs"
                    onClick={() => alert('Accusé de réception envoyé')}
                  >
                    Accuser réception
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900">Messages des enseignants</h2>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onNavigate('parent-messages')}
            >
              Voir tous
            </Button>
          </div>
          
          <div className="space-y-3">
            {recentMessages.map((message) => (
              <div 
                key={message.id}
                className={`p-3 rounded-lg border cursor-pointer hover:bg-gray-50 ${
                  !message.read ? 'bg-blue-50 border-blue-200' : 'border-gray-200'
                }`}
                onClick={() => onNavigate('parent-messages', { selectedMessage: message })}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-gray-900 text-sm">{message.from}</h3>
                  <span className="text-xs text-gray-500">{message.time}</span>
                </div>
                <h4 className="text-sm text-gray-700 mb-1">{message.subject}</h4>
                <p className="text-xs text-gray-600">{message.preview}</p>
                {!message.read && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg p-4">
          <h2 className="font-medium text-gray-900 mb-3">Actions rapides</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => onNavigate('parent-messages')}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm">Contacter école</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => onNavigate('parent-progress')}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm">Voir progrès</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => onNavigate('parent-settings')}
            >
              <Settings className="w-5 h-5" />
              <span className="text-sm">Préférences</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => alert('Appel en cours...')}
            >
              <Phone className="w-5 h-5" />
              <span className="text-sm">Appel urgence</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}