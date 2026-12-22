import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCircle,
  Wallet,
  PlusCircle,
  ArrowLeftRight,
  Users,
  UserPlus,
  UserCheck,
  Store,
  BadgeIndianRupee,
  Send,
  ReceiptText,
  Layers,
  BarChart3,
  Landmark,
  Bell,
  Headphones,
  KeyRound,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { DISTRIBUTOR_SIDEBAR_GROUPS } from '../../data/distributorDashboardData';
import { useAuth } from '../../context/AuthContext';

const ICON_MAP = {
  LayoutDashboard,
  UserCircle,
  Wallet,
  PlusCircle,
  ArrowLeftRight,
  Users,
  UserPlus,
  UserCheck,
  Store,
  BadgeIndianRupee,
  Send,
  ReceiptText,
  Layers,
  BarChart3,
  Landmark,
  Bell,
  Headphones,
  KeyRound,
};

/**
 * Collapsible navy sidebar + responsive mobile drawer for BE.OKPAY Distributor Dashboard.
 * Contains all 19 required navigation items (18 sections + Logout).
 */
export default function DistributorSidebar({
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderNavContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[#0B1F4B] text-slate-200">
      {/* Brand Header */}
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
                Distributor Portal
              </span>
            </div>
          )}
        </button>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white lg:inline-flex"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Scrollable Navigation Groups */}
      <nav
        className="flex-1 space-y-5 overflow-y-auto px-3 py-4"
        aria-label="Distributor dashboard navigation"
      >
        {DISTRIBUTOR_SIDEBAR_GROUPS.map((group) => (
          <div key={group.label}>
            {(!collapsed || isMobile) && (
              <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-widest text-blue-300/60">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = ICON_MAP[item.icon] || LayoutDashboard;
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSection(item.id);
                        if (isMobile) onCloseMobile();
                      }}
                      title={collapsed && !isMobile ? item.label : undefined}
                      className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm shadow-blue-950/40'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      } ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-emerald-300' : 'text-blue-200/80 group-hover:text-white'
                        }`}
                      />
                      {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Logout Footer */}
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
    <>
      <aside
        className={`hidden shrink-0 border-r border-slate-200/20 transition-all duration-300 lg:block ${
          collapsed ? 'w-18.5' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderNavContent(false)}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl">
            {renderNavContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
