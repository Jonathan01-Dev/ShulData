import React from 'react';
import { ShpataaLogo } from './ShpataaLogo';

export function LogoTest() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Test du Logo Shpataa
        </h1>
        
        <div className="bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Tailles disponibles :</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="w-20 text-sm text-gray-600">Petit (sm):</span>
              <ShpataaLogo size="sm" />
            </div>
            <div className="flex items-center gap-4">
              <span className="w-20 text-sm text-gray-600">Moyen (md):</span>
              <ShpataaLogo size="md" />
            </div>
            <div className="flex items-center gap-4">
              <span className="w-20 text-sm text-gray-600">Grand (lg):</span>
              <ShpataaLogo size="lg" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Utilisation dans les en-têtes :</h2>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShpataaLogo size="md" />
                  <div>
                    <h3 className="font-bold text-gray-900">Kossi Agbeko</h3>
                    <p className="text-sm text-gray-600">Lycée de Tokoin</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
