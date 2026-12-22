import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Building2,
  ArrowLeftRight,
  Layers,
  Wallet,
  BadgeIndianRupee,
  Landmark,
  BarChart3,
  Headphones,
  Bell,
  ShieldAlert,
  Settings,
  UserCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Search,
  Calendar,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import { ADMIN_SIDEBAR_GROUPS, DEMO_ADMIN_PROFILE } from '../../data/adminDashboardData';
import { useAuth } from '../../context/AuthContext';

const ICON_MAP = {
  LayoutDashboard,
  Users,
  UserCheck,
  Building2,
  ArrowLeftRight,
  Layers,
  Wallet,
  BadgeIndianRupee,
  Landmark,
  BarChart3,
  Headphones,
  Bell,
  ShieldAlert,
  Settings,
  UserCircle,
};

/**
 * Shared responsive Admin Layout with collapsible navy sidebar, mobile drawer,
 * sticky admin header, and demo-only disclaimer footer.
 */
export default function AdminLayout({ children, searchQuery = '', onSearchChange, toast = '', onClearToast }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const adminName = user?.role === 'admin' && user?.full_name ? user.full_name : DEMO_ADMIN_PROFILE.name;
  const adminInitials =
    user?.role === 'admin' && user?.full_name
      ? user.full_name
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((p) => p[0].toUpperCase())
          .join('')
      : DEMO_ADMIN_PROFILE.initials;

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  useEffect(() => {
    const handleOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const renderSidebar = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[#0B1F4B] text-slate-200">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-emerald-500 text-xs font-extrabold text-white shadow-md">
            BE
          </div>
          {(!collapsed || isMobile) && (
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight text-white">
                BE.<span className="text-emerald-400">OKPAY</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-blue-200/80">
                Admin Control
              </span>
            </div>
          )}
        </button>

        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close admin menu"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="hidden h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white lg:inline-flex"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4" aria-label="Admin panel navigation">
        {ADMIN_SIDEBAR_GROUPS.map((group) => (
          <div key={group.label}>
            {(!collapsed || isMobile) && (
              <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-widest text-blue-300/60">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = ICON_MAP[item.icon] || LayoutDashboard;
                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.to}
                      onClick={() => {
                        if (isMobile) setMobileOpen(false);
                      }}
                      title={collapsed && !isMobile ? item.label : undefined}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-sm shadow-blue-950/40'
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        } ${collapsed && !isMobile ? 'justify-center px-2' : ''}`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-emerald-300' : 'text-blue-200/80 group-hover:text-white'
                            }`}
                          />
                          {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={handleLogout}
          title={collapsed && !isMobile ? 'Logout' : undefined}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 hover:text-white ${
            collapsed && !isMobile ? 'justify-center px-2' : ''
          }`}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50/80 text-slate-900">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-slate-200/20 transition-all duration-300 lg:block ${
          collapsed ? 'w-18.5' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderSidebar(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl">
            {renderSidebar(true)}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden"
                aria-label="Open admin menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                    BE.OKPAY Admin Panel
                  </h1>
                  <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
                    DEMO DATA ONLY
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">{adminName}</span>
                  <span className="hidden text-slate-300 sm:inline">•</span>
                  <span className="font-mono text-[11px] font-semibold text-blue-700">
                    {DEMO_ADMIN_PROFILE.adminId}
                  </span>
                  <span className="hidden text-slate-300 md:inline">•</span>
                  <span className="hidden items-center gap-1 md:inline-flex">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    {formattedDate}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {onSearchChange && (
                <div className="relative hidden md:block">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Quick search admin view..."
                    aria-label="Quick search admin panel"
                    className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none lg:w-64"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={() => navigate('/admin/notifications')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                aria-label="Admin notifications"
              >
                <Bell className="h-5 w-5" />
              </button>

              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((p) => !p)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-left hover:bg-slate-50"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-[#0B1F4B] to-blue-600 text-xs font-bold text-white">
                    {adminInitials}
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-slate-900">{adminName}</p>
                    <p className="text-[10px] font-medium text-emerald-700">
                      {DEMO_ADMIN_PROFILE.role}
                    </p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/admin/profile');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <UserCircle className="h-4 w-4 text-blue-700" />
                      Profile Settings
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/admin/settings');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Settings className="h-4 w-4 text-slate-500" />
                      Website Settings
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        handleLogout();
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-360 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-slate-200/80 bg-white px-4 py-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-360 flex-col items-center justify-between gap-2 sm:flex-row">
            <p>© {new Date().getFullYear()} BE.OKPAY (beokpay.com) · Administrative Console</p>
            <p className="font-medium text-amber-700">
              DEMO-ONLY FRONTEND STATE · Backend RBAC, live payment switches &amp; real settlements pending backend phase
            </p>
          </div>
        </footer>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl bg-[#0B1F4B] px-4 py-3 text-xs font-semibold text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
          {onClearToast && (
            <button
              type="button"
              onClick={onClearToast}
              className="ml-1 rounded-md p-0.5 text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Dismiss toast"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
