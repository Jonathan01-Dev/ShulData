interface RiskBadgeProps {
  level: 'low' | 'medium' | 'high';
  className?: string;
}

export function RiskBadge({ level, className = '' }: RiskBadgeProps) {
  const levelConfig = {
    low: {
      color: 'bg-green-500',
      text: 'Faible',
      textColor: 'text-white'
    },
    medium: {
      color: 'bg-yellow-500',
      text: 'Moyen',
      textColor: 'text-white'
    },
    high: {
      color: 'bg-red-500',
      text: 'Élevé',
      textColor: 'text-white'
    }
  };

  const config = levelConfig[level];

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.color} ${config.textColor} ${className}`}>
      {config.text}
    </span>
  );
}