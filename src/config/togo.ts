export const togoConfig = {
  country: 'Togo',
  capital: 'Lomé',
  currency: 'FCFA',
  language: 'Français',
  timezone: 'Africa/Lome',
  
  // Régions administratives du Togo
  regions: [
    {
      id: 'maritime',
      name: 'Région Maritime',
      capital: 'Lomé',
      schools: 156,
      students: 45000,
      riskLevel: 'medium'
    },
    {
      id: 'plateaux',
      name: 'Région des Plateaux',
      capital: 'Atakpamé',
      schools: 89,
      students: 28000,
      riskLevel: 'high'
    },
    {
      id: 'centrale',
      name: 'Région Centrale',
      capital: 'Sokodé',
      schools: 67,
      students: 22000,
      riskLevel: 'high'
    },
    {
      id: 'kara',
      name: 'Région de la Kara',
      capital: 'Kara',
      schools: 78,
      students: 25000,
      riskLevel: 'medium'
    },
    {
      id: 'savanes',
      name: 'Région des Savanes',
      capital: 'Dapaong',
      schools: 45,
      students: 18000,
      riskLevel: 'high'
    }
  ],

  // Établissements scolaires principaux
  schools: [
    {
      id: 'lycee-tokoin',
      name: 'Lycée de Tokoin',
      type: 'Lycée',
      region: 'maritime',
      city: 'Lomé',
      totalStudents: 450,
      femaleStudents: 280,
      maleStudents: 170,
      atRiskStudents: 35
    },
    {
      id: 'college-protestant',
      name: 'Collège Protestant de Lomé',
      type: 'Collège',
      region: 'maritime',
      city: 'Lomé',
      totalStudents: 320,
      femaleStudents: 180,
      maleStudents: 140,
      atRiskStudents: 22
    },
    {
      id: 'lycee-be',
      name: 'Lycée de Bè',
      type: 'Lycée',
      region: 'maritime',
      city: 'Lomé',
      totalStudents: 380,
      femaleStudents: 380,
      maleStudents: 0,
      atRiskStudents: 18
    },
    {
      id: 'lycee-kara',
      name: 'Lycée de Kara',
      type: 'Lycée',
      region: 'kara',
      city: 'Kara',
      totalStudents: 420,
      femaleStudents: 250,
      maleStudents: 170,
      atRiskStudents: 28
    },
    {
      id: 'lycee-sokode',
      name: 'Lycée de Sokodé',
      type: 'Lycée',
      region: 'centrale',
      city: 'Sokodé',
      totalStudents: 380,
      femaleStudents: 220,
      maleStudents: 160,
      atRiskStudents: 25
    }
  ],

  // Noms et prénoms togolais courants
  names: {
    female: [
      'Akossiwa', 'Fafali', 'Afi', 'Mawulolo', 'Kossiwa', 'Abra', 'Adjoa', 'Akofa',
      'Ama', 'Awo', 'Efua', 'Esi', 'Kafui', 'Kokou', 'Mawu', 'Nana', 'Sena', 'Yawa'
    ],
    male: [
      'Kossi', 'Kouassi', 'Agbeko', 'Tchalla', 'Nayo', 'Adzogble', 'Kouassi', 'Agbeko',
      'Ablo', 'Adzogble', 'Aku', 'Amo', 'Dzidzinyo', 'Foli', 'Gadzah', 'Kokou', 'Komi', 'Kossi'
    ],
    surnames: [
      'Adzogble', 'Kouassi', 'Agbeko', 'Tchalla', 'Nayo', 'Adzogble', 'Kouassi', 'Agbeko',
      'Ablo', 'Adzogble', 'Aku', 'Amo', 'Dzidzinyo', 'Foli', 'Gadzah', 'Kokou', 'Komi', 'Kossi'
    ]
  },

  // Contexte éducatif togolais
  education: {
    system: 'Système éducatif togolais',
    levels: ['Primaire', 'Collège', 'Lycée', 'Supérieur'],
    languages: ['Français', 'Ewé', 'Kabyè'],
    challenges: [
      'Accès à l\'éducation en zone rurale',
      'Qualité de l\'enseignement',
      'Infrastructures scolaires',
      'Formation des enseignants',
      'Décrochage scolaire précoce',
      'Inégalités entre filles et garçons'
    ],
    priorities: [
      'Réduction du décrochage scolaire',
      'Amélioration de la qualité de l\'enseignement',
      'Construction d\'infrastructures scolaires',
      'Formation continue des enseignants',
      'Promotion de l\'éducation des filles'
    ]
  },

  // Statistiques éducatives
  statistics: {
    literacyRate: 63.7,
    schoolEnrollment: 78.5,
    femaleEnrollment: 72.3,
    maleEnrollment: 84.7,
    dropoutRate: 15.2,
    teacherStudentRatio: 1.45
  }
};

export default togoConfig;
