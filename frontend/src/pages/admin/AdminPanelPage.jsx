import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import AdminDashboardHome from '../../components/admin/AdminDashboardHome';
import {
  AdminCustomersView,
  AdminAgentsView,
  AdminDistributorsView,
} from '../../components/admin/AdminUserManagement';
import {
  AdminTransactionsView,
  AdminServicesView,
  AdminWalletsView,
} from '../../components/admin/AdminOperations';
import {
  AdminCommissionsView,
  AdminSettlementsView,
  AdminReportsView,
} from '../../components/admin/AdminFinance';
import {
  AdminSupportView,
  AdminNotificationsView,
  AdminAuditLogsView,
  AdminSettingsView,
  AdminProfileView,
} from '../../components/admin/AdminGovernance';

/**
 * Unified BE.OKPAY Admin Panel container wrapping every /admin/* route
 * inside the shared responsive AdminLayout with toast & quick-search state.
 */
export default function AdminPanelPage({ section = 'dashboard' }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__beokpayAdminToast);
    window.__beokpayAdminToast = window.setTimeout(() => setToast(''), 3600);
  };

  const renderSection = () => {
    switch (section) {
      case 'customers':
        return <AdminCustomersView globalSearch={searchQuery} onNotify={showToast} />;
      case 'agents':
        return <AdminAgentsView globalSearch={searchQuery} onNotify={showToast} />;
      case 'distributors':
        return <AdminDistributorsView globalSearch={searchQuery} onNotify={showToast} />;
      case 'transactions':
        return <AdminTransactionsView globalSearch={searchQuery} />;
      case 'services':
        return <AdminServicesView onNotify={showToast} />;
      case 'wallets':
        return <AdminWalletsView />;
      case 'commissions':
        return <AdminCommissionsView onNotify={showToast} />;
      case 'settlements':
        return <AdminSettlementsView onNotify={showToast} />;
      case 'reports':
        return <AdminReportsView onNotify={showToast} />;
      case 'support':
        return <AdminSupportView onNotify={showToast} />;
      case 'notifications':
        return <AdminNotificationsView onNotify={showToast} />;
      case 'audit-logs':
        return <AdminAuditLogsView />;
      case 'settings':
        return <AdminSettingsView onNotify={showToast} />;
      case 'profile':
        return <AdminProfileView />;
      default:
        return <AdminDashboardHome />;
    }
  };

  return (
    <AdminLayout
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      toast={toast}
      onClearToast={() => setToast('')}
    >
      {renderSection()}
    </AdminLayout>
  );
}
