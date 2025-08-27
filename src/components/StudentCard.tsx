import { RiskBadge } from './RiskBadge';
import { Student } from './mockData';

interface StudentCardProps {
  student: Student;
  onClick?: (student: Student) => void;
  className?: string;
}

export function StudentCard({ student, onClick, className = '' }: StudentCardProps) {
  return (
    <div 
      className={`bg-white rounded-lg p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow ${className}`}
      onClick={() => onClick?.(student)}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-medium">
          {student.firstName[0]}{student.lastName[0]}
        </div>
        
        <div className="flex-1">
          <h3 className="font-medium text-gray-900">
            {student.firstName} {student.lastName}
          </h3>
          <p className="text-sm text-gray-600">{student.class}</p>
        </div>
        
        <RiskBadge level={student.riskLevel} />
      </div>
    </div>
  );
}