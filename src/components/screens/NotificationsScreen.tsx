import React, { useState } from 'react';
import { ArrowLeft, Bell, MessageCircle, AlertTriangle, CheckCircle, Filter, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';

interface NotificationsScreenProps {
  onBack: () => void;
  userRole: string;
}

export function NotificationsScreen({ onBack, userRole }: NotificationsScreenProps) {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const notifications = [
    {
      id: '1',
      type: 'alert',
      title: 'Élève à risque détecté',
      message: 'Aminata Diallo présente 3 absences cette semaine',
      time: '2h',
      read: false,
      priority: 'high',
      student: 'Aminata Diallo',
      class: '3ème A'
    },
    {
      id: '2',
      type: 'grade',
      title: 'Nouvelle note saisie',
      message: 'Note de mathématiques ajoutée pour la classe 2nde B',
      time: '4h',
      read: false,
      priority: 'medium'
    },
    {
      id: '3',
      type: 'message',
      title: 'Message de parent',
      message: 'Mme Diallo souhaite un rendez-vous pour discuter des progrès d\'Aminata',
      time: '6h',
      read: true,
      priority: 'medium'
    },
    {
      id: '4',
      type: 'system',
      title: 'Rapport mensuel disponible',
      message: 'Le rapport d\'analyse IA du mois de janvier est prêt',
      time: '1j',
      read: true,
      priority: 'low'
    },
    {
      id: '5',
      type: 'alert',
      title: 'Chute de notes détectée',
      message: 'Fatou Sow : baisse significative en sciences physiques (-3 points)',
      time: '1j',
      read: false,
      priority: 'high',
      student: 'Fatou Sow',
      class: '2nde B'
    },
    {
      id: '6',
      type: 'achievement',
      title: 'Objectif atteint !',
      message: 'Félicitations ! Ton objectif mensuel de 13/20 est atteint',
      time: '2j',
      read: true,
      priority: 'low'
    }
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-blue-600" />;
      case 'grade':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'achievement':
        return <CheckCircle className="w-5 h-5 text-purple-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter !== 'all' && notif.type !== filter) return false;
    if (searchTerm && !notif.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !notif.message.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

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
            <h1 className="font-bold text-gray-900">Notifications</h1>
            <p className="text-sm text-gray-600">{unreadCount} non lues</p>
          </div>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => alert('Toutes les notifications marquées comme lues')}
          >
            Tout marquer lu
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Rechercher une notification..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les notifications</SelectItem>
              <SelectItem value="alert">Alertes</SelectItem>
              <SelectItem value="message">Messages</SelectItem>
              <SelectItem value="grade">Notes</SelectItem>
              <SelectItem value="system">Système</SelectItem>
              {userRole === 'student' && <SelectItem value="achievement">Récompenses</SelectItem>}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Notifications List */}
      <div className="p-4">
        {filteredNotifications.length > 0 ? (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <div 
                key={notification.id}
                className={`bg-white rounded-lg p-4 border cursor-pointer hover:shadow-md transition-shadow ${
                  !notification.read 
                    ? 'border-l-4 border-l-[var(--schuldata-primary)] shadow-sm' 
                    : 'border-gray-200'
                }`}
                onClick={() => alert(`Détail notification : ${notification.title}`)}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className={`font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                        {notification.title}
                      </h3>
                      <div className="flex items-center gap-2 ml-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getPriorityColor(notification.priority)}`}
                        >
                          {notification.priority === 'high' ? 'Urgent' : 
                           notification.priority === 'medium' ? 'Important' : 'Info'}
                        </Badge>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-[var(--schuldata-primary)] rounded-full" />
                        )}
                      </div>
                    </div>
                    
                    <p className={`text-sm mb-2 ${!notification.read ? 'text-gray-800' : 'text-gray-600'}`}>
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Il y a {notification.time}</span>
                      
                      {notification.student && (
                        <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          <span>{notification.student}</span>
                          {notification.class && <span>• {notification.class}</span>}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons for Alerts */}
                {notification.type === 'alert' && !notification.read && (
                  <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 h-8 text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        alert('Accuser réception');
                      }}
                    >
                      Accuser réception
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 h-8 text-xs bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                      onClick={(e) => {
                        e.stopPropagation();
                        alert('Voir élève');
                      }}
                    >
                      Voir élève
                    </Button>
                  </div>
                )}

                {/* Action Buttons for Messages */}
                {notification.type === 'message' && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-8 text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        alert('Répondre au message');
                      }}
                    >
                      <MessageCircle className="w-3 h-3 mr-1" />
                      Répondre
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="font-medium text-gray-900 mb-2">Aucune notification</h3>
            <p className="text-gray-600 text-sm">
              {filter === 'all' 
                ? 'Vous n\'avez aucune notification pour le moment' 
                : 'Aucune notification ne correspond à vos critères'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}