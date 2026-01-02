export const services = [
  {
    id: 'education-consulting',
    name: 'Global Education Consulting',
    shortName: 'Education Consulting',
    description: 'University shortlisting and comprehensive admission support tailored to your academic profile and career goals.',
    longDescription: 'Our expert counselors guide you through the entire university selection and application process. We analyze your profile, shortlist suitable universities, assist with application essays, and provide end-to-end support until you receive your admission letter.',
    startingPrice: 15000,
    currency: 'INR',
    category: 'service',
    features: [
      'Profile Evaluation',
      'University Shortlisting (10+ Options)',
      'Application Strategy',
      'Essay Review & Editing',
      'Interview Preparation',
      'Admission Follow-up'
    ],
    duration: '3-6 months',
    icon: 'graduationCap'
  },
  {
    id: 'career-guidance',
    name: 'Career Guidance',
    shortName: 'Career Guidance',
    description: 'Personalized 1-on-1 strategy sessions with industry experts to chart your global career path.',
    longDescription: 'Work directly with experienced career strategists who understand global job markets. Our personalized sessions help you identify opportunities, develop transition plans, and build actionable roadmaps for achieving your career ambitions.',
    startingPrice: 5000,
    currency: 'INR',
    category: 'service',
    features: [
      '1-on-1 Expert Sessions',
      'Career Path Mapping',
      'Industry Insights',
      'Resume & LinkedIn Review',
      'Networking Strategies',
      '90-Day Action Plan'
    ],
    duration: '2-4 sessions',
    icon: 'target'
  },
  {
    id: 'visa-assistance',
    name: 'Visa Assistance',
    shortName: 'Visa Help',
    description: 'End-to-end documentation and filing support for hassle-free visa applications.',
    longDescription: 'Navigate complex visa requirements with confidence. Our visa experts handle documentation, form filling, appointment scheduling, and interview prep. We support applications for student visas, work permits, and dependent visas across multiple countries.',
    startingPrice: 8000,
    currency: 'INR',
    category: 'service',
    features: [
      'Document Compilation',
      'Application Form Filling',
      'Financial Doc Preparation',
      'Appointment Scheduling',
      'Mock Interview Sessions',
      'Post-Decision Support'
    ],
    duration: '2-8 weeks',
    icon: 'plane'
  }
];

export function getServiceById(id) {
  return services.find(s => s.id === id);
}

export function formatServicePrice(price, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0
  }).format(price);
}
