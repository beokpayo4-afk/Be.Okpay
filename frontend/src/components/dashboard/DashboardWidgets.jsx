import {
  PlusCircle,
  Smartphone,
  Zap,
  Send,
  GraduationCap,
  ReceiptText,
  Bell,
  Megaphone,
  Headphones,
  CheckCircle2,
  Circle,
  Mail,
  Phone,
  Clock,
  ArrowRight,
  Info,
  AlertTriangle,
} from 'lucide-react';
import {
  QUICK_ACTIONS,
  LATEST_ANNOUNCEMENTS,
  PROFILE_COMPLETION_STEPS,
} from '../../data/dashboardData';

const QUICK_ACTION_ICONS = {
  PlusCircle,
  Smartphone,
  Zap,
  Send,
  GraduationCap,
  ReceiptText,
};

/**
 * Quick Actions horizontal grid for fast dashboard navigation.
 */
export function QuickActionsCard({ onActionClick }) {
  return (
    <section
      aria-labelledby="quick-actions-heading"
      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2
            id="quick-actions-heading"
            className="text-base font-extrabold tracking-tight text-slate-900"
          >
            Quick Actions
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Jump directly to popular customer workflows
          </p>
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
          Shortcuts
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {QUICK_ACTIONS.map((action) => {
          const Icon = QUICK_ACTION_ICONS[action.icon] || PlusCircle;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onActionClick(action)}
              className="group flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-center transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/70 hover:shadow-xs"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-700 shadow-xs ring-1 ring-slate-200/80 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span className="mt-2.5 text-xs font-bold text-slate-800 group-hover:text-blue-900">
                {action.label}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-slate-500">
                {action.caption}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/**
 * Profile Completion Indicator card with progress bar and checklist.
 */
export function ProfileCompletionCard({ onOpenProfile }) {
  const completedCount = PROFILE_COMPLETION_STEPS.filter((s) => s.completed).length;
  const percentage = Math.round((completedCount / PROFILE_COMPLETION_STEPS.length) * 100);

  return (
    <section
      aria-labelledby="profile-completion-heading"
      className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="profile-completion-heading"
              className="text-base font-extrabold tracking-tight text-slate-900"
            >
              Profile Completion
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Demo customer readiness checklist
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-200">
            {percentage}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-linear-to-r from-blue-700 to-emerald-500 transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] font-medium text-slate-500">
            {completedCount} of {PROFILE_COMPLETION_STEPS.length} checklist items completed
          </p>
        </div>

        {/* Steps */}
        <ul className="mt-4 space-y-2.5">
          {PROFILE_COMPLETION_STEPS.map((step) => (
            <li key={step.id} className="flex items-center gap-2.5 text-xs">
              {step.completed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="h-4 w-4 shrink-0 text-amber-500" />
              )}
              <span
                className={
                  step.completed ? 'font-medium text-slate-700' : 'font-semibold text-slate-900'
                }
              >
                {step.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={onOpenProfile}
        className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-700 hover:text-white"
      >
        Review Profile Details
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}

/**
 * Important Notifications panel.
 */
export function ImportantNotificationsCard({ notifications, onViewAll }) {
  const getIcon = (type) => {
    if (type === 'success') return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
    if (type === 'warning') return <AlertTriangle className="h-4 w-4 text-amber-600" />;
    return <Info className="h-4 w-4 text-blue-700" />;
  };

  return (
    <section
      aria-labelledby="important-notifications-heading"
      className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <Bell className="h-4 w-4" />
            </span>
            <h2
              id="important-notifications-heading"
              className="text-base font-extrabold tracking-tight text-slate-900"
            >
              Important Notifications
            </h2>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="text-xs font-semibold text-blue-700 hover:text-blue-800"
          >
            View all
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {notifications.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-3 transition-colors ${
                item.unread
                  ? 'border-blue-100 bg-blue-50/40'
                  : 'border-slate-100 bg-slate-50/60'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0">{getIcon(item.type)}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-bold text-slate-900">{item.title}</p>
                    <span className="shrink-0 text-[10px] text-slate-400">{item.time}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Latest Announcements panel.
 */
export function LatestAnnouncementsCard() {
  return (
    <section
      aria-labelledby="latest-announcements-heading"
      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
          <Megaphone className="h-4 w-4" />
        </span>
        <div>
          <h2
            id="latest-announcements-heading"
            className="text-base font-extrabold tracking-tight text-slate-900"
          >
            Latest Announcements
          </h2>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {LATEST_ANNOUNCEMENTS.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-slate-200 hover:bg-white"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                {item.badge}
              </span>
              <span className="text-[11px] text-slate-400">{item.date}</span>
            </div>
            <h3 className="mt-2 text-xs font-bold text-slate-900">{item.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Customer Support card with contact details and support view trigger.
 */
export function CustomerSupportCard({ onOpenSupport }) {
  return (
    <section
      aria-labelledby="customer-support-heading"
      className="flex flex-col justify-between rounded-2xl bg-linear-to-br from-[#0B1F4B] via-[#132C68] to-blue-800 p-5 text-white shadow-md"
    >
      <div>
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-emerald-300 ring-1 ring-white/20">
            <Headphones className="h-5 w-5" />
          </span>
          <div>
            <h2 id="customer-support-heading" className="text-base font-extrabold">
              Customer Support
            </h2>
            <p className="text-xs text-blue-200">Dedicated BE.OKPAY Help Desk</p>
          </div>
        </div>

        <p className="mt-3.5 text-xs leading-relaxed text-blue-100/90">
          Need assistance with bill payments, account setup, or transaction receipts? Reach out to
          our support team anytime.
        </p>

        <div className="mt-4 space-y-2.5 rounded-xl bg-white/10 p-3.5 text-xs ring-1 ring-white/10">
          <div className="flex items-center gap-2 text-blue-50">
            <Mail className="h-3.5 w-3.5 text-emerald-300" />
            <span>support@beokpay.com</span>
          </div>
          <div className="flex items-center gap-2 text-blue-50">
            <Phone className="h-3.5 w-3.5 text-emerald-300" />
            <span>+91 1800-XXX-XXXX (Demo Helpline)</span>
          </div>
          <div className="flex items-center gap-2 text-blue-100">
            <Clock className="h-3.5 w-3.5 text-emerald-300" />
            <span>Mon – Sat · 9:00 AM to 8:00 PM IST</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenSupport}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#0B1F4B] shadow-xs transition-all hover:bg-blue-50"
      >
        Open Support Center
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}
