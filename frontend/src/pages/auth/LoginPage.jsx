import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Store,
  Building2,
  Shield,
  Mail,
  Lock,
  LogIn,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import BrandLogo from '../../components/common/BrandLogo';
import { InputField, PasswordField } from '../../components/auth/FormField';
import { validateEmailOrMobile, validatePassword } from '../../utils/authValidation';
import { useAuth } from '../../context/AuthContext';

const LOGIN_ROLES = [
  {
    id: 'customer',
    label: 'Customer',
    icon: User,
    description: 'Pay utility bills, recharge mobile/DTH, and track personal receipts.',
    registerTo: '/register',
    registerLabel: 'Create Customer Account',
  },
  {
    id: 'agent',
    label: 'Agent / Retailer',
    icon: Store,
    description: 'Access your retail counter portal, customer transactions, and daily ledger.',
    registerTo: '/register/agent',
    registerLabel: 'Apply as Agent / Retailer',
  },
  {
    id: 'distributor',
    label: 'Distributor',
    icon: Building2,
    description: 'Manage your retailer network, partner onboarding, and commission reports.',
    registerTo: '/register/distributor',
    registerLabel: 'Apply as Distributor',
  },
  {
    id: 'admin',
    label: 'Admin',
    icon: Shield,
    description: 'Authorized BE.OKPAY internal operations and compliance access only.',
    registerTo: null,
    registerLabel: null,
  },
];

/**
 * Role-based Login Page (/login) connected to BE.OKPAY FastAPI + PostgreSQL JWT authentication.
 */
export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState('customer');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const activeRoleObj = LOGIN_ROLES.find((r) => r.id === selectedRole) || LOGIN_ROLES[0];

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);
    setServerError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    const nextErrors = {
      identifier: validateEmailOrMobile(identifier),
      password: validatePassword(password),
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, msg]) => Boolean(msg))
    );

    if (Object.keys(filteredErrors).length > 0) {
      setErrors(filteredErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      await login({
        identifier: identifier.trim(),
        password,
        role: selectedRole,
      });
      const roleRoutes = {
        admin: '/admin/dashboard',
        agent: '/agent/dashboard',
        distributor: '/distributor/dashboard',
        customer: '/dashboard',
      };
      navigate(roleRoutes[selectedRole] || '/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Login failed. Please verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      badge="Role-Based Sign In"
      sideTitle="Welcome Back to Your BE.OKPAY Portal"
      sideSubtitle="Select your account type to access your dedicated digital payments, retail operations, or network management interface."
    >
      <div className="mb-6 flex items-center justify-between">
        <BrandLogo />
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
          Secure Portal Login
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Welcome Back
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Choose your portal role and sign in to continue with BE.OKPAY.
        </p>
      </div>

      {/* 4 Selectable User Type Cards */}
      <div className="mt-6">
        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          Select Account Type
        </p>
        <div
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          role="tablist"
          aria-label="Login user type"
        >
          {LOGIN_ROLES.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;
            return (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleRoleChange(role.id)}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 text-center transition-all duration-200 ${
                  isSelected
                    ? 'border-[#1E3A8A] bg-blue-50/90 text-[#1E3A8A] shadow-sm ring-1 ring-[#1E3A8A]/20'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                    isSelected
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-xs font-bold leading-tight">{role.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Role Context Bar */}
        <div className="mt-3 rounded-xl border border-blue-100 bg-[#F4F8FE] px-3.5 py-2.5 text-xs text-slate-600">
          <span className="font-bold text-[#1E3A8A]">{activeRoleObj.label} Portal: </span>
          {activeRoleObj.description}
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <InputField
          id="login-identifier"
          name="identifier"
          label="Email or Mobile Number"
          value={identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            if (errors.identifier) setErrors((prev) => ({ ...prev, identifier: '' }));
            if (serverError) setServerError('');
          }}
          placeholder="Enter registered email or 10-digit mobile number"
          icon={Mail}
          autoComplete="username"
          error={errors.identifier}
          required
        />

        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            if (serverError) setServerError('');
          }}
          icon={Lock}
          autoComplete="current-password"
          error={errors.password}
          required
        />

        {/* Remember Me + Forgot Password */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            <span>Remember Me</span>
          </label>

          <Link
            to="/forgot-password"
            className="text-xs font-semibold text-[#1E3A8A] transition-colors hover:text-emerald-600 sm:text-sm"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Backend Error Message */}
        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs leading-relaxed text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{serverError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#1E3A8A] to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <LogIn className="h-4 w-4" />
              Login as {activeRoleObj.label}
            </>
          )}
        </button>
      </form>

      {/* Create Account Footer Links */}
      <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
        {activeRoleObj.registerTo ? (
          <p>
            New to BE.OKPAY?{' '}
            <Link
              to={activeRoleObj.registerTo}
              className="font-semibold text-[#1E3A8A] transition-colors hover:text-emerald-600"
            >
              {activeRoleObj.registerLabel}
            </Link>
          </p>
        ) : (
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <AlertCircle className="h-3.5 w-3.5 text-slate-400" />
            Admin credentials are provisioned internally by BE.OKPAY operations.
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
          <Link to="/register" className="hover:text-[#1E3A8A]">
            Create Account
          </Link>
          <span>•</span>
          <Link to="/register/agent" className="hover:text-[#1E3A8A]">
            Agent Registration
          </Link>
          <span>•</span>
          <Link to="/register/distributor" className="hover:text-[#1E3A8A]">
            Distributor Registration
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
