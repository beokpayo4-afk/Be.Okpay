/**
 * Centralized homepage content and configuration for BE.OKPAY.
 * Note: Any statistical figures are strictly labeled as demo/placeholder data
 * until approved payment service provider integrations are live.
 */

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
  { label: 'Agent', to: '/agent' },
  { label: 'Distributor', to: '/distributor' },
];

export const MAIN_SERVICES = [
  {
    id: 'banking',
    title: 'Banking',
    description:
      'Seamless card payments, credit card bill settlements, vendor payouts, and assisted money transfers built for everyday business operations.',
    highlights: ['Card Payments & Payouts', 'Vendor Settlements', 'Money Transfer'],
    accent: 'blue',
    to: '/services#banking',
  },
  {
    id: 'utility',
    title: 'Utility',
    description:
      'Instant recharges and bill payments for electricity, mobile, DTH, broadband, water, piped gas, LPG, and FASTag from one unified portal.',
    highlights: ['Electricity & Water Bills', 'Mobile, DTH & Broadband', 'FASTag & Gas Bills'],
    accent: 'emerald',
    to: '/services#utility',
  },
  {
    id: 'insurance',
    title: 'Insurance',
    description:
      'Convenient insurance premium payments and policy renewal assistance designed to keep customers and families protected without delays.',
    highlights: ['Life & Health Premiums', 'Motor Policy Renewals', 'Instant Payment Receipts'],
    accent: 'blue',
    to: '/services#insurance',
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'Simplified fee collection and payments for schools, colleges, universities, coaching institutes, and examination boards across India.',
    highlights: ['School & College Fees', 'University & Exam Fees', 'Institute Settlements'],
    accent: 'emerald',
    to: '/services#education',
  },
];

export const ABOUT_CONTENT = {
  whoWeAre:
    'BE.OKPAY is a modern Indian digital payment and financial services portal designed to empower customers, retail agents, and regional distributors with a single, dependable platform for everyday transactions.',
  companyIntro:
    'Built with a focus on clarity, reliability, and partner growth, BE.OKPAY brings banking services, utility bill payments, insurance premiums, and education fee processing together under one unified digital roof at beokpay.com.',
  mission:
    'To simplify digital payments and assisted financial services for businesses, retailers, and individuals across India through intuitive technology and transparent operations.',
  vision:
    'To build a trusted nationwide fintech network where every neighborhood retailer and enterprise can deliver fast, secure, and accessible financial services.',
  coreValues: [
    {
      title: 'Trust & Security',
      description: 'Privacy-first architecture and strict data handling practices at every step.',
    },
    {
      title: 'Radical Transparency',
      description: 'Clear fee structures, honest communication, and real-time status visibility.',
    },
    {
      title: 'Partner-First Growth',
      description: 'Tools and reporting built to help agents and distributors scale sustainably.',
    },
    {
      title: 'Service Reliability',
      description: 'Consistent, responsive workflows engineered for high-frequency daily usage.',
    },
  ],
  whyChooseHighlights: [
    'Unified multi-service portal for Banking, Utility, Insurance & Education',
    'Dedicated dashboards tailored for Customers, Agents, Distributors & Admins',
    'Structured onboarding and transparent service workflows',
    'Built for India’s growing retail & digital commerce ecosystem',
  ],
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Register & Login',
    description:
      'Create your Customer, Agent, or Distributor account in minutes and sign in securely to your role-based BE.OKPAY portal.',
  },
  {
    step: '02',
    title: 'Select Payment Service',
    description:
      'Choose from Banking, Recharge & Bill Payments, Insurance Premiums, or Education Fee services from an organized dashboard.',
  },
  {
    step: '03',
    title: 'Process & Track Transaction',
    description:
      'Complete your request with clear status updates, digital receipts, and organized transaction history for effortless reconciliation.',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'secure',
    title: 'Secure Platform',
    description:
      'Designed around modern security practices—sensitive card data, CVV, PINs, or OTPs are never stored in browser storage.',
  },
  {
    id: 'onboarding',
    title: 'Easy Onboarding',
    description:
      'Clean, guided registration flows for customers, retail agents, and distributors to get started without complexity.',
  },
  {
    id: 'fast',
    title: 'Fast Transactions',
    description:
      'Streamlined interface built to minimize clicks and deliver responsive, smooth payment workflows across all devices.',
  },
  {
    id: 'transparent',
    title: 'Transparent Charges',
    description:
      'Upfront fee visibility and clear settlement summaries with zero hidden surprises for users or business partners.',
  },
  {
    id: 'network',
    title: 'Partner Network',
    description:
      'Scalable multi-tier ecosystem enabling agents and distributors to manage outlets, commissions, and growth efficiently.',
  },
  {
    id: 'support',
    title: 'Customer Support',
    description:
      'Dedicated assistance channels to resolve service queries, onboarding questions, and partner operational needs promptly.',
  },
];

export const PARTNER_PROGRAMS = {
  agent: {
    badge: 'Retailer Program',
    title: 'BE.OKPAY Agent',
    subtitle: 'Turn your retail store into a one-stop neighborhood digital payment center.',
    features: [
      'Become an Agent',
      'Retailer Dashboard',
      'Transaction Management',
      'Support',
    ],
    ctaLabel: 'Become an Agent',
    ctaTo: '/agent',
    secondaryTo: '/register?role=agent',
  },
  distributor: {
    badge: 'Business Partner Program',
    title: 'BE.OKPAY Distributor',
    subtitle: 'Build and manage a profitable network of retail agents across your region.',
    features: [
      'Become a Distributor',
      'Manage Retailers',
      'Commission Reports',
      'Business Management',
    ],
    ctaLabel: 'Become a Distributor',
    ctaTo: '/distributor',
    secondaryTo: '/register?role=distributor',
  },
};

export const DEMO_STATISTICS = [
  {
    label: 'Planned Service Categories',
    value: '20+',
    note: 'Demo Placeholder',
  },
  {
    label: 'Target Partner Network',
    value: '5,000+',
    note: 'Demo Placeholder',
  },
  {
    label: 'Portal Uptime Goal',
    value: '99.9%',
    note: 'Demo Placeholder',
  },
  {
    label: 'Support Availability',
    value: '24/7',
    note: 'Demo Placeholder',
  },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Agent Program', to: '/agent' },
  { label: 'Distributor Program', to: '/distributor' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Login', to: '/login' },
  { label: 'Registration', to: '/register' },
];

export const FOOTER_SERVICE_LINKS = [
  { label: 'Banking Services', to: '/services#banking' },
  { label: 'Recharge & Bill Payments', to: '/services#utility' },
  { label: 'Insurance Services', to: '/services#insurance' },
  { label: 'Education Fee Payments', to: '/services#education' },
  { label: 'Utility & Municipal Payments', to: '/services#other-utilities' },
];

export const FOOTER_POLICY_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Refund Policy', to: '/refund-policy' },
];
