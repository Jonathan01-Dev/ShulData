import React, { useState } from 'react';
import { ArrowLeft, User, Bell, Shield, Globe, Smartphone, LogOut, ChevronRight, Moon, Sun } from 'lucide-react';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Alert, AlertDescription } from '../ui/alert';

interface SettingsScreenProps {
  onBack: () => void;
  onLogout: () => void;
  userRole: string;
}

export function SettingsScreen({ onBack, onLogout, userRole }: SettingsScreenProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
    alerts: true,
    reports: true
  });
  const [language, setLanguage] = useState('fr');

  const settingSections = [
    {
      title: 'Profil',
      icon: User,
      items: [
        { label: 'Informations personnelles', action: () => alert('Modifier profil') },
        { label: 'Photo de profil', action: () => alert('Changer photo') },
        ...(userRole === 'parent' ? [{ label: 'Liens familiaux', action: () => alert('Gérer liens') }] : []),
        ...(userRole === 'teacher' ? [{ label: 'Classes assignées', action: () => alert('Voir classes') }] : [])
      ]
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { 
          label: 'Notifications push', 
          toggle: true, 
          value: notifications.push,
          onChange: (value: boolean) => setNotifications(prev => ({ ...prev, push: value }))
        },
        { 
          label: 'Notifications email', 
          toggle: true, 
          value: notifications.email,
          onChange: (value: boolean) => setNotifications(prev => ({ ...prev, email: value }))
        },
        ...(userRole === 'parent' ? [{
          label: 'SMS d\'urgence', 
          toggle: true, 
          value: notifications.sms,
          onChange: (value: boolean) => setNotifications(prev => ({ ...prev, sms: value }))
        }] : []),
        { 
          label: 'Alertes IA', 
          toggle: true, 
          value: notifications.alerts,
          onChange: (value: boolean) => setNotifications(prev => ({ ...prev, alerts: value }))
        },
        { 
          label: 'Rapports périodiques', 
          toggle: true, 
          value: notifications.reports,
          onChange: (value: boolean) => setNotifications(prev => ({ ...prev, reports: value }))
        }
      ]
    },
    {
      title: 'Apparence',
      icon: Smartphone,
      items: [
        { 
          label: 'Mode sombre', 
          toggle: true, 
          value: darkMode,
          onChange: setDarkMode,
          icon: darkMode ? Moon : Sun
        },
        {
          label: 'Langue',
          select: true,
          value: language,
          options: [
            { value: 'fr', label: 'Français' },
            { value: 'ar', label: 'العربية' },
            { value: 'wo', label: 'Wolof' },
            { value: 'en', label: 'English' }
          ],
          onChange: setLanguage
        }
      ]
    },
    {
      title: 'Confidentialité et sécurité',
      icon: Shield,
      items: [
        { label: 'Changer mot de passe', action: () => alert('Changer mot de passe') },
        { label: 'Authentification à deux facteurs', action: () => alert('Configurer 2FA') },
        { label: 'Historique des connexions', action: () => alert('Voir historique') },
        { label: 'Données personnelles', action: () => alert('Gérer données RGPD') },
        ...(userRole !== 'student' ? [{ label: 'Permissions d\'accès', action: () => alert('Gérer permissions') }] : [])
      ]
    }
  ];

  if (userRole === 'parent') {
    settingSections.push({
      title: 'Préférences parentales',
      icon: Globe,
      items: [
        { label: 'Horaires de contact', action: () => alert('Définir horaires') },
        { label: 'Méthode de contact préférée', action: () => alert('Choisir méthode') },
        { label: 'Urgences et contacts', action: () => alert('Gérer contacts urgence') },
        { label: 'Consentements', action: () => alert('Gérer consentements') }
      ]
    });
  }

  if (userRole === 'teacher') {
    settingSections.push({
      title: 'Préférences enseignant',
      icon: Globe,
      items: [
        { label: 'Classes et matières', action: () => alert('Gérer assignations') },
        { label: 'Seuils d\'alerte IA', action: () => alert('Configurer seuils') },
        { label: 'Modèles de messages', action: () => alert('Gérer modèles') },
        { label: 'Exports de données', action: () => alert('Configurer exports') }
      ]
    });
  }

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
            <h1 className="font-bold text-gray-900">Paramètres</h1>
            <p className="text-sm text-gray-600">Configuration de votre compte</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* User Info Card */}
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-medium text-lg">
              {userRole === 'teacher' ? 'MD' : 
               userRole === 'student' ? 'AD' : 
               userRole === 'parent' ? 'MD' : 
               userRole === 'director' ? 'DM' : 'MS'}
            </div>
            <div className="flex-1">
              <h2 className="font-medium text-gray-900">
                {userRole === 'teacher' ? 'Marie Améganvi' : 
                 userRole === 'student' ? 'Aminata Diallo' : 
                 userRole === 'parent' ? 'Mme Diallo' : 
                 userRole === 'director' ? 'Directeur Martin' : 'Dr. Sanchez'}
              </h2>
              <p className="text-sm text-gray-600">
                {userRole === 'teacher' ? 'Enseignante - Lycée de Tokoin' : 
                 userRole === 'student' ? '3ème A - Lycée de Tokoin' : 
                 userRole === 'parent' ? 'Parent d\'Akossiwa' : 
                 userRole === 'director' ? 'Lycée de Tokoin' : 'Ministère de l\'Éducation'}
              </p>
            </div>
            <Button variant="outline" size="sm">
              Modifier
            </Button>
          </div>
        </div>

        {/* Settings Sections */}
        {settingSections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.title} className="bg-white rounded-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <Icon className="w-5 h-5 text-[var(--schuldata-primary)]" />
                <h3 className="font-medium text-gray-900">{section.title}</h3>
              </div>
              
              <div className="divide-y divide-gray-100">
                {section.items.map((item, index) => (
                  <div key={index} className="px-4 py-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {item.icon && <item.icon className="w-4 h-4 text-gray-500" />}
                        <span className="text-gray-900">{item.label}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {item.toggle && (
                          <Switch
                            checked={item.value as boolean}
                            onCheckedChange={item.onChange}
                          />
                        )}
                        
                        {item.select && (
                          <Select value={item.value as string} onValueChange={item.onChange}>
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {item.options?.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                        
                        {item.action && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={item.action}
                            className="p-1"
                          >
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* About Section */}
        <div className="bg-white rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-3">À propos</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Version de l'application</span>
              <span>2.1.0</span>
            </div>
            <div className="flex justify-between">
              <span>Dernière mise à jour</span>
              <span>15 janvier 2025</span>
            </div>
            <div className="flex justify-between">
              <span>Conditions d'utilisation</span>
              <Button variant="ghost" size="sm" className="h-auto p-0 text-[var(--schuldata-primary)]">
                Voir
              </Button>
            </div>
            <div className="flex justify-between">
              <span>Politique de confidentialité</span>
              <Button variant="ghost" size="sm" className="h-auto p-0 text-[var(--schuldata-primary)]">
                Voir
              </Button>
            </div>
          </div>
        </div>

        {/* RGPD Notice */}
        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            SchulData respecte le RGPD. Vos données sont protégées et ne sont jamais partagées sans votre consentement explicite.
          </AlertDescription>
        </Alert>

        {/* Logout Button */}
        <div className="bg-white rounded-lg p-4">
          <Button 
            variant="outline" 
            className="w-full text-red-600 border-red-200 hover:bg-red-50"
            onClick={onLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Se déconnecter
          </Button>
        </div>

        {/* Support */}
        <div className="text-center py-4">
          <p className="text-sm text-gray-500 mb-2">Besoin d'aide ?</p>
          <Button variant="ghost" size="sm" className="text-[var(--schuldata-primary)]">
            Contacter le support
          </Button>
        </div>
      </div>
    </div>
  );
}