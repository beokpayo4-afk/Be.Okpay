import { useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import DashboardSidebar from '../../components/dashboard/DashboardSidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import WalletOverview from '../../components/dashboard/WalletOverview';
import DashboardServiceSection from '../../components/dashboard/DashboardServiceSection';
import TransactionsTable from '../../components/dashboard/TransactionsTable';
import TransactionDetailModal from '../../components/dashboard/TransactionDetailModal';
import ServicePreviewModal from '../../components/dashboard/ServicePreviewModal';
import DashboardSectionView from '../../components/dashboard/DashboardSectionView';
import CustomerProfileSection from '../../components/dashboard/CustomerProfileSection';
import {
  QuickActionsCard,
  ProfileCompletionCard,
  ImportantNotificationsCard,
  LatestAnnouncementsCard,
  CustomerSupportCard,
} from '../../components/dashboard/DashboardWidgets';
import {
  BANKING_SERVICES,
  RECHARGE_BILL_SERVICES,
  EDUCATION_SERVICES,
  ALL_DASHBOARD_SERVICES,
  DEMO_TRANSACTIONS,
  DASHBOARD_NOTIFICATIONS,
} from '../../data/dashboardData';

/**
 * BE.OKPAY Customer Dashboard (/dashboard)
 * Frontend-only fintech dashboard with clearly labelled DEMO balances and transactions.
 */
export default function CustomerDashboardPage() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [notifications, setNotifications] = useState(DASHBOARD_NOTIFICATIONS);
  const [toastMessage, setToastMessage] = useState('');

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filterServices = (services) => {
    if (!normalizedQuery) return services;
    return services.filter(
      (s) =>
        s.name.toLowerCase().includes(normalizedQuery) ||
        s.description.toLowerCase().includes(normalizedQuery) ||
        s.category.toLowerCase().includes(normalizedQuery)
    );
  };

  const filteredBanking = useMemo(
    () => filterServices(BANKING_SERVICES),
    [normalizedQuery]
  );
  const filteredRecharge = useMemo(
    () => filterServices(RECHARGE_BILL_SERVICES),
    [normalizedQuery]
  );
  const filteredEducation = useMemo(
    () => filterServices(EDUCATION_SERVICES),
    [normalizedQuery]
  );

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__beokpayToastTimer);
    window.__beokpayToastTimer = window.setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const handleDownloadDemoReceipt = (txn) => {
    const receiptText = [
      '============================================',
      '        BE.OKPAY - DEMO RECEIPT ONLY        ',
      '     NOT A REAL PAYMENT OR FINANCIAL SLIP   ',
      '============================================',
      `Transaction ID : ${txn.id}`,
      `Reference      : ${txn.reference}`,
      `Service        : ${txn.service}`,
      `Provider       : ${txn.provider}`,
      `Date & Time    : ${txn.date} at ${txn.time}`,
      `Amount (DEMO)  : ${txn.amount}`,
      `Status         : ${txn.status}`,
      `Payment Method : ${txn.paymentMethod}`,
      '--------------------------------------------',
      'Note: Sample frontend DEMO record only.',
      '============================================',
    ].join('\n');

    const blob = new Blob([receiptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${txn.id}-DEMO-RECEIPT.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Sample DEMO receipt downloaded for ${txn.id}`);
  };

  const handleQuickAction = (action) => {
    if (action.serviceId) {
      const found = ALL_DASHBOARD_SERVICES.find((s) => s.id === action.serviceId);
      if (found) {
        setSelectedService(found);
        return;
      }
    }
    if (action.targetSection) {
      setActiveSection(action.targetSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleViewTransactions = () => {
    if (activeSection !== 'dashboard') {
      setActiveSection('transactions');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById('recent-transactions');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const secondarySections = [
    'add-money',
    'card-payments',
    'receipts',
    'notifications',
    'support',
    'change-password',
  ];

  return (
    <div className="flex min-h-screen bg-slate-50/80 text-slate-900">
      {/* Left Navy Blue Sidebar */}
      <DashboardSidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        unreadNotificationsCount={unreadCount}
      />

      {/* Right Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onSelectSection={handleSelectSection}
        />

        <main className="mx-auto w-full max-w-360 flex-1 space-y-8 px-4 py-6 sm:px-6 lg:px-8">
          {/* Focused Views for Secondary Sidebar Items */}
          {activeSection === 'profile' ? (
            <CustomerProfileSection
              onBackToDashboard={() => handleSelectSection('dashboard')}
            />
          ) : secondarySections.includes(activeSection) ? (
            <DashboardSectionView
              activeSection={activeSection}
              onBackToDashboard={() => handleSelectSection('dashboard')}
              transactions={DEMO_TRANSACTIONS}
              notifications={notifications}
              onMarkAllRead={handleMarkAllRead}
              onViewTransaction={setSelectedTransaction}
              onDownloadReceipt={handleDownloadDemoReceipt}
              onOpenService={setSelectedService}
            />
          ) : activeSection === 'banking-services' ? (
            <DashboardServiceSection
              id="banking-services"
              title="Banking Services"
              subtitle="Card settlements, domestic money transfers, and vendor payments (Coming Soon)."
              services={filteredBanking}
              accentColor="blue"
              onOpenService={setSelectedService}
            />
          ) : activeSection === 'recharge-bills' ? (
            <DashboardServiceSection
              id="recharge-bills"
              title="Recharge & Bill Payment"
              subtitle="Electricity, mobile, DTH, broadband, water, gas, FASTag, and landline bills (Coming Soon)."
              services={filteredRecharge}
              accentColor="emerald"
              onOpenService={setSelectedService}
            />
          ) : activeSection === 'education-payments' ? (
            <DashboardServiceSection
              id="education-payments"
              title="Education Payment"
              subtitle="Pay school, college, university, examination, and coaching institute fees (Coming Soon)."
              services={filteredEducation}
              accentColor="navy"
              onOpenService={setSelectedService}
            />
          ) : activeSection === 'transactions' ? (
            <TransactionsTable
              transactions={DEMO_TRANSACTIONS}
              globalSearch={searchQuery}
              onViewDetails={setSelectedTransaction}
              onDownloadReceipt={handleDownloadDemoReceipt}
              title="Transaction History"
              subtitle="Complete list of sample DEMO transaction records — not real payments."
            />
          ) : (
            /* Full Customer Dashboard Overview */
            <>
              {/* 1. Wallet / Balance Overview */}
              <WalletOverview
                onAddMoney={() => handleSelectSection('add-money')}
                onViewTransactions={handleViewTransactions}
              />

              {/* 2. Quick Actions */}
              <QuickActionsCard onActionClick={handleQuickAction} />

              {/* 3. Banking Services */}
              <DashboardServiceSection
                id="banking-services"
                title="Banking Services"
                subtitle="Card payment rails, credit card dues, money transfers, and vendor settlements."
                services={filteredBanking}
                accentColor="blue"
                onOpenService={setSelectedService}
              />

              {/* 4. Recharge & Bill Payment */}
              <DashboardServiceSection
                id="recharge-bills"
                title="Recharge & Bill Payment"
                subtitle="Everyday utility bills and instant recharge categories across India."
                services={filteredRecharge}
                accentColor="emerald"
                onOpenService={setSelectedService}
              />

              {/* 5. Education Payment */}
              <DashboardServiceSection
                id="education-payments"
                title="Education Payment"
                subtitle="Structured academic and examination fee payments with digital receipts."
                services={filteredEducation}
                accentColor="navy"
                onOpenService={setSelectedService}
              />

              {/* 6. Recent Transactions Table */}
              <TransactionsTable
                transactions={DEMO_TRANSACTIONS}
                globalSearch={searchQuery}
                onViewDetails={setSelectedTransaction}
                onDownloadReceipt={handleDownloadDemoReceipt}
              />

              {/* 7. Additional Dashboard Insights Grid */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                <ProfileCompletionCard
                  onOpenProfile={() => handleSelectSection('profile')}
                />
                <ImportantNotificationsCard
                  notifications={notifications}
                  onViewAll={() => handleSelectSection('notifications')}
                />
                <LatestAnnouncementsCard />
                <CustomerSupportCard
                  onOpenSupport={() => handleSelectSection('support')}
                />
              </div>
            </>
          )}
        </main>

        {/* Compact Dashboard Footer */}
        <footer className="border-t border-slate-200/80 bg-white px-4 py-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-360 flex-col items-center justify-between gap-2 sm:flex-row">
            <p>© {new Date().getFullYear()} BE.OKPAY (beokpay.com). All rights reserved.</p>
            <p className="font-medium text-amber-700">
              Frontend Demo Environment · Placeholder balances &amp; sample DEMO transactions only
            </p>
          </div>
        </footer>
      </div>

      {/* Transaction Details Modal */}
      <TransactionDetailModal
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        onDownloadReceipt={handleDownloadDemoReceipt}
      />

      {/* Service Coming Soon Preview Modal */}
      <ServicePreviewModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />

      {/* Receipt Download Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl bg-[#0B1F4B] px-4 py-3 text-xs font-semibold text-white shadow-xl ring-1 ring-white/15"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            className="ml-1 rounded-md p-0.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
