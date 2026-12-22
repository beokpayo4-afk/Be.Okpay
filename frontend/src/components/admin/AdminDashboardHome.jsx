import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Building2,
  ArrowLeftRight,
  BadgeIndianRupee,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';
import {
  ADMIN_SUMMARY_CARDS,
  ADMIN_CHARTS_DATA,
  ADMIN_TRANSACTIONS,
  INITIAL_ADMIN_CUSTOMERS,
  INITIAL_ADMIN_AGENTS,
  INITIAL_ADMIN_TICKETS,
} from '../../data/adminDashboardData';

const ICON_MAP = {
  Users,
  UserCheck,
  Building2,
  ArrowLeftRight,
  BadgeIndianRupee,
  CheckCircle2,
  XCircle,
  Clock,
};

/**
 * Main Admin Dashboard Overview (/admin/dashboard):
 * - 8 Summary Cards (DEMO DATA)
 * - 3 Charts: Transaction Overview, Revenue Overview, Service-wise Transactions
 * - 4 Panels: Recent Transactions, Recent Registrations, Pending Approvals, Latest Support Tickets
 */
export default function AdminDashboardHome() {
  const pendingAgents = INITIAL_ADMIN_AGENTS.filter((a) => a.status === 'Pending');

  return (
    <div className="space-y-8">
      {/* 8 Summary Cards */}
      <section aria-label="Platform summary metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ADMIN_SUMMARY_CARDS.map((card) => {
            const Icon = ICON_MAP[card.icon] || Users;
            const iconBg =
              card.accent === 'emerald'
                ? 'bg-emerald-50 text-emerald-600'
                : card.accent === 'rose'
                  ? 'bg-rose-50 text-rose-600'
                  : card.accent === 'amber'
                    ? 'bg-amber-50 text-amber-600'
                    : card.accent === 'navy'
                      ? 'bg-slate-100 text-[#0B1F4B]'
                      : card.accent === 'sky'
                        ? 'bg-sky-50 text-sky-600'
                        : 'bg-blue-50 text-blue-700';

            return (
              <Link
                key={card.id}
                to={card.to}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
                    DEMO DATA
                  </span>
                </div>
                <p className="mt-4 text-xs font-semibold text-slate-500">{card.title}</p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{card.subtext}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3 Visual Charts Row */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Transaction Overview Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Transaction Overview (7 Days)</h2>
            <span className="text-[10px] font-bold uppercase text-amber-700">DEMO</span>
          </div>
          <div className="mt-6 flex h-44 items-end justify-between gap-2">
            {ADMIN_CHARTS_DATA.transactionOverview.map((d) => (
              <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] font-semibold text-slate-500">{d.total}</span>
                <div className="flex h-32 w-full items-end rounded-lg bg-slate-100 p-1">
                  <div
                    className="w-full rounded-md bg-linear-to-t from-[#0B1F4B] to-blue-500 transition-all"
                    style={{ height: `${d.pct}%` }}
                  />
                </div>
                <span className="text-[11px] font-bold text-slate-600">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Overview Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Revenue Overview (6 Months)</h2>
            <span className="text-[10px] font-bold uppercase text-amber-700">DEMO</span>
          </div>
          <div className="mt-6 flex h-44 items-end justify-between gap-2">
            {ADMIN_CHARTS_DATA.revenueOverview.map((d) => (
              <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] font-semibold text-emerald-700">{d.value}</span>
                <div className="flex h-32 w-full items-end rounded-lg bg-slate-100 p-1">
                  <div
                    className="w-full rounded-md bg-linear-to-t from-emerald-600 to-emerald-400 transition-all"
                    style={{ height: `${d.pct}%` }}
                  />
                </div>
                <span className="text-[11px] font-bold text-slate-600">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Service-wise Transaction Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Service-Wise Transactions</h2>
            <span className="text-[10px] font-bold uppercase text-amber-700">DEMO</span>
          </div>
          <div className="mt-5 space-y-3.5">
            {ADMIN_CHARTS_DATA.serviceWise.map((s) => (
              <div key={s.service}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{s.service}</span>
                  <span className="font-bold text-blue-700">
                    {s.share} · {s.volume}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#0B1F4B] via-blue-600 to-emerald-500"
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Activity Panels */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Transactions */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Recent Transactions (Demo)</h2>
            <Link
              to="/admin/transactions"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-3 divide-y divide-slate-100 text-xs">
            {ADMIN_TRANSACTIONS.slice(0, 4).map((t) => (
              <div key={t.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-bold text-slate-900">
                    {t.user} <span className="font-normal text-slate-400">({t.userType})</span>
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {t.service} · <span className="font-mono">{t.id}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{t.amount}</p>
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      t.status === 'Successful'
                        ? 'bg-emerald-50 text-emerald-700'
                        : t.status === 'Failed'
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Registrations */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Recent Registrations (Demo)</h2>
            <Link
              to="/admin/customers"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              Customers <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-3 divide-y divide-slate-100 text-xs">
            {INITIAL_ADMIN_CUSTOMERS.slice(0, 4).map((c) => (
              <div key={c.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-bold text-slate-900">{c.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {c.id} · {c.city} · {c.mobile}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-slate-500">{c.regDate}</p>
                  <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Pending Approvals (Demo)</h2>
            <Link
              to="/admin/agents"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              Review Queue <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-3 divide-y divide-slate-100 text-xs">
            {pendingAgents.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-bold text-slate-900">{a.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {a.businessName} · {a.city}
                  </p>
                </div>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700">
                  Pending Review
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Support Tickets */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Latest Support Tickets (Demo)</h2>
            <Link
              to="/admin/support"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              Manage Tickets <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-3 divide-y divide-slate-100 text-xs">
            {INITIAL_ADMIN_TICKETS.map((t) => (
              <div key={t.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-bold text-slate-900">{t.subject}</p>
                  <p className="text-[11px] text-slate-500">
                    {t.id} · {t.user} ({t.userType})
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                    t.status === 'Closed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : t.status === 'In Progress'
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
