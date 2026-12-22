import { useState, useMemo } from 'react';
import {
  Wallet,
  Users,
  Store,
  ArrowLeftRight,
  BadgeIndianRupee,
  UserCheck,
  CheckCircle2,
  X,
} from 'lucide-react';
import DistributorSidebar from '../../components/distributor/DistributorSidebar';
import DistributorHeader from '../../components/distributor/DistributorHeader';
import {
  DistributorWalletSection,
  DistributorFundTransferSection,
} from '../../components/distributor/DistributorWalletAndTransfer';
import DistributorAgentManagement from '../../components/distributor/DistributorAgentManagement';
import {
  DistributorRetailerSection,
  DistributorServiceSection,
} from '../../components/distributor/DistributorRetailerAndService';
import DistributorCommissionSection from '../../components/distributor/DistributorCommissionSection';
import {
  DistributorTransactionsSection,
  DistributorSettlementSection,
} from '../../components/distributor/DistributorTransactionsAndSettlements';
import DistributorReportsSection from '../../components/distributor/DistributorReportsSection';
import {
  DistributorNotificationsSection,
  DistributorSupportSection,
  DistributorProfileSection,
  DistributorChangePasswordSection,
} from '../../components/distributor/DistributorSupportAndAccount';
import {
  DISTRIBUTOR_SUMMARY_CARDS,
  INITIAL_DISTRIBUTOR_AGENTS,
  DISTRIBUTOR_NOTIFICATIONS,
} from '../../data/distributorDashboardData';

const SUMMARY_ICONS = {
  Wallet,
  Users,
  Store,
  ArrowLeftRight,
  BadgeIndianRupee,
  UserCheck,
};

/**
 * Complete BE.OKPAY Distributor Dashboard (/distributor/dashboard).
 * Uses local frontend DEMO state only — no real authentication, payments, or transfers.
 */
export default function DistributorDashboardPage() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [agents, setAgents] = useState(INITIAL_DISTRIBUTOR_AGENTS);
  const [notifications, setNotifications] = useState(DISTRIBUTOR_NOTIFICATIONS);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__beokpayDistToast);
    window.__beokpayDistToast = window.setTimeout(() => setToast(''), 3800);
  };

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddAgent = (newAgent) => {
    setAgents((prev) => [newAgent, ...prev]);
  };

  const handleUpdateAgent = (updatedAgent) => {
    setAgents((prev) => prev.map((a) => (a.id === updatedAgent.id ? updatedAgent : a)));
  };

  const handleChangeAgentStatus = (agentId, nextStatus) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, status: nextStatus } : a))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  // Reflect local demo agent list counts dynamically in summary cards
  const summaryCards = useMemo(() => {
    const activeCount = agents.filter((a) => a.status === 'Active').length;
    const pendingCount = agents.filter((a) => a.status === 'Pending').length;
    const suspendedCount = agents.filter((a) => a.status === 'Suspended').length;

    return DISTRIBUTOR_SUMMARY_CARDS.map((card) => {
      if (card.id === 'total-agents') {
        return {
          ...card,
          value: String(agents.length),
          subtext: `${activeCount} Active · ${pendingCount} Pending · ${suspendedCount} Suspended`,
        };
      }
      if (card.id === 'pending-approvals') {
        return {
          ...card,
          value: String(pendingCount),
        };
      }
      return card;
    });
  }, [agents]);

  const renderMainContent = () => {
    switch (activeSection) {
      case 'profile':
        return <DistributorProfileSection />;
      case 'wallet':
        return <DistributorWalletSection mode="overview" onNavigateSection={handleSelectSection} />;
      case 'add-money':
        return <DistributorWalletSection mode="add-money" onNavigateSection={handleSelectSection} />;
      case 'wallet-transactions':
        return (
          <DistributorWalletSection mode="transactions" onNavigateSection={handleSelectSection} />
        );
      case 'fund-transfer':
        return <DistributorFundTransferSection agents={agents} />;
      case 'my-agents':
        return (
          <DistributorAgentManagement
            mode="my-agents"
            agents={agents}
            onAddAgent={handleAddAgent}
            onUpdateAgent={handleUpdateAgent}
            onChangeAgentStatus={handleChangeAgentStatus}
            globalSearch={searchQuery}
            onNotify={showToast}
          />
        );
      case 'add-agent':
        return (
          <DistributorAgentManagement
            mode="add-agent"
            agents={agents}
            onAddAgent={handleAddAgent}
            onUpdateAgent={handleUpdateAgent}
            onChangeAgentStatus={handleChangeAgentStatus}
            globalSearch={searchQuery}
            onNotify={showToast}
          />
        );
      case 'agent-approval':
        return (
          <DistributorAgentManagement
            mode="agent-approval"
            agents={agents}
            onAddAgent={handleAddAgent}
            onUpdateAgent={handleUpdateAgent}
            onChangeAgentStatus={handleChangeAgentStatus}
            globalSearch={searchQuery}
            onNotify={showToast}
          />
        );
      case 'retailer-management':
        return <DistributorRetailerSection globalSearch={searchQuery} />;
      case 'commission-management':
        return <DistributorCommissionSection />;
      case 'transaction-history':
        return <DistributorTransactionsSection globalSearch={searchQuery} />;
      case 'service-management':
        return <DistributorServiceSection onNotify={showToast} />;
      case 'reports-analytics':
        return <DistributorReportsSection onNotify={showToast} />;
      case 'settlement-history':
        return <DistributorSettlementSection />;
      case 'notifications':
        return (
          <DistributorNotificationsSection
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
          />
        );
      case 'support-tickets':
        return <DistributorSupportSection />;
      case 'change-password':
        return <DistributorChangePasswordSection />;
      default:
        return (
          <div className="space-y-8">
            {/* 6 Summary Cards */}
            <section aria-label="Distributor key metrics">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {summaryCards.map((card) => {
                  const Icon = SUMMARY_ICONS[card.icon] || Wallet;
                  const iconBg =
                    card.accent === 'emerald'
                      ? 'bg-emerald-50 text-emerald-600'
                      : card.accent === 'amber'
                        ? 'bg-amber-50 text-amber-600'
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

            {/* Analytics Chart & Report Snapshot */}
            <DistributorReportsSection onNotify={showToast} compact />

            {/* Recent Network Transactions */}
            <DistributorTransactionsSection globalSearch={searchQuery} compact />

            {/* Pending Approvals Quick Queue */}
            <DistributorAgentManagement
              mode="agent-approval"
              agents={agents}
              onAddAgent={handleAddAgent}
              onUpdateAgent={handleUpdateAgent}
              onChangeAgentStatus={handleChangeAgentStatus}
              globalSearch={searchQuery}
              onNotify={showToast}
            />
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50/80 text-slate-900">
      <DistributorSidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DistributorHeader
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
            <p>© {new Date().getFullYear()} BE.OKPAY (beokpay.com) · Distributor Portal</p>
            <p className="font-medium text-amber-700">
              DEMO DATA ONLY · Local frontend state only — no real transfers, settlements, or live approvals
            </p>
          </div>
        </footer>
      </div>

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
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
