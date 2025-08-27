import React from 'react';

interface ShpataaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ShpataaLogo({ size = 'md', className = '' }: ShpataaLogoProps) {
  const sizeClasses = {
    sm: 'w-12 h-8',
    md: 'w-16 h-12',
    lg: 'w-20 h-16'
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img 
        src="/logo.png" 
        alt="Shpataa Logo" 
        className={`${sizeClasses[size]} object-contain`}
      />
    </div>
  );
}
