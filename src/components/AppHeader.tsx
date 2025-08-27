import React from 'react';
import { ShpataaLogo } from './ShpataaLogo';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  className?: string;
}

export function AppHeader({ title, subtitle, showLogo = true, className = '' }: AppHeaderProps) {
  return (
    <div className={`bg-white px-4 py-6 border-b border-gray-200 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showLogo && <ShpataaLogo size="md" />}
          {(title || subtitle) && (
            <div>
              {title && <h1 className="font-bold text-gray-900">{title}</h1>}
              {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
