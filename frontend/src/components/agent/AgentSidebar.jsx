import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCircle,
  Wallet,
  PlusCircle,
  ArrowUpDown,
  Smartphone,
  Tv,
  Zap,
  Wifi,
  Droplets,
  Flame,
  CarFront,
  ArrowLeftRight,
  Fingerprint,
  CreditCard,
  BadgeIndianRupee,
  ReceiptText,
  Users,
  BarChart3,
  Headphones,
  LogOut,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { AGENT_SIDEBAR_GROUPS } from '../../data/agentDashboardData';
import { useAuth } from '../../context/AuthContext';

const ICON_MAP = {
  LayoutDashboard,
  UserCircle,
  Wallet,
  PlusCircle,
  ArrowUpDown,
  Smartphone,
  Tv,
  Zap,
  Wifi,
  Droplets,
  Flame,
  CarFront,
  ArrowLeftRight,
  Fingerprint,
  CreditCard,
  BadgeIndianRupee,
  ReceiptText,
  Users,
  BarChart3,
  Headphones,
};

/**
 * Collapsible navy sidebar for the BE.OKPAY Agent / Retailer Dashboard.
 * Contains all 21 required navigation items with active highlighting and mobile drawer.
 */
export default function AgentSidebar({
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleSelect = (id) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const handleLogout = () => {
    onCloseMobile();
    logout();
    navigate('/login');
  };

  const renderGroups = (isCollapsed) => (
    <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-4" aria-label="Agent Dashboard Navigation">
      {AGENT_SIDEBAR_GROUPS.map((group) => (
        <div key={group.groupLabel}>
          {!isCollapsed && (
            <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-300/60">
              {group.groupLabel}
            </p>
          )}
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const Icon = ICON_MAP[item.icon] || LayoutDashboard;
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  title={isCollapsed ? item.label : undefined}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  } ${isCollapsed ? 'justify-center px-2' : ''}`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive ? 'text-white' : 'text-blue-200/80 group-hover:text-white'
                    }`}
                  />
                  {!isCollapsed && <span className="truncate text-left">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  const renderFooter = (isCollapsed) => (
    <div className="border-t border-white/10 p-3">
      <button
        type="button"
        onClick={handleLogout}
        title={isCollapsed ? 'Logout' : undefined}
        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-200 transition-colors hover:bg-rose-500/15 hover:text-white ${
          isCollapsed ? 'justify-center px-2' : ''
        }`}
      >
        <LogOut className="h-4 w-4 shrink-0" />
        {!isCollapsed && <span>Logout</span>}
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col bg-[#0B1F4B] text-white shadow-xl transition-all duration-300 lg:flex ${
          collapsed ? 'w-19' : 'w-64.5'
        }`}
      >
        <div
          className={`flex h-16 items-center border-b border-white/10 px-4 ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          {collapsed ? (
            <Link
              to="/"
              aria-label="BE.OKPAY Home"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-blue-700 to-blue-600 font-extrabold text-white shadow-md ring-1 ring-blue-400/30"
            >
              B
            </Link>
          ) : (
            <BrandLogo variant="dark" className="origin-left scale-95" />
          )}

          {!collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {collapsed && (
          <div className="flex justify-center border-b border-white/10 py-2">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {renderGroups(collapsed)}
        {renderFooter(collapsed)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Agent navigation drawer"
        >
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 flex h-full w-68 max-w-[84vw] flex-col bg-[#0B1F4B] text-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <BrandLogo variant="dark" className="origin-left scale-95" />
              <button
                type="button"
                onClick={onCloseMobile}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close navigation drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {renderGroups(false)}
            {renderFooter(false)}
          </aside>
        </div>
      )}
    </>
  );
}
