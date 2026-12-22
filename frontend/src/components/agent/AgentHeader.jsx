import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Calendar,
  UserCircle,
  Wallet,
  Headphones,
  Home,
  LogOut,
  CheckCheck,
  X,
} from 'lucide-react';
import { DEMO_AGENT_PROFILE } from '../../data/agentDashboardData';
import { useAuth } from '../../context/AuthContext';

/**
 * Sticky top header for the BE.OKPAY Agent / Retailer Dashboard.
 * Displays Welcome message, Agent name, Demo Agent ID, Current Date,
 * Search bar, Notifications dropdown, and Profile dropdown.
 */
export default function AgentHeader({
  onOpenMobileMenu,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  onSelectSection,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const agentName = user?.role === 'agent' && user?.full_name ? user.full_name : DEMO_AGENT_PROFILE.name;
  const agentEmail = user?.role === 'agent' && user?.email ? user.email : DEMO_AGENT_PROFILE.email;
  const agentInitials = agentName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const unreadCount = notifications.filter((n) => n.unread).length;

  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="flex min-h-16 items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        {/* Left: Mobile Toggle + Welcome + Agent ID + Date */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Open agent menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                Welcome Back, Agent!
              </h1>
              <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
                ID: {DEMO_AGENT_PROFILE.agentId}
              </span>
            </div>
            <div className="mt-0.5 hidden flex-wrap items-center gap-3 text-xs text-slate-500 sm:flex">
              <span className="font-medium text-slate-700">{agentName}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-blue-600" />
                {formattedDate}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Search + Notifications + Profile Dropdown */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative hidden w-56 md:block xl:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search services, customers, txns..."
              aria-label="Search agent dashboard"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-8 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              aria-label="Open notifications"
              aria-expanded={notifOpen}
            >
              <Bell className="h-4.5 w-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2.5 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 sm:w-96">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Agent Notifications</h2>
                    <p className="text-xs text-slate-500">{unreadCount} unread demo alerts</p>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`px-4 py-3 ${item.unread ? 'bg-blue-50/40' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-bold text-slate-900">{item.title}</p>
                        <span className="shrink-0 text-[11px] text-slate-400">{item.time}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1.5 pl-1.5 pr-2.5 transition-colors hover:border-blue-200 hover:bg-slate-50"
              aria-expanded={profileOpen}
              aria-label="Open agent profile menu"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-[#1E3A8A] to-emerald-600 text-xs font-bold text-white">
                {agentInitials}
              </span>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold leading-tight text-slate-900">{agentName}</p>
                <p className="text-[11px] leading-tight text-slate-500">Agent (Demo)</p>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2.5 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
                <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3">
                  <p className="text-sm font-bold text-slate-900">{agentName}</p>
                  <p className="truncate text-xs text-slate-500">{agentEmail}</p>
                  <span className="mt-1.5 inline-flex rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                    {DEMO_AGENT_PROFILE.agentId}
                  </span>
                </div>

                <div className="p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onSelectSection('profile');
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                  >
                    <UserCircle className="h-4 w-4 text-slate-400" />
                    My Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onSelectSection('wallet');
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                  >
                    <Wallet className="h-4 w-4 text-slate-400" />
                    Agent Wallet
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onSelectSection('support');
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                  >
                    <Headphones className="h-4 w-4 text-slate-400" />
                    Agent Support
                  </button>
                  <Link
                    to="/"
                    onClick={() => setProfileOpen(false)}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                  >
                    <Home className="h-4 w-4 text-slate-400" />
                    Back to Homepage
                  </Link>
                </div>

                <div className="border-t border-slate-100 p-1.5">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-slate-100 px-4 py-2.5 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search services, customers, txns..."
            aria-label="Search agent dashboard mobile"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-8 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
