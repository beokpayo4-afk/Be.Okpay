import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCircle,
  PlusCircle,
  Zap,
  Landmark,
  CreditCard,
  GraduationCap,
  ArrowLeftRight,
  ReceiptText,
  Bell,
  Headphones,
  KeyRound,
  LogOut,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { SIDEBAR_NAV_ITEMS } from '../../data/dashboardData';

const SIDEBAR_ICON_MAP = {
  LayoutDashboard,
  UserCircle,
  PlusCircle,
  Zap,
  Landmark,
  CreditCard,
  GraduationCap,
  ArrowLeftRight,
  ReceiptText,
  Bell,
  Headphones,
  KeyRound,
};

/**
 * Navy blue collapsible left sidebar for the BE.OKPAY Customer Dashboard.
 * - Desktop: fixed/sticky (~250px expanded, 76px collapsed).
 * - Mobile: slide-over navigation drawer with backdrop.
 */
export default function DashboardSidebar({
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  unreadNotificationsCount,
}) {
  const handleItemClick = (sectionId) => {
    onSelectSection(sectionId);
    onCloseMobile();
  };

  const renderNavItems = (isCollapsed) => (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Dashboard Navigation">
      {SIDEBAR_NAV_ITEMS.map((item) => {
        const Icon = SIDEBAR_ICON_MAP[item.icon] || LayoutDashboard;
        const isActive = activeSection === item.id;
        const badgeValue =
          item.id === 'notifications' && unreadNotificationsCount > 0
            ? unreadNotificationsCount
            : null;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleItemClick(item.id)}
            title={isCollapsed ? item.label : undefined}
            className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              isActive
                ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            } ${isCollapsed ? 'justify-center px-2' : ''}`}
          >
            <Icon
              className={`h-4.5 w-4.5 shrink-0 transition-colors ${
                isActive ? 'text-white' : 'text-blue-200/80 group-hover:text-white'
              }`}
            />
            {!isCollapsed && (
              <span className="flex-1 truncate text-left">{item.label}</span>
            )}
            {!isCollapsed && badgeValue !== null && (
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                  isActive
                    ? 'bg-white text-blue-700'
                    : 'bg-emerald-500 text-white'
                }`}
              >
                {badgeValue}
              </span>
            )}
            {isCollapsed && badgeValue !== null && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#0B1F4B]" />
            )}
          </button>
        );
      })}
    </nav>
  );

  const renderFooter = (isCollapsed) => (
    <div className="border-t border-white/10 p-3">
      <Link
        to="/login"
        onClick={onCloseMobile}
        title={isCollapsed ? 'Logout' : undefined}
        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-200 transition-colors hover:bg-rose-500/15 hover:text-white ${
          isCollapsed ? 'justify-center px-2' : ''
        }`}
      >
        <LogOut className="h-4.5 w-4.5 shrink-0" />
        {!isCollapsed && <span>Logout</span>}
      </Link>
    </div>
  );

  return (
    <>
      {/* Desktop & Tablet Collapsible Sidebar */}
      <aside
  className={`sticky top-0 hidden h-screen shrink-0 flex-col bg-[#0B1F4B] text-white shadow-xl transition-all duration-300 lg:flex ${
    collapsed ? 'w-19.5' : 'w-63'
  }`}
>
        
      {'>'}
        {/* Brand Header */}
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
            <BrandLogo variant="dark" className="scale-95 origin-left" />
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

        {renderNavItems(collapsed)}
        {renderFooter(collapsed)}
      </aside>

      {/* Mobile & Tablet Slide-over Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard mobile navigation"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 flex h-full w-66 max-w-[82vw] flex-col bg-[#0B1F4B] text-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <BrandLogo variant="dark" className="scale-95 origin-left" />
              <button
                type="button"
                onClick={onCloseMobile}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close navigation drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {renderNavItems(false)}
            {renderFooter(false)}
          </aside>
        </div>
      )}
    </>
  );
}
