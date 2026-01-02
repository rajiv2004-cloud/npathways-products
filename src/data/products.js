export const products = [
  {
    id: "career-fitment-map",
    name: "Global Career Fitment Map",
    shortName: "Career Fitment Map",
    description:
      "Proprietary assessment that generates an automated PDF report analyzing your career compatibility across global markets.",
    longDescription:
      "Our AI-powered assessment tool evaluates your skills, experience, and aspirations against global job market demands. Receive a comprehensive PDF report with personalized career path recommendations, skill gap analysis, and market-specific insights.",
    price: 2999,
    currency: "INR",
    category: "digital",
    features: [
      "AI-Powered Career Analysis",
      "Global Market Compatibility Score",
      "Skill Gap Identification",
      "Personalized Action Plan",
      "PDF Report Delivery",
    ],
    deliveryType: "Instant PDF Download",
    icon: "compass",
  },
  {
    id: "psychometric-profiling",
    name: "Psychometric Profiling",
    shortName: "Psychometric Profile",
    description:
      "Digital strength-assessment tool that uncovers your core competencies and personality traits for career success.",
    longDescription:
      "Discover your professional strengths, work style preferences, and leadership potential through our scientifically validated psychometric assessment. Perfect for students and professionals seeking self-awareness for career growth.",
    price: 1999,
    currency: "INR",
    category: "digital",
    features: [
      "Personality Type Analysis",
      "Core Strengths Identification",
      "Work Style Assessment",
      "Leadership Potential Score",
      "Career Compatibility Index",
    ],
    deliveryType: "Instant Digital Report",
    icon: "brain",
  },
  {
    id: "sop-masterclass-kit",
    name: "SOP Masterclass Kit",
    shortName: "SOP Kit",
    description:
      "Comprehensive package with downloadable templates and expert video guides for crafting winning Statements of Purpose.",
    longDescription:
      "Master the art of writing compelling SOPs that stand out to admission committees. Includes 10+ proven templates, 5 hours of video tutorials, before/after examples, and industry-specific guides for various study programs.",
    price: 3499,
    currency: "INR",
    category: "digital",
    features: [
      "10+ Proven SOP Templates",
      "5 Hours of Video Tutorials",
      "Before/After Examples",
      "Program-Specific Guides",
      "Review Checklist",
    ],
    deliveryType: "Downloadable Bundle",
    icon: "fileText",
  },
  {
    id: "visa-dossier-kit",
    name: "Visa Dossier Kit",
    shortName: "Visa Kit",
    description:
      "Complete mandatory checklist and template package for organized, stress-free visa documentation.",
    longDescription:
      "Streamline your visa application with our comprehensive dossier kit. Includes country-specific checklists, document templates, cover letter samples, financial documentation guides, and interview preparation materials.",
    price: 2499,
    currency: "INR",
    category: "digital",
    features: [
      "Country-Specific Checklists",
      "Document Templates",
      "Cover Letter Samples",
      "Financial Doc Guide",
      "Interview Prep Materials",
    ],
    deliveryType: "Downloadable Package",
    icon: "fileCheck",
  },
];

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

export function formatPrice(price, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
  }).format(price);
}
