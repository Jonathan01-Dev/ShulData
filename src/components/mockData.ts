export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  class: string;
  age: number;
  riskLevel: 'low' | 'medium' | 'high';
  riskScore: number;
  absences: number;
  averageGrade: number;
  school: string;
}

export interface School {
  id: string;
  name: string;
  totalStudents: number;
  femaleStudents: number;
  maleStudents: number;
  atRiskStudents: number;
}

export interface Alert {
  id: string;
  studentId: string;
  type: 'absence' | 'grades' | 'behavior' | 'tardiness';
  severity: 'low' | 'medium' | 'high';
  message: string;
  date: Date;
  acknowledged: boolean;
}

export const mockStudents: Student[] = [
  {
    id: '1',
    firstName: 'Akossiwa',
    lastName: 'Adzogble',
    class: '3ème A',
    age: 14,
    riskLevel: 'high',
    riskScore: 85,
    absences: 8,
    averageGrade: 8.5,
    school: 'Lycée de Tokoin'
  },
  {
    id: '2',
    firstName: 'Fafali',
    lastName: 'Kouassi',
    class: '2nde C&D',
    age: 15,
    riskLevel: 'medium',
    riskScore: 45,
    absences: 3,
    averageGrade: 12.5,
    school: 'Lycée de Tokoin'
  },
  {
    id: '3',
    firstName: 'Afi',
    lastName: 'Agbeko',
    class: '1ère C',
    age: 16,
    riskLevel: 'low',
    riskScore: 15,
    absences: 1,
    averageGrade: 16.2,
    school: 'Lycée de Tokoin'
  },
  {
    id: '4',
    firstName: 'Mawulolo',
    lastName: 'Tchalla',
    class: '3ème',
    age: 14,
    riskLevel: 'medium',
    riskScore: 62,
    absences: 5,
    averageGrade: 10.8,
    school: 'Collège Protestant de Lomé'
  },
  {
    id: '5',
    firstName: 'Kossiwa',
    lastName: 'Nayo',
    class: 'Terminale A',
    age: 17,
    riskLevel: 'low',
    riskScore: 25,
    absences: 2,
    averageGrade: 14.7,
    school: 'Lycée de Bè'
  }
];

export const mockSchools: School[] = [
  {
    id: '1',
    name: 'Lycée de Tokoin',
    totalStudents: 450,
    femaleStudents: 280,
    maleStudents: 170,
    atRiskStudents: 35
  },
  {
    id: '2',
    name: 'Collège Protestant de Lomé',
    totalStudents: 320,
    femaleStudents: 180,
    maleStudents: 140,
    atRiskStudents: 22
  },
  {
    id: '3',
    name: 'Lycée de Bè',
    totalStudents: 380,
    femaleStudents: 380,
    maleStudents: 0,
    atRiskStudents: 18
  },
  {
    id: '4',
    name: 'Lycée de Kara',
    totalStudents: 420,
    femaleStudents: 250,
    maleStudents: 170,
    atRiskStudents: 28
  },
  {
    id: '5',
    name: 'Lycée de Sokodé',
    totalStudents: 380,
    femaleStudents: 220,
    maleStudents: 160,
    atRiskStudents: 25
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    studentId: '1',
    type: 'absence',
    severity: 'high',
    message: 'Akossiwa a 3 absences cette semaine',
    date: new Date(2025, 0, 20),
    acknowledged: false
  },
  {
    id: '2',
    studentId: '2',
    type: 'grades',
    severity: 'medium',
    message: 'Baisse significative en mathématiques',
    date: new Date(2025, 0, 19),
    acknowledged: false
  },
  {
    id: '3',
    studentId: '4',
    type: 'tardiness',
    severity: 'medium',
    message: 'Retards répétés le matin',
    date: new Date(2025, 0, 18),
    acknowledged: true
  }
];

export const getUserRole = (): 'student' | 'parent' | 'teacher' | 'director' | 'ministry' => {
  return 'teacher'; // Default to teacher for demo
};

export const getCurrentUser = () => {
  const role = getUserRole();
  return {
    id: '1',
    name: role === 'teacher' ? 'Kossi Agbeko' : 
          role === 'student' ? 'Akossiwa Adzogble' :
          role === 'parent' ? 'Mme Adzogble' :
          role === 'director' ? 'M. Agbeko' : 'Dr. Tchalla',
    role,
    school: 'Lycée de Tokoin',
    avatar: null
  };
};