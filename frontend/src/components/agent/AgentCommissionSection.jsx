import { BadgeIndianRupee, TrendingUp } from 'lucide-react';
import {
  AGENT_COMMISSION_SUMMARY,
  AGENT_COMMISSION_HISTORY,
} from '../../data/agentDashboardData';

/**
 * Agent Commission Summary cards (Today, This Month, Total) + Commission History Table.
 * All figures are clearly labelled as DEMO DATA.
 */
export default function AgentCommissionSection() {
  return (
    <div className="space-y-6">
      {/* 3 Commission Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {AGENT_COMMISSION_SUMMARY.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  card.accent === 'emerald'
                    ? 'bg-emerald-50 text-emerald-600'
                    : card.accent === 'blue'
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-slate-100 text-[#0B1F4B]'
                }`}
              >
                <BadgeIndianRupee className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
                {card.note}
              </span>
            </div>

            <p className="mt-4 text-xs font-semibold text-slate-500">{card.label}</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Commission History Table */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Commission History</h2>
            <p className="text-xs text-slate-500">
              Sample transaction-wise retail commission ledger (DEMO DATA).
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <TrendingUp className="h-3.5 w-3.5" />
            Illustrative Slabs
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-160 text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Commission ID</th>
                <th className="py-3 pr-4">Transaction ID</th>
                <th className="py-3 pr-4">Service</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Txn Amount</th>
                <th className="py-3 pr-4">Rate</th>
                <th className="py-3 pr-4">Earned (Demo)</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {AGENT_COMMISSION_HISTORY.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-slate-800">
                    {row.id}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-blue-700">{row.txnId}</td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-800">{row.service}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600">{row.date}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-700">{row.txnAmount}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600">{row.commissionRate}</td>
                  <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">
                    {row.commissionEarned}
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        row.status.includes('Pending')
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
