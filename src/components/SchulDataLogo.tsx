interface SchulDataLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function SchulDataLogo({ className = '', size = 'md' }: SchulDataLogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className={`${sizeClasses[size]} ${className} flex items-center justify-center rounded-full schuldata-gradient`}>
      <span className="text-white font-bold text-lg">SD</span>
    </div>
  );
}