import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AgentPage from './pages/AgentPage';
import ServicesPage from './pages/ServicesPage';
import DistributorPage from './pages/DistributorPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import AgentRegisterPage from './pages/auth/AgentRegisterPage';
import DistributorRegisterPage from './pages/auth/DistributorRegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import CustomerDashboardPage from './pages/dashboard/CustomerDashboardPage';
import AgentDashboardPage from './pages/dashboard/AgentDashboardPage';
import DistributorDashboardPage from './pages/dashboard/DistributorDashboardPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminPanelPage from './pages/admin/AdminPanelPage';
import ComingSoonPage from './pages/ComingSoonPage';

/**
 * Root application router for BE.OKPAY.
 * All public navigation links are wired so every link works cleanly.
 */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
        <Route path="/dashboard" element={<CustomerDashboardPage />} />
        <Route path="/agent/dashboard" element={<AgentDashboardPage />} />
        <Route path="/distributor/dashboard" element={<DistributorDashboardPage />} />

        {/* BE.OKPAY Admin Panel Routes (Demo UI Only) */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminPanelPage section="dashboard" />} />
        <Route path="/admin/customers" element={<AdminPanelPage section="customers" />} />
        <Route path="/admin/agents" element={<AdminPanelPage section="agents" />} />
        <Route path="/admin/distributors" element={<AdminPanelPage section="distributors" />} />
        <Route path="/admin/transactions" element={<AdminPanelPage section="transactions" />} />
        <Route path="/admin/services" element={<AdminPanelPage section="services" />} />
        <Route path="/admin/wallets" element={<AdminPanelPage section="wallets" />} />
        <Route path="/admin/commissions" element={<AdminPanelPage section="commissions" />} />
        <Route path="/admin/settlements" element={<AdminPanelPage section="settlements" />} />
        <Route path="/admin/support" element={<AdminPanelPage section="support" />} />
        <Route path="/admin/reports" element={<AdminPanelPage section="reports" />} />
        <Route path="/admin/notifications" element={<AdminPanelPage section="notifications" />} />
        <Route path="/admin/settings" element={<AdminPanelPage section="settings" />} />
        <Route path="/admin/audit-logs" element={<AdminPanelPage section="audit-logs" />} />
        <Route path="/admin/profile" element={<AdminPanelPage section="profile" />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/agent" element={<AgentPage />} />
          <Route path="/distributor" element={<DistributorPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register/agent" element={<AgentRegisterPage />} />
          <Route path="/register/distributor" element={<DistributorRegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route
            path="/privacy-policy"
            element={
              <ComingSoonPage
                title="Privacy Policy"
                description="BE.OKPAY privacy and data protection documentation."
              />
            }
          />
          <Route
            path="/terms-and-conditions"
            element={
              <ComingSoonPage
                title="Terms & Conditions"
                description="BE.OKPAY platform terms of service and partner usage terms."
              />
            }
          />
          <Route
            path="/refund-policy"
            element={
              <ComingSoonPage
                title="Refund Policy"
                description="BE.OKPAY transaction cancellation and refund guidelines."
              />
            }
          />
          <Route
            path="*"
            element={
              <ComingSoonPage
                title="Page Not Found"
                description="The page you requested could not be found on BE.OKPAY."
              />
            }
          />
        </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
