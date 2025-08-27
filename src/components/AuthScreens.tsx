import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { SchulDataLogo } from './SchulDataLogo';
import { ShpataaLogo } from './ShpataaLogo';
import { UserRole } from './AppRouter';

interface AuthScreensProps {
  onLogin: (role: UserRole) => void;
}

export function AuthScreens({ onLogin }: AuthScreensProps) {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'register' | 'forgot'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('teacher');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    school: '',
    class: '',
    phone: ''
  });

  const handleLogin = () => {
    // Simulate login - in real app, this would authenticate with backend
    onLogin(selectedRole);
  };

  const handleRegister = () => {
    if (selectedRole) {
      onLogin(selectedRole);
    }
  };

  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-blue-600 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <ShpataaLogo size="lg" className="mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">SchulData Togo</h1>
              <p className="text-gray-600">Soutenir la réussite des jeunes filles grâce à la data</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="role">Se connecter en tant que</Label>
                <Select value={selectedRole} onValueChange={(value: UserRole) => setSelectedRole(value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="teacher">Enseignant</SelectItem>
                    <SelectItem value="director">Directeur</SelectItem>
                    <SelectItem value="ministry">Ministère</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="student">Élève</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre.email@exemple.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="mt-1"
                />
              </div>

              <Button 
                className="w-full bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                onClick={handleLogin}
              >
                Se connecter
              </Button>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setCurrentScreen('register')}
              >
                Créer un compte
              </Button>

              <button
                className="w-full text-center text-sm text-[var(--schuldata-primary)] hover:underline"
                onClick={() => setCurrentScreen('forgot')}
              >
                Mot de passe oublié ?
              </button>

              {/* Demo Accounts */}
              <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                <h3 className="text-sm font-medium text-blue-900 mb-2">Comptes de démonstration :</h3>
                <div className="space-y-1 text-xs text-blue-800">
                  <p>• Enseignant : Marie Améganvi</p>
                  <p>• Directeur : M. Martin</p>
                  <p>• Ministère : Dr. Sanchez</p>
                  <p>• Parent : Mme Diallo</p>
                  <p>• Élève : Aminata Diallo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'register') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-blue-600 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-6">
              <ShpataaLogo size="md" className="mx-auto mb-3" />
              <h1 className="text-xl font-bold text-gray-900">Créer un compte</h1>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="role">Sélectionnez votre rôle</Label>
                <Select value={selectedRole} onValueChange={(value: UserRole) => setSelectedRole(value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Choisir un rôle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Élève</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="teacher">Enseignant</SelectItem>
                    <SelectItem value="director">Directeur</SelectItem>
                    <SelectItem value="ministry">Ministère</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input
                    id="firstName"
                    placeholder="Prénom"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    placeholder="Nom"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre.email@exemple.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="school">École</Label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Sélectionner une école" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lycee-tokoin">Lycée de Tokoin</SelectItem>
                                          <SelectItem value="college-protestant">Collège Protestant de Lomé</SelectItem>
                      <SelectItem value="lycee-be">Lycée de Bè</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="mt-1"
                />
              </div>

              <Button 
                className="w-full bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                onClick={handleRegister}
              >
                Créer mon compte
              </Button>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setCurrentScreen('login')}
              >
                Retour à la connexion
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'forgot') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-blue-600 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-6">
              <ShpataaLogo size="md" className="mx-auto mb-3" />
              <h1 className="text-xl font-bold text-gray-900">Mot de passe oublié</h1>
              <p className="text-gray-600 text-sm mt-2">
                Entrez votre email pour recevoir un lien de réinitialisation
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="reset-email">Email</Label>
                <Input
                  id="reset-email"
                  type="email"
                  placeholder="votre.email@exemple.com"
                  className="mt-1"
                />
              </div>

              <Button 
                className="w-full bg-[var(--schuldata-primary)] hover:bg-[var(--schuldata-primary)]/90"
                onClick={() => alert('Un lien de réinitialisation vous a été envoyé')}
              >
                Envoyer le lien
              </Button>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setCurrentScreen('login')}
              >
                Retour à la connexion
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}