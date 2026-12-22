/**
 * Complete BE.OKPAY Services Catalog structured across 5 core fintech bands:
 * 1. Banking Services
 * 2. Bill Payment Services (BBPS)
 * 3. Recharge Services
 * 4. Micro ATM & mPOS Services
 * 5. Education Services
 *
 * All services are clearly labeled "Coming Soon" until approved payment service
 * provider (PSP) APIs are integrated in a future phase.
 */

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  {
    id: 'banking',
    label: 'Banking',
    sectionTitle: 'Banking Services',
    sectionDescription:
      'Comprehensive banking solutions to serve rural and urban communities. Offer essential financial and payout services from one unified BE.OKPAY counter.',
    sectionIcon: 'Landmark',
    cardVariant: 'compact',
    bandBg: 'white',
    gridCols: 'md:grid-cols-2 lg:grid-cols-3',
    containerWidth: 'max-w-6xl',
  },
  {
    id: 'bbps',
    label: 'Bill Payments (BBPS)',
    sectionTitle: 'Bill Payment Services (BBPS)',
    sectionDescription:
      'One-stop solution for all bill payments and utility services. Help customers avoid long queues with quick digital receipts and organized tracking.',
    sectionIcon: 'ReceiptText',
    cardVariant: 'checklist',
    bandBg: 'tinted',
    gridCols: 'md:grid-cols-2 lg:grid-cols-3',
    containerWidth: 'max-w-6xl',
  },
  {
    id: 'recharge',
    label: 'Recharge',
    sectionTitle: 'Recharge Services',
    sectionDescription:
      'Instant recharge services for mobile, DTH, and data cards across major Indian telecom operators.',
    sectionIcon: 'Smartphone',
    cardVariant: 'compact-white',
    bandBg: 'tinted-deep',
    gridCols: 'md:grid-cols-3',
    containerWidth: 'max-w-6xl',
  },
  {
    id: 'micro-atm',
    label: 'Micro ATM & mPOS',
    sectionTitle: 'Micro ATM & mPOS Services',
    sectionDescription:
      'Transform your retail store into a neighborhood banking point with Micro ATM and mPOS solutions for cash withdrawal and digital card acceptance.',
    sectionIcon: 'Terminal',
    cardVariant: 'checklist',
    bandBg: 'white',
    gridCols: 'md:grid-cols-2',
    containerWidth: 'max-w-4xl',
  },
  {
    id: 'education',
    label: 'Education',
    sectionTitle: 'Education Services',
    sectionDescription:
      'Enable students, parents, and institutions with easy access to education-related fee payments, exam applications, and academic services.',
    sectionIcon: 'GraduationCap',
    cardVariant: 'checklist',
    bandBg: 'tinted',
    gridCols: 'md:grid-cols-2 lg:grid-cols-3',
    containerWidth: 'max-w-6xl',
  },
];

/**
 * Maps URL hashes from homepage and footer links to category IDs.
 */
export const HASH_TO_CATEGORY = {
  '#banking': 'banking',
  '#utility': 'bbps',
  '#bbps': 'bbps',
  '#recharge': 'recharge',
  '#recharge-bills': 'bbps',
  '#micro-atm': 'micro-atm',
  '#insurance': 'bbps',
  '#other-utilities': 'bbps',
  '#education': 'education',
};

export const SERVICES_LIST = [
  // =========================================================================
  // 1. BANKING SERVICES (9 cards — 3x3 compact ice-blue grid)
  // =========================================================================
  {
    id: 'cash-withdrawal',
    name: 'Cash Withdrawal',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'Banknote',
    status: 'Coming Soon',
    shortDescription:
      'Provide micro-ATM and assisted withdrawal facilities for customers in your local area.',
    details:
      'Enable neighborhood cash withdrawal and deposit assistance using verified biometric or card-based micro-ATM workflows once PSP APIs are integrated.',
    features: [
      'Instant Withdrawal Assistance',
      'All Major Indian Banks Supported',
      'Digital Receipt Generation',
    ],
    demoFields: [
      { label: 'Bank Name', placeholder: 'Select Customer Bank', type: 'text' },
      { label: 'Customer Mobile Number', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'Withdrawal Amount (INR)', placeholder: 'e.g., 2000', type: 'number' },
      { label: 'Transaction Reference', placeholder: 'Auto-generated when live', type: 'text' },
    ],
  },
  {
    id: 'money-transfer',
    name: 'Money Transfer',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'ArrowLeftRight',
    status: 'Coming Soon',
    shortDescription:
      'Facilitate domestic money transfers through NEFT, IMPS, and assisted banking channels.',
    details:
      'Fast bank-to-bank domestic remittance workflows built for customers and retail counters with clear transaction tracking.',
    features: [
      'IMPS & NEFT Ready Flows',
      'Beneficiary Account Verification',
      'Instant Status Updates',
    ],
    demoFields: [
      { label: 'Sender Mobile Number', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'Recipient Account Number', placeholder: 'Enter bank account number', type: 'text' },
      { label: 'Bank IFSC Code', placeholder: 'e.g., SBIN0001234', type: 'text' },
      { label: 'Transfer Amount (INR)', placeholder: 'e.g., 5000', type: 'number' },
    ],
  },
  {
    id: 'account-opening',
    name: 'Account Opening',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'UserPlus',
    status: 'Coming Soon',
    shortDescription:
      'Assist customers in opening savings accounts, current accounts, and deposits with partner banks.',
    details:
      'Guided digital onboarding assistance for partner bank savings and business current accounts upon authorized bank partnerships.',
    features: [
      'Savings & Current Account Leads',
      'Digital KYC Guidance',
      'Partner Bank Onboarding',
    ],
    demoFields: [
      { label: 'Applicant Full Name', placeholder: 'Full legal name', type: 'text' },
      { label: 'Account Type', placeholder: 'Savings / Current Account', type: 'text' },
      { label: 'Mobile Number', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'City / Pincode', placeholder: 'e.g., 400001', type: 'text' },
    ],
  },
  {
    id: 'aadhaar-banking-aeps',
    name: 'Aadhaar Banking (AEPS)',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'Fingerprint',
    status: 'Coming Soon',
    shortDescription:
      'Enable Aadhaar-enabled payment system (AEPS) for quick and secure assisted banking transactions.',
    details:
      'Supports Aadhaar-linked banking operations through approved NPCI/PSP biometric channels once compliance and live integration are complete.',
    features: [
      'Biometric-Verified Workflows',
      'Cash Withdrawal & Mini Statement',
      'Rural & Urban Financial Inclusion',
    ],
    demoFields: [
      { label: 'Bank Name', placeholder: 'Select Aadhaar-linked Bank', type: 'text' },
      { label: 'Customer Mobile Number', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'Service Type', placeholder: 'Withdrawal / Mini Statement', type: 'text' },
      { label: 'Amount (INR)', placeholder: 'e.g., 1000', type: 'number' },
    ],
  },
  {
    id: 'balance-inquiry',
    name: 'Balance Inquiry',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'FileSearch',
    status: 'Coming Soon',
    shortDescription:
      'Provide instant balance inquiry and mini statement services through authorized banking rails.',
    details:
      'Quickly check account balances and recent transaction summaries for walk-in customers with zero manual paperwork.',
    features: [
      'Real-Time Balance Check',
      'Mini Statement View',
      'Multi-Bank Compatibility',
    ],
    demoFields: [
      { label: 'Bank Name', placeholder: 'Select Customer Bank', type: 'text' },
      { label: 'Customer Mobile Number', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'Inquiry Mode', placeholder: 'Balance Check / Mini Statement', type: 'text' },
    ],
  },
  {
    id: 'digital-payments',
    name: 'Digital Payments',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'QrCode',
    status: 'Coming Soon',
    shortDescription:
      'Accept digital payments through UPI, QR codes, and mobile wallets for seamless collections.',
    details:
      'Unified merchant acceptance tools for QR collections, UPI payment links, and daily settlement summaries.',
    features: [
      'Dynamic & Static QR Support',
      'UPI & Wallet Acceptance',
      'Organized Settlement Logs',
    ],
    demoFields: [
      { label: 'Merchant Outlet ID', placeholder: 'e.g., BEOK-SHOP-01', type: 'text' },
      { label: 'Collection Mode', placeholder: 'UPI QR / Payment Link', type: 'text' },
      { label: 'Amount (INR)', placeholder: 'e.g., 1250', type: 'number' },
    ],
  },
  {
    id: 'card-payment-in',
    name: 'Card Payment In',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'CreditCard',
    status: 'Coming Soon',
    shortDescription:
      'Accept incoming card-based collections with structured tracking and transparent settlement.',
    details:
      'Designed for retail agents and merchants to collect card payments through approved gateways once live. Sensitive card details are never stored in browser storage.',
    features: [
      'Merchant Collection Tracking',
      'Transparent Settlement View',
      'Gateway-Secured Processing',
    ],
    demoFields: [
      { label: 'Merchant / Reference ID', placeholder: 'e.g., BEOK-MCH-1024', type: 'text' },
      { label: 'Customer Mobile Number', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'Collection Amount (INR)', placeholder: 'e.g., 2500', type: 'number' },
      { label: 'Payment Purpose', placeholder: 'e.g., Invoice Payment', type: 'text' },
    ],
  },
  {
    id: 'card-payment-out',
    name: 'Card Payment Out',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'ArrowUpRight',
    status: 'Coming Soon',
    shortDescription:
      'Manage outbound payout disbursements to verified accounts with clear digital receipts.',
    details:
      'Streamlined outbound payout portal for authorized partners and businesses with transparent audit trails.',
    features: [
      'Verified Beneficiary Payouts',
      'Clear Transaction Logs',
      'Downloadable Receipts',
    ],
    demoFields: [
      { label: 'Beneficiary Name', placeholder: 'Account holder full name', type: 'text' },
      { label: 'Account / Payout Reference', placeholder: 'Verified account ID', type: 'text' },
      { label: 'IFSC Code', placeholder: 'e.g., HDFC0000123', type: 'text' },
      { label: 'Payout Amount (INR)', placeholder: 'e.g., 4500', type: 'number' },
    ],
  },
  {
    id: 'vendor-payment',
    name: 'Vendor Payment',
    category: 'banking',
    categoryLabel: 'Banking Services',
    icon: 'BriefcaseBusiness',
    status: 'Coming Soon',
    shortDescription:
      'Settle supplier invoices and B2B vendor payouts directly from your BE.OKPAY portal.',
    details:
      'Built for distributors, retailers, and enterprises to pay suppliers with invoice references and clear reconciliation records.',
    features: [
      'Invoice & GST Reference Tagging',
      'Scheduled Supplier Payouts',
      'Complete Payment Ledger',
    ],
    demoFields: [
      { label: 'Vendor Business Name', placeholder: 'e.g., Bharat Wholesale Co.', type: 'text' },
      { label: 'Invoice Number', placeholder: 'e.g., INV-2026-104', type: 'text' },
      { label: 'Vendor Account Reference', placeholder: 'Verified bank / UPI ID', type: 'text' },
      { label: 'Invoice Amount (INR)', placeholder: 'e.g., 15000', type: 'number' },
    ],
  },

  // =========================================================================
  // 2. BILL PAYMENT SERVICES (BBPS) (9 cards — 3x3 white checklist cards)
  // =========================================================================
  {
    id: 'electricity-bills',
    name: 'Electricity Bills',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'Zap',
    status: 'Coming Soon',
    shortDescription:
      'Pay electricity bills for all major power distribution companies across India with instant confirmation.',
    details:
      'Covers state DISCOMs and private electricity boards nationwide with quick consumer number lookup once BBPS APIs are live.',
    features: [
      'All Power Distribution Companies',
      'Instant Payment Confirmation',
      'Auto Bill Reminders',
      'Payment History',
      'Quick & Secure Process',
    ],
    demoFields: [
      { label: 'State & Electricity Board', placeholder: 'e.g., MSEDCL / BSES / Tata Power', type: 'text' },
      { label: 'Consumer / CA Number', placeholder: 'Enter consumer number', type: 'text' },
      { label: 'Customer Mobile Number', placeholder: 'For receipt SMS', type: 'tel' },
      { label: 'Bill Amount (INR)', placeholder: 'Auto-fetched when live', type: 'number' },
    ],
  },
  {
    id: 'gas-bill-payment',
    name: 'Gas Bill Payment',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'Flame',
    status: 'Coming Soon',
    shortDescription:
      'Pay piped natural gas (PNG) bills and book LPG gas cylinders for all major gas agencies across India.',
    details:
      'Supports city gas distribution bills (IGL, MGL, Adani Gas) as well as LPG cylinder bookings (Indane, HP Gas, Bharat Gas).',
    features: [
      'All LPG & PNG Gas Agencies',
      'Cylinder Booking Support',
      'Instant Payment Receipt',
      'Consumer ID Lookup',
      '24/7 Availability',
    ],
    demoFields: [
      { label: 'Gas Provider', placeholder: 'e.g., IGL / Indane / HP Gas', type: 'text' },
      { label: 'BP Number / LPG ID', placeholder: 'Enter customer ID', type: 'text' },
      { label: 'Registered Mobile', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'Bill / Refill Amount (INR)', placeholder: 'Auto-fetched when live', type: 'number' },
    ],
  },
  {
    id: 'water-bills',
    name: 'Water Bills',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'Waves',
    status: 'Coming Soon',
    shortDescription:
      'Convenient water bill payment for municipal corporations and water supply boards nationwide.',
    details:
      'Settle residential and commercial municipal water supply dues quickly without standing in long queues.',
    features: [
      'All Municipal Corporations',
      'Water Supply Boards',
      'Instant Confirmation',
      'Multiple Payment Options',
      'Digital Receipts',
    ],
    demoFields: [
      { label: 'Water Supply Board', placeholder: 'e.g., Delhi Jal Board / BWSSB', type: 'text' },
      { label: 'KNO / Connection ID', placeholder: 'Enter water connection ID', type: 'text' },
      { label: 'Bill Amount (INR)', placeholder: 'e.g., 640', type: 'number' },
    ],
  },
  {
    id: 'broadband-landline',
    name: 'Broadband & Landline',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'Wifi',
    status: 'Coming Soon',
    shortDescription:
      'Pay broadband internet and landline telephone bills for all major service providers instantly.',
    details:
      'Covers fiber broadband ISPs (JioFiber, Airtel Xstream, ACT) and fixed-line providers (BSNL, MTNL, Airtel) from one interface.',
    features: [
      'All Major Fiber ISPs',
      'BSNL, MTNL & Private Landlines',
      'Instant Bill Lookup',
      'Payment History Tracking',
      'Digital Receipts',
    ],
    demoFields: [
      { label: 'Service Provider', placeholder: 'e.g., Airtel Xstream / BSNL / ACT', type: 'text' },
      { label: 'Account / Landline No.', placeholder: 'Enter account or STD+number', type: 'text' },
      { label: 'Bill Amount (INR)', placeholder: 'e.g., 999', type: 'number' },
    ],
  },
  {
    id: 'credit-card-bills',
    name: 'Credit Card Bills',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'WalletCards',
    status: 'Coming Soon',
    shortDescription:
      'Pay credit card bills for all major banks with instant payment confirmation and due reminders.',
    details:
      'Clear credit card statements across Indian banks through BBPS-aligned workflows once live. Full card numbers and CVV are never stored in browser storage.',
    features: [
      'All Major Indian Banks',
      'Instant Payment Confirmation',
      'Due Date Reminders',
      'Transparent Settlement',
      'Digital Receipts',
    ],
    demoFields: [
      { label: 'Issuing Bank', placeholder: 'Select Issuing Bank', type: 'text' },
      { label: 'Last 4 Digits (Demo)', placeholder: 'XXXX', type: 'text' },
      { label: 'Registered Mobile Number', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'Bill Amount (INR)', placeholder: 'e.g., 7500', type: 'number' },
    ],
  },
  {
    id: 'insurance-premium',
    name: 'Insurance Premium',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'FileText',
    status: 'Coming Soon',
    shortDescription:
      'Pay life, health, and vehicle insurance premiums for all major insurance companies online.',
    details:
      'Keep family and vehicle policies active with timely premium renewals and downloadable payment receipts.',
    features: [
      'Life, Health & Motor Policies',
      'Leading Indian Insurers',
      'Policy Number Verification',
      'Instant Digital Receipts',
      '24/7 Portal Access',
    ],
    demoFields: [
      { label: 'Insurance Provider', placeholder: 'e.g., LIC / HDFC Life / ICICI Lombard', type: 'text' },
      { label: 'Policy Number', placeholder: 'Enter policy number', type: 'text' },
      { label: 'Date of Birth / Mobile', placeholder: 'DD/MM/YYYY or Mobile', type: 'text' },
      { label: 'Premium Amount (INR)', placeholder: 'e.g., 6800', type: 'number' },
    ],
  },
  {
    id: 'fastag-recharge',
    name: 'FASTag Recharge',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'CarFront',
    status: 'Coming Soon',
    shortDescription:
      'Recharge NETC FASTag accounts for personal cars and commercial fleet vehicles across issuer banks.',
    details:
      'Keep highway toll journeys uninterrupted with fast vehicle registration lookup and tag balance top-ups.',
    features: [
      'All NETC Issuer Banks',
      'Personal & Fleet Vehicles',
      'Vehicle Number Lookup',
      'Instant Confirmation',
      'Recharge History',
    ],
    demoFields: [
      { label: 'Issuer Bank', placeholder: 'e.g., ICICI / HDFC / SBI / IDFC', type: 'text' },
      { label: 'Vehicle Registration No.', placeholder: 'e.g., MH12AB1234', type: 'text' },
      { label: 'Recharge Amount (INR)', placeholder: 'e.g., 500', type: 'number' },
    ],
  },
  {
    id: 'municipal-housing-payments',
    name: 'Municipal Tax & Housing Society',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'Building2',
    status: 'Coming Soon',
    shortDescription:
      'Pay municipal property taxes, civic dues, and residential housing society maintenance online.',
    details:
      'Supports local municipal corporation tax assessments and RWA/apartment maintenance settlements with verified receipts.',
    features: [
      'Property & Civic Tax Payments',
      'Housing Society Maintenance',
      'Flat & Assessment ID Lookup',
      'Digital Receipts',
      'Organized Payment Records',
    ],
    demoFields: [
      { label: 'Municipality / Society Name', placeholder: 'e.g., BMC / Green Valley RWA', type: 'text' },
      { label: 'Property / Flat ID', placeholder: 'e.g., Tower A - 302', type: 'text' },
      { label: 'Amount (INR)', placeholder: 'e.g., 3500', type: 'number' },
    ],
  },
  {
    id: 'hospital-subscription-payments',
    name: 'Hospital & Subscription Payments',
    category: 'bbps',
    categoryLabel: 'Bill Payments (BBPS)',
    icon: 'HeartPulse',
    status: 'Coming Soon',
    shortDescription:
      'Settle participating hospital invoices, diagnostic bills, and recurring digital subscriptions.',
    details:
      'Brings healthcare bill settlement and OTT/digital membership renewals together in one organized workflow.',
    features: [
      'Hospital & Pathology Bills',
      'OTT & Digital Subscriptions',
      'Patient UHID / Subscriber ID',
      'Instant Confirmation',
      'Easy Receipt Access',
    ],
    demoFields: [
      { label: 'Hospital / Service Provider', placeholder: 'Enter hospital or brand name', type: 'text' },
      { label: 'UHID / Subscriber ID', placeholder: 'Enter bill or member ID', type: 'text' },
      { label: 'Amount (INR)', placeholder: 'e.g., 1499', type: 'number' },
    ],
  },

  // =========================================================================
  // 3. RECHARGE SERVICES (3 cards — 3-col crisp white cards)
  // =========================================================================
  {
    id: 'mobile-recharge',
    name: 'Mobile Recharge',
    category: 'recharge',
    categoryLabel: 'Recharge Services',
    icon: 'Smartphone',
    status: 'Coming Soon',
    shortDescription:
      'Instant mobile recharge for all operators including prepaid, postpaid, and special plans with instant confirmation.',
    details:
      'Supports Jio, Airtel, Vi, and BSNL across all Indian telecom circles with plan discovery once live APIs are active.',
    features: [
      'Prepaid & Postpaid Support',
      'All Indian Telecom Circles',
      'Instant Recharge Confirmation',
    ],
    demoFields: [
      { label: 'Mobile Number', placeholder: '10-digit mobile number', type: 'tel' },
      { label: 'Operator', placeholder: 'Jio / Airtel / Vi / BSNL', type: 'text' },
      { label: 'Circle', placeholder: 'Select Telecom Circle', type: 'text' },
      { label: 'Plan Amount (INR)', placeholder: 'e.g., 299', type: 'number' },
    ],
  },
  {
    id: 'dth-recharge',
    name: 'DTH Recharge',
    category: 'recharge',
    categoryLabel: 'Recharge Services',
    icon: 'Tv',
    status: 'Coming Soon',
    shortDescription:
      'Quick DTH recharge for all major service providers with combo packs, validity plans, and fast activation.',
    details:
      'Renew Tata Play, Airtel Digital TV, Dish TV, d2h, and Sun Direct subscriptions seamlessly.',
    features: [
      'All Major DTH Operators',
      'Subscriber ID Verification',
      'Fast Plan Activation',
    ],
    demoFields: [
      { label: 'DTH Operator', placeholder: 'Tata Play / Airtel DTH / Dish TV', type: 'text' },
      { label: 'Subscriber ID', placeholder: 'Enter viewing card / subscriber ID', type: 'text' },
      { label: 'Recharge Amount (INR)', placeholder: 'e.g., 350', type: 'number' },
    ],
  },
  {
    id: 'data-card-recharge',
    name: 'Data Card Recharge',
    category: 'recharge',
    categoryLabel: 'Recharge Services',
    icon: 'Router',
    status: 'Coming Soon',
    shortDescription:
      'Recharge data cards and portable Wi-Fi dongles for all telecom operators with flexible data plans.',
    details:
      'Keep portable hotspots and USB data cards topped up with high-speed data vouchers and monthly packs.',
    features: [
      'All Telecom Dongles & Hotspots',
      'Data & Validity Add-ons',
      'Digital Payment Receipts',
    ],
    demoFields: [
      { label: 'Operator', placeholder: 'JioFi / Airtel / Vi / BSNL', type: 'text' },
      { label: 'Data Card Number', placeholder: 'Enter 10-digit dongle number', type: 'tel' },
      { label: 'Pack Amount (INR)', placeholder: 'e.g., 399', type: 'number' },
    ],
  },

  // =========================================================================
  // 4. MICRO ATM & mPOS SERVICES (2 wide centered white checklist cards)
  // =========================================================================
  {
    id: 'micro-atm',
    name: 'Micro ATM',
    category: 'micro-atm',
    categoryLabel: 'Micro ATM & mPOS',
    icon: 'Cpu',
    status: 'Coming Soon',
    shortDescription:
      'Offer cash withdrawal and deposit services with secure authentication through a portable Micro ATM device.',
    details:
      'Turn any retail outlet into a mini-banking point offering debit card cash withdrawals, balance checks, and mini statements once partner hardware & PSP integration go live.',
    features: [
      'Cash Withdrawal & Deposit',
      'Balance Inquiry',
      'Mini Statement',
      'Aadhaar & Card Authentication',
      'All Banks Supported',
      'Transparent Partner Commission Structure',
    ],
    demoFields: [
      { label: 'Retailer / Agent ID', placeholder: 'e.g., BEOK-AGT-204', type: 'text' },
      { label: 'Device Serial Number', placeholder: 'Micro ATM terminal ID', type: 'text' },
      { label: 'Transaction Type', placeholder: 'Cash Withdrawal / Balance Inquiry', type: 'text' },
      { label: 'Amount (INR)', placeholder: 'e.g., 2500', type: 'number' },
    ],
  },
  {
    id: 'mpos-device',
    name: 'mPOS Device',
    category: 'micro-atm',
    categoryLabel: 'Micro ATM & mPOS',
    icon: 'MonitorSmartphone',
    status: 'Coming Soon',
    shortDescription:
      'Accept card payments anywhere with a portable mPOS terminal supporting major debit and credit cards.',
    details:
      'Compact Bluetooth/4G point-of-sale payment acceptance supporting chip, contactless tap, and dynamic QR payments for merchants and retail agents.',
    features: [
      'Card Payment Acceptance',
      'Contactless Payments',
      'QR Code Payments',
      'Fast Settlement Support',
      'Digital Receipts',
      'Portable & User-Friendly',
    ],
    demoFields: [
      { label: 'Merchant Outlet Name', placeholder: 'Enter store or business name', type: 'text' },
      { label: 'Terminal / mPOS ID', placeholder: 'e.g., MPOS-88392', type: 'text' },
      { label: 'Payment Mode', placeholder: 'Card / Contactless / QR', type: 'text' },
      { label: 'Sale Amount (INR)', placeholder: 'e.g., 1850', type: 'number' },
    ],
  },

  // =========================================================================
  // 5. EDUCATION SERVICES (6 cards — 3x2 white checklist cards)
  // =========================================================================
  {
    id: 'school-college-fees',
    name: 'School & College Fees',
    category: 'education',
    categoryLabel: 'Education Services',
    icon: 'School',
    status: 'Coming Soon',
    shortDescription:
      'Collect and pay school and college tuition fees digitally with instant receipts and secure processing.',
    details:
      'Designed for parents, students, and retail counters to pay quarterly tuition, hostel, and transport fees seamlessly.',
    features: [
      'Schools & Degree Colleges',
      'Instant Digital Receipts',
      'Secure Transactions',
      'Easy Reconciliation',
    ],
    demoFields: [
      { label: 'School / College Name', placeholder: 'Enter institution name', type: 'text' },
      { label: 'Student Admission / Roll No.', placeholder: 'e.g., ADM-2026-412', type: 'text' },
      { label: 'Fee Term', placeholder: 'e.g., Semester 2 / Term 3', type: 'text' },
      { label: 'Fee Amount (INR)', placeholder: 'e.g., 8500', type: 'number' },
    ],
  },
  {
    id: 'exam-application-fees',
    name: 'Exam & Application Fees',
    category: 'education',
    categoryLabel: 'Education Services',
    icon: 'FileCheck2',
    status: 'Coming Soon',
    shortDescription:
      'Facilitate payment for competitive exams, entrance tests, and online academic application forms.',
    details:
      'Timely fee submission for board examinations, university entrance tests, and government recruitment applications.',
    features: [
      'Government & Private Exams',
      'Entrance Test Fees',
      'Instant Confirmation',
      'Payment History',
    ],
    demoFields: [
      { label: 'Exam Authority / Board', placeholder: 'e.g., State Board / University Exam', type: 'text' },
      { label: 'Application / Form ID', placeholder: 'Enter application number', type: 'text' },
      { label: 'Candidate Name', placeholder: 'Full name as on form', type: 'text' },
      { label: 'Exam Fee (INR)', placeholder: 'e.g., 1200', type: 'number' },
    ],
  },
  {
    id: 'online-courses-coaching',
    name: 'Online Courses & Coaching',
    category: 'education',
    categoryLabel: 'Education Services',
    icon: 'BookOpen',
    status: 'Coming Soon',
    shortDescription:
      'Accept and process payments for online courses, coaching institutes, and digital learning platforms.',
    details:
      'Supports test-prep academies, skill development institutes, and recurring coaching batch fee installments.',
    features: [
      'Coaching Institutes',
      'E-Learning Platforms',
      'Flexible Payment Options',
      'Partner Commission Support',
    ],
    demoFields: [
      { label: 'Institute / Platform Name', placeholder: 'Enter coaching or academy name', type: 'text' },
      { label: 'Student Batch / ID', placeholder: 'e.g., BATCH-2026-A', type: 'text' },
      { label: 'Installment Amount (INR)', placeholder: 'e.g., 4500', type: 'number' },
    ],
  },
  {
    id: 'university-fees',
    name: 'University Fees',
    category: 'education',
    categoryLabel: 'Education Services',
    icon: 'GraduationCap',
    status: 'Coming Soon',
    shortDescription:
      'Pay central, state, and private university semester tuition, registration, and convocation dues.',
    details:
      'Streamlines university fee settlements with student enrollment verification and downloadable payment confirmations.',
    features: [
      'State & Private Universities',
      'Semester & Registration Dues',
      'Verified Student ID Tagging',
      'Instant Receipts',
    ],
    demoFields: [
      { label: 'University Name', placeholder: 'Enter university name', type: 'text' },
      { label: 'Enrollment Number', placeholder: 'e.g., UNI-2026-9910', type: 'text' },
      { label: 'Fee Amount (INR)', placeholder: 'e.g., 22000', type: 'number' },
    ],
  },
  {
    id: 'scholarship-education-loans',
    name: 'Scholarship & Education Loans',
    category: 'education',
    categoryLabel: 'Education Services',
    icon: 'Wallet',
    status: 'Coming Soon',
    shortDescription:
      'Assist students with scholarship form payments, education loan EMI repayments, and guidance.',
    details:
      'Helps students and families manage education loan EMI schedules and scholarship portal application requirements.',
    features: [
      'Scholarship Assistance',
      'Education Loan EMI Support',
      'Document Guidance',
      'Organized Payment Tracking',
    ],
    demoFields: [
      { label: 'Bank / Scholarship Portal', placeholder: 'e.g., SBI / HDFC Credila / NSP', type: 'text' },
      { label: 'Loan / Application Number', placeholder: 'Enter reference number', type: 'text' },
      { label: 'Amount (INR)', placeholder: 'e.g., 9200', type: 'number' },
    ],
  },
  {
    id: 'certificates-results',
    name: 'Certificates & Results',
    category: 'education',
    categoryLabel: 'Education Services',
    icon: 'Award',
    status: 'Coming Soon',
    shortDescription:
      'Provide assisted access to academic document requests, mark sheets, and certificate verification fees.',
    details:
      'Supports students requesting verified transcripts, migration certificates, and digital academic records via partner portals.',
    features: [
      'Digital Certificates',
      'Result & Transcript Requests',
      'Verification Support',
      'Quick Processing',
    ],
    demoFields: [
      { label: 'Board / University Name', placeholder: 'Enter issuing board or university', type: 'text' },
      { label: 'Roll / Registration Number', placeholder: 'Enter student roll number', type: 'text' },
      { label: 'Document Type', placeholder: 'Marksheet / Migration / Transcript', type: 'text' },
      { label: 'Service Fee (INR)', placeholder: 'e.g., 350', type: 'number' },
    ],
  },
];
