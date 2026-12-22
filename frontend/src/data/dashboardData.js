/**
 * Structured frontend-only DEMO data for the BE.OKPAY Customer Dashboard (/dashboard).
 * All balances, counts, and transaction records are sample placeholders for UI demonstration.
 * No real wallet balances, payment processing, or authentication data are represented here.
 */

export const DEMO_CUSTOMER_PROFILE = {
  name: 'Aarav Sharma',
  displayName: 'Customer',
  initials: 'AS',
  email: 'customer.demo@beokpay.com',
  mobile: '+91 98XXX XX410',
  customerId: 'BEOK-CUST-DEMO-1042',
  accountType: 'Customer Account (Demo)',
  city: 'Bengaluru, Karnataka',
  joinedDate: 'December 2026',
  kycStatus: 'Pending Verification (Demo)',
};

export const SIDEBAR_NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'profile', label: 'My Profile', icon: 'UserCircle' },
  { id: 'add-money', label: 'Add Money', icon: 'PlusCircle' },
  { id: 'recharge-bills', label: 'Recharge / Pay Bills', icon: 'Zap' },
  { id: 'banking-services', label: 'Banking Services', icon: 'Landmark' },
  { id: 'card-payments', label: 'Card Payments', icon: 'CreditCard' },
  { id: 'education-payments', label: 'Education Payments', icon: 'GraduationCap' },
  { id: 'transactions', label: 'Transaction History', icon: 'ArrowLeftRight' },
  { id: 'receipts', label: 'My Receipts', icon: 'ReceiptText' },
  { id: 'notifications', label: 'Notifications', icon: 'Bell', badge: '3' },
  { id: 'support', label: 'Support', icon: 'Headphones' },
  { id: 'change-password', label: 'Change Password', icon: 'KeyRound' },
];

export const WALLET_SUMMARY_CARDS = [
  {
    id: 'available-balance',
    title: 'Available Balance',
    value: '₹24,580.00',
    subtitle: 'Sample placeholder wallet figure',
    trend: 'Demo Wallet Preview',
    tone: 'blue',
    icon: 'Wallet',
  },
  {
    id: 'total-transactions',
    title: 'Total Transactions',
    value: '128',
    subtitle: 'Sample historical activity count',
    trend: '+12 this month (Demo)',
    tone: 'navy',
    icon: 'ArrowLeftRight',
  },
  {
    id: 'successful-transactions',
    title: 'Successful Transactions',
    value: '119',
    subtitle: '93.0% sample completion rate',
    trend: 'Verified Demo Status',
    tone: 'emerald',
    icon: 'CheckCircle2',
  },
  {
    id: 'pending-transactions',
    title: 'Pending Transactions',
    value: '5',
    subtitle: '4 sample failed · 5 in progress',
    trend: 'Awaiting Confirmation',
    tone: 'amber',
    icon: 'Clock',
  },
];

export const QUICK_ACTIONS = [
  {
    id: 'qa-add-money',
    label: 'Add Money',
    caption: 'Demo preview',
    icon: 'PlusCircle',
    targetSection: 'add-money',
  },
  {
    id: 'qa-mobile',
    label: 'Mobile Recharge',
    caption: 'Coming Soon',
    icon: 'Smartphone',
    serviceId: 'mobile-recharge',
  },
  {
    id: 'qa-electricity',
    label: 'Electricity Bill',
    caption: 'Coming Soon',
    icon: 'Zap',
    serviceId: 'electricity-bill',
  },
  {
    id: 'qa-transfer',
    label: 'Money Transfer',
    caption: 'Coming Soon',
    icon: 'Send',
    serviceId: 'money-transfer',
  },
  {
    id: 'qa-education',
    label: 'Education Fees',
    caption: 'Coming Soon',
    icon: 'GraduationCap',
    targetSection: 'education-payments',
  },
  {
    id: 'qa-receipts',
    label: 'My Receipts',
    caption: 'Demo records',
    icon: 'ReceiptText',
    targetSection: 'receipts',
  },
];

export const BANKING_SERVICES = [
  {
    id: 'card-payment-in',
    name: 'Card Payment In',
    category: 'Banking Services',
    icon: 'CreditCard',
    status: 'Coming Soon',
    description:
      'Accept and receive incoming card-based settlements with structured transaction tracking.',
  },
  {
    id: 'card-payment-out',
    name: 'Card Payment Out',
    category: 'Banking Services',
    icon: 'ArrowUpRight',
    status: 'Coming Soon',
    description:
      'Initiate outward card payouts and bill settlements through approved banking rails.',
  },
  {
    id: 'credit-card-bill',
    name: 'Credit Card Bill Payment',
    category: 'Banking Services',
    icon: 'WalletCards',
    status: 'Coming Soon',
    description:
      'Pay major bank credit card dues on time with instant confirmation receipts.',
  },
  {
    id: 'money-transfer',
    name: 'Money Transfer',
    category: 'Banking Services',
    icon: 'Send',
    status: 'Coming Soon',
    description:
      'Fast domestic bank-to-bank transfers via IMPS and NEFT with beneficiary management.',
  },
  {
    id: 'vendor-payment',
    name: 'Vendor Payment',
    category: 'Banking Services',
    icon: 'Building2',
    status: 'Coming Soon',
    description:
      'Settle supplier and merchant invoices smoothly with downloadable payment references.',
  },
];

export const RECHARGE_BILL_SERVICES = [
  {
    id: 'electricity-bill',
    name: 'Electricity Bill',
    category: 'Recharge & Bill Payment',
    icon: 'Zap',
    status: 'Coming Soon',
    description:
      'Pay state and private electricity board bills across India with instant bill fetch.',
  },
  {
    id: 'mobile-recharge',
    name: 'Mobile Recharge',
    category: 'Recharge & Bill Payment',
    icon: 'Smartphone',
    status: 'Coming Soon',
    description:
      'Prepaid top-ups, data packs, and postpaid mobile bills for all major telecom operators.',
  },
  {
    id: 'dth-recharge',
    name: 'DTH Recharge',
    category: 'Recharge & Bill Payment',
    icon: 'Tv',
    status: 'Coming Soon',
    description:
      'Quickly recharge DTH television subscriptions and manage monthly channel plans.',
  },
  {
    id: 'broadband',
    name: 'Broadband',
    category: 'Recharge & Bill Payment',
    icon: 'Wifi',
    status: 'Coming Soon',
    description:
      'Settle fiber and broadband internet bills for home and small office connections.',
  },
  {
    id: 'water-bill',
    name: 'Water Bill',
    category: 'Recharge & Bill Payment',
    icon: 'Droplets',
    status: 'Coming Soon',
    description:
      'Pay municipal water utility bills with consumer number lookup and digital receipts.',
  },
  {
    id: 'gas-bill',
    name: 'Gas Bill',
    category: 'Recharge & Bill Payment',
    icon: 'Flame',
    status: 'Coming Soon',
    description:
      'Book LPG cylinders and clear piped natural gas (PNG) utility dues effortlessly.',
  },
  {
    id: 'fastag',
    name: 'FASTag',
    category: 'Recharge & Bill Payment',
    icon: 'Car',
    status: 'Coming Soon',
    description:
      'Recharge NHAI FASTag accounts for uninterrupted highway toll plaza travel.',
  },
  {
    id: 'landline',
    name: 'Landline',
    category: 'Recharge & Bill Payment',
    icon: 'PhoneCall',
    status: 'Coming Soon',
    description:
      'Pay residential and business landline telephone bills across leading telecom providers.',
  },
];

export const EDUCATION_SERVICES = [
  {
    id: 'school-fees',
    name: 'School Fees',
    category: 'Education Payment',
    icon: 'School',
    status: 'Coming Soon',
    description:
      'Pay quarterly or monthly school tuition and transport fees with student ID receipts.',
  },
  {
    id: 'college-fees',
    name: 'College Fees',
    category: 'Education Payment',
    icon: 'BookOpen',
    status: 'Coming Soon',
    description:
      'Submit semester tuition, hostel, and academic charges for affiliated colleges.',
  },
  {
    id: 'university-fees',
    name: 'University Fees',
    category: 'Education Payment',
    icon: 'GraduationCap',
    status: 'Coming Soon',
    description:
      'Clear university registration, enrollment, and degree fee payments digitally.',
  },
  {
    id: 'examination-fees',
    name: 'Examination Fees',
    category: 'Education Payment',
    icon: 'FileCheck2',
    status: 'Coming Soon',
    description:
      'Pay board, entrance, and competitive examination fees with instant reference slips.',
  },
  {
    id: 'coaching-fees',
    name: 'Coaching Fees',
    category: 'Education Payment',
    icon: 'Award',
    status: 'Coming Soon',
    description:
      'Pay tuition installments for test-prep institutes and skill development academies.',
  },
];

export const ALL_DASHBOARD_SERVICES = [
  ...BANKING_SERVICES,
  ...RECHARGE_BILL_SERVICES,
  ...EDUCATION_SERVICES,
];

export const DEMO_TRANSACTIONS = [
  {
    id: 'TXN-DEMO-90481',
    reference: 'BEOK-REF-20261220-90481',
    service: 'Electricity Bill',
    category: 'Recharge & Bill Payment',
    provider: 'BESCOM Power Utility (Demo)',
    date: '20 Dec 2026',
    time: '06:42 PM',
    amount: '₹2,450.00',
    status: 'Success',
    paymentMethod: 'UPI (Demo)',
    customerNote: 'Monthly home electricity bill — Demo Record',
  },
  {
    id: 'TXN-DEMO-90476',
    reference: 'BEOK-REF-20261219-90476',
    service: 'Mobile Recharge',
    category: 'Recharge & Bill Payment',
    provider: 'Airtel Prepaid (Demo)',
    date: '19 Dec 2026',
    time: '02:15 PM',
    amount: '₹599.00',
    status: 'Success',
    paymentMethod: 'BE.OKPAY Demo Wallet',
    customerNote: '84-day unlimited prepaid pack — Demo Record',
  },
  {
    id: 'TXN-DEMO-90462',
    reference: 'BEOK-REF-20261218-90462',
    service: 'Credit Card Bill Payment',
    category: 'Banking Services',
    provider: 'HDFC Bank Card Bill (Demo)',
    date: '18 Dec 2026',
    time: '11:08 AM',
    amount: '₹8,200.00',
    status: 'Pending',
    paymentMethod: 'Net Banking (Demo)',
    customerNote: 'Statement cycle payment — Demo Record',
  },
  {
    id: 'TXN-DEMO-90455',
    reference: 'BEOK-REF-20261217-90455',
    service: 'School Fees',
    category: 'Education Payment',
    provider: 'National Public School (Demo)',
    date: '17 Dec 2026',
    time: '09:30 AM',
    amount: '₹6,500.00',
    status: 'Success',
    paymentMethod: 'UPI (Demo)',
    customerNote: 'Term 3 tuition installment — Demo Record',
  },
  {
    id: 'TXN-DEMO-90441',
    reference: 'BEOK-REF-20261215-90441',
    service: 'Money Transfer',
    category: 'Banking Services',
    provider: 'IMPS Domestic Transfer (Demo)',
    date: '15 Dec 2026',
    time: '04:51 PM',
    amount: '₹4,000.00',
    status: 'Failed',
    paymentMethod: 'Bank Transfer (Demo)',
    customerNote: 'Sample failed transaction preview — Demo Record',
  },
  {
    id: 'TXN-DEMO-90433',
    reference: 'BEOK-REF-20261214-90433',
    service: 'Broadband',
    category: 'Recharge & Bill Payment',
    provider: 'ACT Fibernet (Demo)',
    date: '14 Dec 2026',
    time: '08:19 PM',
    amount: '₹1,179.00',
    status: 'Success',
    paymentMethod: 'Debit Card (Demo)',
    customerNote: 'Monthly fiber internet bill — Demo Record',
  },
  {
    id: 'TXN-DEMO-90419',
    reference: 'BEOK-REF-20261212-90419',
    service: 'FASTag',
    category: 'Recharge & Bill Payment',
    provider: 'ICICI FASTag Recharge (Demo)',
    date: '12 Dec 2026',
    time: '07:05 AM',
    amount: '₹1,000.00',
    status: 'Pending',
    paymentMethod: 'UPI (Demo)',
    customerNote: 'Highway toll balance top-up — Demo Record',
  },
  {
    id: 'TXN-DEMO-90402',
    reference: 'BEOK-REF-20261210-90402',
    service: 'DTH Recharge',
    category: 'Recharge & Bill Payment',
    provider: 'Tata Play DTH (Demo)',
    date: '10 Dec 2026',
    time: '05:22 PM',
    amount: '₹425.00',
    status: 'Success',
    paymentMethod: 'BE.OKPAY Demo Wallet',
    customerNote: 'HD family pack renewal — Demo Record',
  },
];

export const DASHBOARD_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Demo Mode Active',
    message:
      'All balances and transaction entries shown on this dashboard are sample DEMO records.',
    time: 'Just now',
    type: 'info',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'KYC Verification Pending',
    message:
      'Complete your profile checklist to stay ready when live BE.OKPAY services launch.',
    time: '2 hours ago',
    type: 'warning',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Sample Receipt Available',
    message:
      'Demo receipt for TXN-DEMO-90481 (Electricity Bill) is ready for preview.',
    time: 'Yesterday',
    type: 'success',
    unread: true,
  },
  {
    id: 'notif-4',
    title: 'Security Reminder',
    message:
      'BE.OKPAY will never ask for your card CVV, PIN, or OTP via phone or chat.',
    time: '2 days ago',
    type: 'info',
    unread: false,
  },
];

export const LATEST_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    badge: 'Platform Update',
    title: 'Customer Dashboard v1.0 Preview',
    description:
      'Explore Banking, Utility Bill Payment, and Education Fee workflows in our unified customer portal.',
    date: 'Dec 21, 2026',
  },
  {
    id: 'ann-2',
    badge: 'Upcoming',
    title: 'BBPS & PSP API Integration Roadmap',
    description:
      'Live bill fetch, instant settlements, and real wallet top-ups will activate after regulatory & PSP onboarding.',
    date: 'Dec 18, 2026',
  },
  {
    id: 'ann-3',
    badge: 'Education Hub',
    title: 'Expanded Institution Fee Directory',
    description:
      'School, College, University, Examination, and Coaching fee categories are being onboarded across India.',
    date: 'Dec 14, 2026',
  },
];

export const PROFILE_COMPLETION_STEPS = [
  { id: 'step-1', label: 'Basic Account Details', completed: true },
  { id: 'step-2', label: 'Email & Mobile Contact (Demo)', completed: true },
  { id: 'step-3', label: 'Security Preferences Reviewed', completed: true },
  { id: 'step-4', label: 'KYC Document Verification', completed: false },
];
