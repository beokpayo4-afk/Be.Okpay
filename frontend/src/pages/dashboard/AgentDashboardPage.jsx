import { useState } from 'react';
import {
  Wallet,
  ArrowLeftRight,
  BadgeIndianRupee,
  Users,
  CheckCircle2,
  X,
} from 'lucide-react';
import AgentSidebar from '../../components/agent/AgentSidebar';
import AgentHeader from '../../components/agent/AgentHeader';
import AgentWalletSection from '../../components/agent/AgentWalletSection';
import AgentServicesSection, {
  RechargeServiceModal,
} from '../../components/agent/AgentServicesSection';
import AgentCommissionSection from '../../components/agent/AgentCommissionSection';
import AgentCustomersSection from '../../components/agent/AgentCustomersSection';
import AgentTransactionsSection from '../../components/agent/AgentTransactionsSection';
import AgentReportsSection from '../../components/agent/AgentReportsSection';
import {
  AgentSupportSection,
  AgentProfileSection,
} from '../../components/agent/AgentSupportAndProfile';
import {
  AGENT_SUMMARY_CARDS,
  AGENT_RECHARGE_SERVICES,
  AGENT_NOTIFICATIONS,
} from '../../data/agentDashboardData';

const SUMMARY_ICONS = {
  Wallet,
  ArrowLeftRight,
  BadgeIndianRupee,
  Users,
};

const RECHARGE_SECTION_IDS = new Set([
  'mobile-recharge',
  'dth-recharge',
  'electricity-bill',
  'broadband-bill',
  'water-bill',
  'gas-bill',
  'fastag',
]);

const BANKING_SECTION_IDS = new Set([
  'money-transfer',
  'aeps-services',
  'card-payment',
]);

/**
 * Complete BE.OKPAY Agent / Retailer Dashboard (/agent/dashboard).
 * Frontend-only fintech portal with clearly labelled DEMO DATA and zero live payment processing.
 */
export default function AgentDashboardPage() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRechargeService, setActiveRechargeService] = useState(null);
  const [notifications, setNotifications] = useState(AGENT_NOTIFICATIONS);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__beokpayAgentToast);
    window.__beokpayAgentToast = window.setTimeout(() => setToast(''), 3500);
  };

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (RECHARGE_SECTION_IDS.has(sectionId)) {
      const matched = AGENT_RECHARGE_SERVICES.find((s) => s.id === sectionId);
      if (matched) setActiveRechargeService(matched);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const renderMainContent = () => {
    if (activeSection === 'profile') {
      return <AgentProfileSection />;
    }
    if (activeSection === 'wallet') {
      return <AgentWalletSection mode="overview" onNavigateSection={handleSelectSection} />;
    }
    if (activeSection === 'add-money') {
      return <AgentWalletSection mode="add-money" onNavigateSection={handleSelectSection} />;
    }
    if (activeSection === 'wallet-transactions') {
      return <AgentWalletSection mode="transactions" onNavigateSection={handleSelectSection} />;
    }
    if (RECHARGE_SECTION_IDS.has(activeSection)) {
      return (
        <AgentServicesSection
          searchQuery={searchQuery}
          filterGroup="recharge"
          onOpenRechargeService={setActiveRechargeService}
        />
      );
    }
    if (BANKING_SECTION_IDS.has(activeSection)) {
      return (
        <AgentServicesSection
          searchQuery={searchQuery}
          filterGroup="banking"
          onOpenRechargeService={setActiveRechargeService}
        />
      );
    }
    if (activeSection === 'commission-history') {
      return <AgentCommissionSection />;
    }
    if (activeSection === 'transaction-history') {
      return <AgentTransactionsSection globalSearch={searchQuery} />;
    }
    if (activeSection === 'my-customers') {
      return <AgentCustomersSection globalSearch={searchQuery} />;
    }
    if (activeSection === 'reports') {
      return <AgentReportsSection onNotify={showToast} />;
    }
    if (activeSection === 'support') {
      return <AgentSupportSection />;
    }

    // Default: Complete Agent Dashboard Overview
    return (
      <div className="space-y-8">
        {/* 4 Summary Cards */}
        <section aria-label="Agent key metrics">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {AGENT_SUMMARY_CARDS.map((card) => {
              const Icon = SUMMARY_ICONS[card.icon] || Wallet;
              const iconBg =
                card.accent === 'emerald'
                  ? 'bg-emerald-50 text-emerald-600'
                  : card.accent === 'navy'
                    ? 'bg-slate-100 text-[#0B1F4B]'
                    : card.accent === 'sky'
                      ? 'bg-sky-50 text-sky-600'
                      : 'bg-blue-50 text-blue-700';

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectSection(card.targetSection)}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
                      {card.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-slate-500">{card.title}</p>
                  <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{card.subtext}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recharge & Bill Payments + Banking Services */}
        <AgentServicesSection
          searchQuery={searchQuery}
          filterGroup="all"
          onOpenRechargeService={setActiveRechargeService}
        />

        {/* Recent Transactions Preview */}
        <AgentTransactionsSection globalSearch={searchQuery} compact />

        {/* Commission Summary Snapshot */}
        <AgentCommissionSection />
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50/80 text-slate-900">
      <AgentSidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AgentHeader
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onSelectSection={handleSelectSection}
        />

        <main className="mx-auto w-full max-w-360 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {renderMainContent()}
        </main>

        <footer className="border-t border-slate-200/80 bg-white px-4 py-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-360 flex-col items-center justify-between gap-2 sm:flex-row">
            <p>© {new Date().getFullYear()} BE.OKPAY (beokpay.com) · Agent &amp; Retailer Portal</p>
            <p className="font-medium text-amber-700">
              DEMO DATA ONLY · Live payment, AEPS &amp; wallet APIs pending approved PSP integration
            </p>
          </div>
        </footer>
      </div>

      {/* Recharge & Bill Payment Form + Review Modal */}
      <RechargeServiceModal
        service={activeRechargeService}
        onClose={() => setActiveRechargeService(null)}
      />

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl bg-[#0B1F4B] px-4 py-3 text-xs font-semibold text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast('')}
            className="ml-1 rounded-md p-0.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Dismiss toast"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
