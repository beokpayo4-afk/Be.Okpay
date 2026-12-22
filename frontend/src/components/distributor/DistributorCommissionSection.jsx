import { BadgeIndianRupee } from 'lucide-react';
import {
  DISTRIBUTOR_COMMISSION_SUMMARY,
  AGENT_WISE_COMMISSION,
  SERVICE_WISE_COMMISSION,
  DISTRIBUTOR_COMMISSION_HISTORY,
} from '../../data/distributorDashboardData';

/**
 * Distributor Commission Management Dashboard (DEMO DATA ONLY).
 */
export default function DistributorCommissionSection() {
  return (
    <div className="space-y-6">
      {/* 3 Commission Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {DISTRIBUTOR_COMMISSION_SUMMARY.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <BadgeIndianRupee className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
                DEMO DATA
              </span>
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-500">{item.label}</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">{item.value}</p>
            <p className="mt-1 text-xs text-slate-500">{item.note}</p>
          </div>
        ))}
      </div>

      {/* Agent-wise & Service-wise Commission Grids */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900">Agent-Wise Commission (Demo)</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
                  <th className="py-2.5 pr-3">Agent</th>
                  <th className="py-2.5 pr-3">Txns</th>
                  <th className="py-2.5 pr-3">Volume</th>
                  <th className="py-2.5 text-right">Override</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {AGENT_WISE_COMMISSION.map((row) => (
                  <tr key={row.agentId}>
                    <td className="py-3 pr-3">
                      <p className="font-bold text-slate-900">{row.agentName}</p>
                      <p className="font-mono text-[10px] text-slate-400">{row.agentId}</p>
                    </td>
                    <td className="py-3 pr-3 text-slate-700">{row.txns}</td>
                    <td className="py-3 pr-3 font-semibold text-slate-800">{row.volume}</td>
                    <td className="py-3 text-right font-bold text-emerald-700">
                      {row.overrideEarned}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900">Service-Wise Commission (Demo)</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
                  <th className="py-2.5 pr-3">Service</th>
                  <th className="py-2.5 pr-3">Txns</th>
                  <th className="py-2.5 pr-3">Rate</th>
                  <th className="py-2.5 text-right">Earned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SERVICE_WISE_COMMISSION.map((row) => (
                  <tr key={row.service}>
                    <td className="py-3 pr-3 font-bold text-slate-900">{row.service}</td>
                    <td className="py-3 pr-3 text-slate-700">{row.txns}</td>
                    <td className="py-3 pr-3 text-blue-700">{row.rate}</td>
                    <td className="py-3 text-right font-bold text-emerald-700">{row.earned}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Commission History Table */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Commission History Table</h3>
            <p className="text-xs text-slate-500">Sample distributor override credit logs</p>
          </div>
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
            DEMO DATA
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-155 text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Commission ID</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Agent</th>
                <th className="py-3 pr-4">Service</th>
                <th className="py-3 pr-4">Volume</th>
                <th className="py-3 pr-4">Commission</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DISTRIBUTOR_COMMISSION_HISTORY.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-blue-800">
                    {row.id}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600">{row.date}</td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-900">
                    {row.agentName}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-700">{row.service}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-700">{row.volume}</td>
                  <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">
                    {row.commission}
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        row.status === 'Demo Credited'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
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
