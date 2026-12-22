/**
 * Complete DEMO DATA for the BE.OKPAY Admin Panel (/admin/*).
 * Strictly illustrative frontend demo data — no real authentication, live payments, or API calls.
 */

export const DEMO_ADMIN_PROFILE = {
  name: 'Rajeshwar Nair',
  initials: 'RN',
  role: 'Super Admin (Demo)',
  adminId: 'BEOK-ADM-DEMO-01',
  email: 'admin.demo@beokpay.com',
  mobile: '+91 98•••••001',
  department: 'Platform Operations & Risk',
};

export const ADMIN_SIDEBAR_GROUPS = [
  {
    label: 'Core Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', to: '/admin/dashboard', icon: 'LayoutDashboard' },
    ],
  },
  {
    label: 'User Management',
    items: [
      { id: 'customers', label: 'Customer Management', to: '/admin/customers', icon: 'Users' },
      { id: 'agents', label: 'Agent Management', to: '/admin/agents', icon: 'UserCheck' },
      { id: 'distributors', label: 'Distributor Management', to: '/admin/distributors', icon: 'Building2' },
    ],
  },
  {
    label: 'Transactions & Finance',
    items: [
      { id: 'transactions', label: 'Transaction Management', to: '/admin/transactions', icon: 'ArrowLeftRight' },
      { id: 'services', label: 'Service Management', to: '/admin/services', icon: 'Layers' },
      { id: 'wallets', label: 'Wallet Management', to: '/admin/wallets', icon: 'Wallet' },
      { id: 'commissions', label: 'Commission Management', to: '/admin/commissions', icon: 'BadgeIndianRupee' },
      { id: 'settlements', label: 'Settlement Management', to: '/admin/settlements', icon: 'Landmark' },
      { id: 'reports', label: 'Reports & Analytics', to: '/admin/reports', icon: 'BarChart3' },
    ],
  },
  {
    label: 'Governance & Settings',
    items: [
      { id: 'support', label: 'Support Tickets', to: '/admin/support', icon: 'Headphones' },
      { id: 'notifications', label: 'Notifications', to: '/admin/notifications', icon: 'Bell' },
      { id: 'audit-logs', label: 'Audit Logs', to: '/admin/audit-logs', icon: 'ShieldAlert' },
      { id: 'settings', label: 'Website Settings', to: '/admin/settings', icon: 'Settings' },
      { id: 'profile', label: 'Profile Settings', to: '/admin/profile', icon: 'UserCircle' },
    ],
  },
];

export const ADMIN_SUMMARY_CARDS = [
  { id: 'customers', title: 'Total Customers', value: '18,420', subtext: '+312 demo signups this month', icon: 'Users', accent: 'blue', to: '/admin/customers' },
  { id: 'agents', title: 'Total Agents', value: '1,245', subtext: '1,180 Active · 42 Pending', icon: 'UserCheck', accent: 'navy', to: '/admin/agents' },
  { id: 'distributors', title: 'Total Distributors', value: '86', subtext: 'Across 14 demo states', icon: 'Building2', accent: 'sky', to: '/admin/distributors' },
  { id: 'txns', title: 'Total Transactions', value: '1,42,890', subtext: 'Sample cumulative volume', icon: 'ArrowLeftRight', accent: 'blue', to: '/admin/transactions' },
  { id: 'txn-amount', title: 'Total Transaction Amount', value: '₹ 8,94,20,500', subtext: 'Illustrative gross demo value', icon: 'BadgeIndianRupee', accent: 'emerald', to: '/admin/reports' },
  { id: 'success', title: 'Successful Transactions', value: '1,38,940', subtext: '97.2% demo success ratio', icon: 'CheckCircle2', accent: 'emerald', to: '/admin/transactions' },
  { id: 'failed', title: 'Failed Transactions', value: '2,610', subtext: '1.8% demo failure ratio', icon: 'XCircle', accent: 'rose', to: '/admin/transactions' },
  { id: 'pending', title: 'Pending Transactions', value: '1,340', subtext: '0.9% awaiting demo update', icon: 'Clock', accent: 'amber', to: '/admin/transactions' },
];

export const ADMIN_CHARTS_DATA = {
  transactionOverview: [
    { label: 'Mon', total: 1840, pct: 74 },
    { label: 'Tue', total: 2120, pct: 85 },
    { label: 'Wed', total: 1960, pct: 78 },
    { label: 'Thu', total: 2340, pct: 94 },
    { label: 'Fri', total: 2490, pct: 100 },
    { label: 'Sat', total: 2210, pct: 88 },
    { label: 'Sun', total: 1780, pct: 71 },
  ],
  revenueOverview: [
    { label: 'Jul', value: '₹ 11.4L', pct: 68 },
    { label: 'Aug', value: '₹ 12.9L', pct: 76 },
    { label: 'Sep', value: '₹ 14.2L', pct: 84 },
    { label: 'Oct', value: '₹ 15.6L', pct: 91 },
    { label: 'Nov', value: '₹ 16.4L', pct: 96 },
    { label: 'Dec', value: '₹ 17.1L', pct: 100 },
  ],
  serviceWise: [
    { service: 'Mobile Recharge', share: '34%', volume: '₹ 3.04 Cr', pct: 92 },
    { service: 'Electricity Bill', share: '28%', volume: '₹ 2.50 Cr', pct: 78 },
    { service: 'FASTag & Gas', share: '16%', volume: '₹ 1.43 Cr', pct: 54 },
    { service: 'DTH & Broadband', share: '14%', volume: '₹ 1.25 Cr', pct: 46 },
    { service: 'Education & Water', share: '8%', volume: '₹ 0.72 Cr', pct: 30 },
  ],
};

export const INITIAL_ADMIN_CUSTOMERS = [
  { id: 'CUST-DEMO-1001', name: 'Ananya Verma', email: 'ananya.demo@beokpay.com', mobile: '+91 98•••••114', regDate: '2026-12-20', status: 'Active', city: 'Mumbai' },
  { id: 'CUST-DEMO-1002', name: 'Rohan Deshpande', email: 'rohan.demo@beokpay.com', mobile: '+91 97•••••228', regDate: '2026-12-18', status: 'Active', city: 'Pune' },
  { id: 'CUST-DEMO-1003', name: 'Priya Menon', email: 'priya.demo@beokpay.com', mobile: '+91 99•••••339', regDate: '2026-12-15', status: 'Inactive', city: 'Bengaluru' },
  { id: 'CUST-DEMO-1004', name: 'Kabir Malhotra', email: 'kabir.demo@beokpay.com', mobile: '+91 96•••••442', regDate: '2026-12-12', status: 'Active', city: 'New Delhi' },
  { id: 'CUST-DEMO-1005', name: 'Sneha Iyer', email: 'sneha.demo@beokpay.com', mobile: '+91 95•••••551', regDate: '2026-12-10', status: 'Active', city: 'Chennai' },
  { id: 'CUST-DEMO-1006', name: 'Vikrant Kulkarni', email: 'vikrant.demo@beokpay.com', mobile: '+91 94•••••667', regDate: '2026-12-08', status: 'Inactive', city: 'Nashik' },
  { id: 'CUST-DEMO-1007', name: 'Neha Agarwal', email: 'neha.demo@beokpay.com', mobile: '+91 93•••••778', regDate: '2026-12-05', status: 'Active', city: 'Jaipur' },
];

export const INITIAL_ADMIN_AGENTS = [
  { id: 'AGT-DEMO-402', name: 'Aarav Kulkarni', businessName: 'Kulkarni Digital Seva', mobile: '+91 98•••••321', distributorName: 'Deshmukh FinServe', regDate: '2026-03-14', walletBalance: '₹ 42,850.00', status: 'Active', city: 'Pune' },
  { id: 'AGT-DEMO-415', name: 'Meera Joshi', businessName: 'Joshi PayPoint Services', mobile: '+91 97•••••654', distributorName: 'Deshmukh FinServe', regDate: '2026-04-22', walletBalance: '₹ 31,420.00', status: 'Active', city: 'Nashik' },
  { id: 'AGT-DEMO-429', name: 'Rohan Patil', businessName: 'Patil Smart Utilities', mobile: '+91 99•••••108', distributorName: 'Western Zone Partners', regDate: '2026-12-19', walletBalance: '₹ 0.00', status: 'Pending', city: 'Satara' },
  { id: 'AGT-DEMO-433', name: 'Snehal Gaikwad', businessName: 'Gaikwad FinTech Point', mobile: '+91 96•••••779', distributorName: 'Deshmukh FinServe', regDate: '2026-12-20', walletBalance: '₹ 0.00', status: 'Pending', city: 'Kolhapur' },
  { id: 'AGT-DEMO-441', name: 'Prashant Shinde', businessName: 'Shinde Bill Center', mobile: '+91 95•••••203', distributorName: 'Solapur Pay Hub', regDate: '2026-06-05', walletBalance: '₹ 4,120.00', status: 'Suspended', city: 'Solapur' },
];

export const INITIAL_ADMIN_DISTRIBUTORS = [
  { id: 'DST-DEMO-108', businessName: 'Deshmukh FinServe Distribution', ownerName: 'Vikramaditya Deshmukh', mobile: '+91 98•••••412', regDate: '2026-01-12', walletBalance: '₹ 4,85,250.00', totalAgents: 48, status: 'Active', region: 'Maharashtra West' },
  { id: 'DST-DEMO-112', businessName: 'Western Zone Partners LLP', ownerName: 'Siddharth Mehta', mobile: '+91 97•••••820', regDate: '2026-02-19', walletBalance: '₹ 3,12,400.00', totalAgents: 34, status: 'Active', region: 'Gujarat' },
  { id: 'DST-DEMO-119', businessName: 'Deccan Digital Network', ownerName: 'Lakshmi Narayanan', mobile: '+91 99•••••540', regDate: '2026-12-18', walletBalance: '₹ 0.00', totalAgents: 0, status: 'Pending', region: 'Karnataka' },
  { id: 'DST-DEMO-124', businessName: 'NorthStar FinLink', ownerName: 'Harpreet Singh', mobile: '+91 96•••••901', regDate: '2026-05-04', walletBalance: '₹ 64,100.00', totalAgents: 12, status: 'Suspended', region: 'Punjab' },
];

export const ADMIN_TRANSACTIONS = [
  { id: 'ATXN-DEMO-8801', user: 'Aarav Kulkarni', userType: 'Agent', service: 'Mobile Recharge', amount: '₹ 799.00', commission: '₹ 14.38', date: '2026-12-21', time: '04:12 PM', status: 'Successful', providerRef: 'PROV-XXXX-9081' },
  { id: 'ATXN-DEMO-8802', user: 'Ananya Verma', userType: 'Customer', service: 'Electricity Bill', amount: '₹ 3,420.00', commission: '₹ 0.00', date: '2026-12-21', time: '03:45 PM', status: 'Successful', providerRef: 'BBPS-XXXX-7741' },
  { id: 'ATXN-DEMO-8803', user: 'Meera Joshi', userType: 'Agent', service: 'FASTag', amount: '₹ 1,500.00', commission: '₹ 18.00', date: '2026-12-21', time: '02:20 PM', status: 'Pending', providerRef: 'NETC-XXXX-6620' },
  { id: 'ATXN-DEMO-8804', user: 'Rohan Deshpande', userType: 'Customer', service: 'Broadband', amount: '₹ 1,199.00', commission: '₹ 0.00', date: '2026-12-20', time: '06:10 PM', status: 'Failed', providerRef: 'BBPS-XXXX-5509' },
  { id: 'ATXN-DEMO-8805', user: 'Aarav Kulkarni', userType: 'Agent', service: 'DTH Recharge', amount: '₹ 450.00', commission: '₹ 9.00', date: '2026-12-19', time: '01:05 PM', status: 'Refunded', providerRef: 'PROV-XXXX-4412' },
  { id: 'ATXN-DEMO-8806', user: 'Vikramaditya Deshmukh', userType: 'Distributor', service: 'Education Payment', amount: '₹ 12,500.00', commission: '₹ 62.50', date: '2026-12-18', time: '11:30 AM', status: 'Successful', providerRef: 'EDU-XXXX-3108' },
];

export const INITIAL_ADMIN_SERVICES = [
  { id: 'asrv-1', name: 'Mobile Recharge', category: 'Recharge', enabled: true, status: 'Active', description: 'Prepaid & postpaid mobile recharges across major Indian telecom operators (Demo).' },
  { id: 'asrv-2', name: 'DTH Recharge', category: 'Recharge', enabled: true, status: 'Active', description: 'Direct-to-Home TV subscription top-ups (Demo).' },
  { id: 'asrv-3', name: 'Electricity Bill', category: 'BBPS Utility', enabled: true, status: 'Active', description: 'State electricity board bill payments via BBPS (Demo).' },
  { id: 'asrv-4', name: 'Broadband', category: 'BBPS Utility', enabled: true, status: 'Active', description: 'Fiber and broadband monthly bill settlements (Demo).' },
  { id: 'asrv-5', name: 'Water', category: 'BBPS Utility', enabled: true, status: 'Active', description: 'Municipal water utility bill payments (Demo).' },
  { id: 'asrv-6', name: 'Gas', category: 'BBPS Utility', enabled: true, status: 'Active', description: 'Piped gas & LPG booking bill payments (Demo).' },
  { id: 'asrv-7', name: 'FASTag', category: 'Transit', enabled: true, status: 'Active', description: 'NETC FASTag wallet top-up service (Demo).' },
  { id: 'asrv-8', name: 'Money Transfer', category: 'Banking', enabled: false, status: 'Coming Soon', description: 'Domestic Money Transfer (DMT) pending PSP integration.' },
  { id: 'asrv-9', name: 'AEPS', category: 'Banking', enabled: false, status: 'Coming Soon', description: 'Aadhaar Enabled Payment System pending NPCI/PSP onboarding.' },
  { id: 'asrv-10', name: 'Card Payment', category: 'Banking', enabled: false, status: 'Coming Soon', description: 'Credit card & mPOS settlement services pending PSP activation.' },
  { id: 'asrv-11', name: 'Education Payment', category: 'Education', enabled: true, status: 'Under Maintenance', description: 'School, college, and university fee payment portal (Demo).' },
  { id: 'asrv-12', name: 'Insurance Payment', category: 'Insurance', enabled: false, status: 'Coming Soon', description: 'Life, health, and motor insurance premium payment module (Demo).' },
];

export const ADMIN_WALLETS = {
  customers: [
    { id: 'WLT-C-101', name: 'Ananya Verma', userId: 'CUST-DEMO-1001', balance: '₹ 12,450.00', status: 'Active' },
    { id: 'WLT-C-102', name: 'Rohan Deshpande', userId: 'CUST-DEMO-1002', balance: '₹ 4,820.00', status: 'Active' },
  ],
  agents: [
    { id: 'WLT-A-201', name: 'Aarav Kulkarni', userId: 'AGT-DEMO-402', balance: '₹ 42,850.00', status: 'Active' },
    { id: 'WLT-A-202', name: 'Meera Joshi', userId: 'AGT-DEMO-415', balance: '₹ 31,420.00', status: 'Active' },
  ],
  distributors: [
    { id: 'WLT-D-301', name: 'Deshmukh FinServe', userId: 'DST-DEMO-108', balance: '₹ 4,85,250.00', status: 'Active' },
    { id: 'WLT-D-302', name: 'Western Zone Partners', userId: 'DST-DEMO-112', balance: '₹ 3,12,400.00', status: 'Active' },
  ],
  history: [
    { id: 'WLED-901', user: 'Deshmukh FinServe', userType: 'Distributor', type: 'Credit', amount: '+ ₹ 1,50,000.00', date: '2026-12-21', status: 'Demo Completed', note: 'Sample pool top-up entry' },
    { id: 'WLED-902', user: 'Aarav Kulkarni', userType: 'Agent', type: 'Debit', amount: '- ₹ 3,420.00', date: '2026-12-21', status: 'Demo Completed', note: 'Sample BBPS utility debit' },
    { id: 'WLED-903', user: 'Ananya Verma', userType: 'Customer', type: 'Credit', amount: '+ ₹ 2,500.00', date: '2026-12-20', status: 'Demo Completed', note: 'Sample wallet load' },
  ],
};

export const INITIAL_ADMIN_COMMISSIONS = [
  { id: 'c-1', service: 'Mobile Recharge', agentRate: '1.80%', distributorRate: '0.65%', type: 'Percentage (Demo)' },
  { id: 'c-2', service: 'DTH Recharge', agentRate: '2.00%', distributorRate: '0.60%', type: 'Percentage (Demo)' },
  { id: 'c-3', service: 'Electricity Bill', agentRate: '0.90%', distributorRate: '0.45%', type: 'Percentage (Demo)' },
  { id: 'c-4', service: 'Broadband & Water', agentRate: '1.10%', distributorRate: '0.50%', type: 'Percentage (Demo)' },
  { id: 'c-5', service: 'FASTag & Gas', agentRate: '1.20%', distributorRate: '0.50%', type: 'Percentage (Demo)' },
];

export const ADMIN_COMMISSION_HISTORY = [
  { id: 'ACH-501', date: '2026-12-21', user: 'Aarav Kulkarni', role: 'Agent', service: 'Mobile Recharge', amount: '₹ 14.38', status: 'Demo Credited' },
  { id: 'ACH-502', date: '2026-12-21', user: 'Deshmukh FinServe', role: 'Distributor', service: 'Electricity Bill', amount: '₹ 191.25', status: 'Demo Credited' },
  { id: 'ACH-503', date: '2026-12-20', user: 'Meera Joshi', role: 'Agent', service: 'FASTag', amount: '₹ 18.00', status: 'Demo Pending' },
];

export const INITIAL_ADMIN_SETTLEMENTS = [
  { id: 'ASET-4001', userType: 'Distributor', userName: 'Deshmukh FinServe', amount: '₹ 1,25,000.00', requestDate: '2026-12-21', status: 'Pending', bankRef: 'HDFC****4821' },
  { id: 'ASET-4002', userType: 'Agent', userName: 'Aarav Kulkarni', amount: '₹ 18,500.00', requestDate: '2026-12-21', status: 'Pending', bankRef: 'ICIC****3319' },
  { id: 'ASET-4003', userType: 'Distributor', userName: 'Western Zone Partners', amount: '₹ 95,000.00', requestDate: '2026-12-19', status: 'Approved (Demo)', bankRef: 'SBIN****8812' },
  { id: 'ASET-4004', userType: 'Agent', userName: 'Prashant Shinde', amount: '₹ 9,200.00', requestDate: '2026-12-18', status: 'Rejected (Demo)', bankRef: 'AXIS****1104' },
];

export const INITIAL_ADMIN_TICKETS = [
  {
    id: 'TKT-ADM-901',
    user: 'Aarav Kulkarni',
    userType: 'Agent',
    subject: 'BBPS biller sync inquiry (Demo)',
    category: 'Bill Payment',
    priority: 'High',
    createdDate: '2026-12-21',
    status: 'Open',
    replies: [
      { sender: 'Aarav Kulkarni (Demo)', text: 'Please confirm when live electricity biller auto-fetch will activate.', time: '10:30 AM' },
    ],
  },
  {
    id: 'TKT-ADM-902',
    user: 'Deshmukh FinServe',
    userType: 'Distributor',
    subject: 'Agent onboarding KYC checklist (Demo)',
    category: 'Onboarding',
    priority: 'Medium',
    createdDate: '2026-12-20',
    status: 'In Progress',
    replies: [
      { sender: 'Deshmukh FinServe (Demo)', text: 'Need the updated partner onboarding checklist PDF.', time: 'Yesterday' },
    ],
  },
  {
    id: 'TKT-ADM-903',
    user: 'Ananya Verma',
    userType: 'Customer',
    subject: 'Mobile recharge demo receipt query',
    category: 'General',
    priority: 'Low',
    createdDate: '2026-12-18',
    status: 'Closed',
    replies: [
      { sender: 'Ananya Verma (Demo)', text: 'Where can I view downloaded demo receipts?', time: '18 Dec' },
      { sender: 'Admin Support (Demo)', text: 'Use the Download Receipts tab in your Customer Dashboard.', time: '18 Dec' },
    ],
  },
];

export const ADMIN_REPORTS_DATA = {
  daily: [
    { label: '21 Dec 2026', count: 2490, amount: '₹ 24,80,500', commission: '₹ 18,420', pct: 96 },
    { label: '20 Dec 2026', count: 2210, amount: '₹ 21,40,000', commission: '₹ 16,110', pct: 85 },
    { label: '19 Dec 2026', count: 1960, amount: '₹ 19,10,200', commission: '₹ 14,380', pct: 74 },
  ],
  monthly: [
    { label: 'Dec 2026 (Demo)', count: 48200, amount: '₹ 4,12,00,000', commission: '₹ 3,24,000', pct: 98 },
    { label: 'Nov 2026 (Demo)', count: 44100, amount: '₹ 3,84,50,000', commission: '₹ 2,98,000', pct: 89 },
    { label: 'Oct 2026 (Demo)', count: 39800, amount: '₹ 3,41,20,000', commission: '₹ 2,64,000', pct: 79 },
  ],
  revenue: [
    { label: 'BBPS Utility Margin', count: 18400, amount: '₹ 2,86,00,000', commission: '₹ 1,42,000', pct: 92 },
    { label: 'Recharge Margin', count: 24200, amount: '₹ 1,92,00,000', commission: '₹ 1,18,000', pct: 81 },
    { label: 'FASTag & Transit', count: 5600, amount: '₹ 74,00,000', commission: '₹ 48,000', pct: 52 },
  ],
  serviceWise: [
    { label: 'Mobile Recharge', count: 16200, amount: '₹ 1,24,00,000', commission: '₹ 84,000', pct: 94 },
    { label: 'Electricity Bill', count: 11800, amount: '₹ 1,86,00,000', commission: '₹ 92,000', pct: 86 },
    { label: 'DTH & Broadband', count: 8400, amount: '₹ 68,00,000', commission: '₹ 49,000', pct: 60 },
  ],
  agentPerformance: [
    { label: 'Aarav Kulkarni', count: 842, amount: '₹ 8,92,000', commission: '₹ 8,140', pct: 94 },
    { label: 'Meera Joshi', count: 710, amount: '₹ 7,45,000', commission: '₹ 6,820', pct: 80 },
    { label: 'Prashant Shinde', count: 240, amount: '₹ 2,18,000', commission: '₹ 1,940', pct: 34 },
  ],
  distributorPerformance: [
    { label: 'Deshmukh FinServe', count: 14280, amount: '₹ 1,42,60,000', commission: '₹ 1,14,680', pct: 95 },
    { label: 'Western Zone Partners', count: 10840, amount: '₹ 1,08,20,000', commission: '₹ 86,400', pct: 76 },
    { label: 'NorthStar FinLink', count: 3120, amount: '₹ 31,40,000', commission: '₹ 24,800', pct: 32 },
  ],
  commission: [
    { label: 'Agent Payout Pool', count: 1180, amount: '₹ 2,10,400', commission: '₹ 2,10,400', pct: 90 },
    { label: 'Distributor Override', count: 86, amount: '₹ 1,14,680', commission: '₹ 1,14,680', pct: 64 },
  ],
  settlements: [
    { label: 'Distributor Payouts', count: 42, amount: '₹ 42,50,000', commission: '₹ 0 (Net)', pct: 92 },
    { label: 'Agent Payouts', count: 168, amount: '₹ 18,90,000', commission: '₹ 0 (Net)', pct: 62 },
  ],
};

export const INITIAL_ADMIN_NOTIFICATIONS = [
  { id: 'anot-1', title: 'Scheduled BBPS UI Preview', message: 'All service statuses and balances are clearly marked DEMO DATA until live PSP integration.', audience: 'All Users', date: '2026-12-21', status: 'Demo Draft' },
  { id: 'anot-2', title: 'Distributor Monthly Report Ready', message: 'Illustrative monthly performance charts are available under Reports & Analytics.', audience: 'Distributor', date: '2026-12-20', status: 'Demo Draft' },
];

export const ADMIN_AUDIT_LOGS = [
  { id: 'AUD-DEMO-01', adminUser: 'Rajeshwar Nair (Demo)', action: 'Updated Service Status Preview', module: 'Service Management', dateTime: '2026-12-21 04:05 PM', ipMasked: '103.42.***.18', details: 'Previewed Education Payment status as Under Maintenance (Demo).' },
  { id: 'AUD-DEMO-02', adminUser: 'Rajeshwar Nair (Demo)', action: 'Reviewed Agent Onboarding Queue', module: 'Agent Management', dateTime: '2026-12-21 02:30 PM', ipMasked: '103.42.***.18', details: 'Inspected AGT-DEMO-429 application record (Demo).' },
  { id: 'AUD-DEMO-03', adminUser: 'Ops Reviewer (Demo)', action: 'Exported Daily Demo CSV', module: 'Reports & Analytics', dateTime: '2026-12-20 06:15 PM', ipMasked: '182.74.***.92', details: 'Generated sample daily transaction CSV report (Demo).' },
  { id: 'AUD-DEMO-04', adminUser: 'Rajeshwar Nair (Demo)', action: 'Viewed Settlement Queue', module: 'Settlement Management', dateTime: '2026-12-20 11:40 AM', ipMasked: '103.42.***.18', details: 'Audited pending demo settlement ASET-4001.' },
];

export const INITIAL_WEBSITE_SETTINGS = {
  siteName: 'BE.OKPAY',
  tagline: 'Fast, Secure & Smart Digital Payment Portal',
  companyName: 'BE.OKPAY FinTech Services (Demo)',
  supportEmail: 'support@beokpay.com',
  supportPhone: '+91 1800-000-0000',
  twitterUrl: 'https://twitter.com/beokpay',
  linkedinUrl: 'https://linkedin.com/company/beokpay',
  instagramUrl: 'https://instagram.com/beokpay',
  maintenanceMode: false,
  termsUrl: '/terms-and-conditions',
  privacyUrl: '/privacy-policy',
  refundUrl: '/refund-policy',
};
