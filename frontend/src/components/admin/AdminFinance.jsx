import { useState } from 'react';
import {
  BadgeIndianRupee,
  Landmark,
  BarChart3,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  X,
  Info,
} from 'lucide-react';
import {
  INITIAL_ADMIN_COMMISSIONS,
  ADMIN_COMMISSION_HISTORY,
  INITIAL_ADMIN_SETTLEMENTS,
  ADMIN_REPORTS_DATA,
} from '../../data/adminDashboardData';

/**
 * 1. Commission Management (/admin/commissions)
 */
export function AdminCommissionsView({ onNotify }) {
  const [slabs, setSlabs] = useState(INITIAL_ADMIN_COMMISSIONS);

  const handleRateChange = (id, field, val) => {
    setSlabs((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: val } : s)));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <BadgeIndianRupee className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Agent &amp; Distributor Commission Configuration
              </h2>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
                DEMO CONFIGURATION
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Preview editable service-wise commission slabs (frontend demo state only).
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onNotify && onNotify('Demo configuration saved in local browser state only.')
            }
            className="rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            Save Demo Slabs
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-155 text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
                <th className="py-3 pr-4">Service</th>
                <th className="py-3 pr-4">Agent Commission (Demo)</th>
                <th className="py-3 pr-4">Distributor Override (Demo)</th>
                <th className="py-3">Slab Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {slabs.map((s) => (
                <tr key={s.id}>
                  <td className="py-3 pr-4 font-bold text-slate-900">{s.service}</td>
                  <td className="py-3 pr-4">
                    <input
                      type="text"
                      value={s.agentRate}
                      onChange={(e) => handleRateChange(s.id, 'agentRate', e.target.value)}
                      className="w-24 rounded-lg border border-slate-200 px-2.5 py-1 font-mono font-semibold text-emerald-700 focus:border-blue-600 focus:outline-none"
                    />
                  </td>
                  <td className="py-3 pr-4">
                    <input
                      type="text"
                      value={s.distributorRate}
                      onChange={(e) => handleRateChange(s.id, 'distributorRate', e.target.value)}
                      className="w-24 rounded-lg border border-slate-200 px-2.5 py-1 font-mono font-semibold text-blue-700 focus:border-blue-600 focus:outline-none"
                    />
                  </td>
                  <td className="py-3 text-slate-500">{s.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Commission History */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900">Commission History (Demo)</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-150 text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
                <th className="py-2.5 pr-4">ID</th>
                <th className="py-2.5 pr-4">Date</th>
                <th className="py-2.5 pr-4">Partner</th>
                <th className="py-2.5 pr-4">Service</th>
                <th className="py-2.5 pr-4">Commission</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ADMIN_COMMISSION_HISTORY.map((row) => (
                <tr key={row.id}>
                  <td className="py-3 pr-4 font-mono font-semibold text-blue-800">{row.id}</td>
                  <td className="py-3 pr-4 text-slate-600">{row.date}</td>
                  <td className="py-3 pr-4 font-semibold text-slate-900">{row.user} ({row.role})</td>
                  <td className="py-3 pr-4 text-slate-700">{row.service}</td>
                  <td className="py-3 pr-4 font-bold text-emerald-700">{row.amount}</td>
                  <td className="py-3">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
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

/**
 * 2. Settlement Management (/admin/settlements) — Approve/Reject with confirmation, no real payouts.
 */
export function AdminSettlementsView({ onNotify }) {
  const [settlements, setSettlements] = useState(INITIAL_ADMIN_SETTLEMENTS);
  const [viewItem, setViewItem] = useState(null);
  const [confirmItem, setConfirmItem] = useState(null); // { item, nextStatus }

  const confirmUpdate = () => {
    if (!confirmItem) return;
    setSettlements((prev) =>
      prev.map((s) =>
        s.id === confirmItem.item.id ? { ...s, status: confirmItem.nextStatus } : s
      )
    );
    if (onNotify) {
      onNotify(
        `Demo state updated: ${confirmItem.item.id} marked ${confirmItem.nextStatus}. No real bank settlement initiated.`
      );
    }
    setConfirmItem(null);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Landmark className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Settlement Management</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Review sample partner payout requests. No actual bank settlements are triggered.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
        <Info className="h-4 w-4 shrink-0 text-amber-600" />
        <span>Approve/Reject actions update local UI preview state only — zero funds are transferred.</span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-190 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
              <th className="py-3 pr-4">Settlement ID</th>
              <th className="py-3 pr-4">User &amp; Type</th>
              <th className="py-3 pr-4">Amount (Demo)</th>
              <th className="py-3 pr-4">Request Date</th>
              <th className="py-3 pr-4">Bank Ref (Masked)</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {settlements.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-blue-800">{s.id}</td>
                <td className="py-3.5 pr-4">
                  <p className="text-xs font-bold text-slate-900">{s.userName}</p>
                  <p className="text-[11px] text-slate-500">{s.userType}</p>
                </td>
                <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{s.amount}</td>
                <td className="py-3.5 pr-4 text-xs text-slate-600">{s.requestDate}</td>
                <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">{s.bankRef}</td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      s.status.startsWith('Approved')
                        ? 'bg-emerald-50 text-emerald-700'
                        : s.status.startsWith('Rejected')
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setViewItem(s)}
                      className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:text-blue-700"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    {s.status === 'Pending' && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmItem({ item: s, nextStatus: 'Approved (Demo)' })
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmItem({ item: s, nextStatus: 'Rejected (Demo)' })
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Reject
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs" onClick={() => setViewItem(null)}>
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setViewItem(null)} className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500"><X className="h-4 w-4" /></button>
            <h3 className="font-mono text-lg font-extrabold text-slate-900">{viewItem.id}</h3>
            <dl className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between"><dt className="text-slate-500">User</dt><dd className="font-bold">{viewItem.userName} ({viewItem.userType})</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Amount</dt><dd className="font-bold text-emerald-700">{viewItem.amount}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Bank Ref (Masked)</dt><dd className="font-mono font-semibold">{viewItem.bankRef}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Status</dt><dd className="font-bold text-blue-700">{viewItem.status}</dd></div>
            </dl>
          </div>
        </div>
      )}

      {confirmItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs" onClick={() => setConfirmItem(null)}>
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">DEMO CONFIRMATION</span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">
              Mark {confirmItem.item.id} as {confirmItem.nextStatus}?
            </h3>
            <p className="mt-2 text-xs text-slate-600">
              This updates local frontend demo state only. No real bank transfer or payout will be executed.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmItem(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
              <button type="button" onClick={confirmUpdate} className="rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white">Confirm (Demo)</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 3. Reports & Analytics (/admin/reports) — All 8 reports + date filter + visual chart + local CSV export.
 */
const REPORT_TABS = [
  { id: 'daily', label: 'Daily Transactions' },
  { id: 'monthly', label: 'Monthly Transactions' },
  { id: 'revenue', label: 'Revenue' },
  { id: 'serviceWise', label: 'Service-Wise' },
  { id: 'agentPerformance', label: 'Agent Performance' },
  { id: 'distributorPerformance', label: 'Distributor Performance' },
  { id: 'commission', label: 'Commission' },
  { id: 'settlements', label: 'Settlements' },
];

export function AdminReportsView({ onNotify }) {
  const [activeTab, setActiveTab] = useState('daily');
  const [dateRange, setDateRange] = useState('ThisMonth');
  const rows = ADMIN_REPORTS_DATA[activeTab] || [];

  const exportCsv = () => {
    const lines = [
      'BE.OKPAY ADMIN REPORT - SAMPLE DEMO DATA ONLY',
      'Segment,Demo Count,Demo Amount,Demo Commission',
      ...rows.map((r) => `"${r.label}",${r.count},"${r.amount}","${r.commission}"`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BEOKPAY-ADMIN-${activeTab.toUpperCase()}-DEMO.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (onNotify) onNotify(`Downloaded sample DEMO CSV for ${activeTab}.`);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Reports &amp; Analytics</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            8 platform report categories with visual charts and local demo CSV export.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            aria-label="Report date range"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="Today">Today</option>
            <option value="Last7Days">Last 7 Days</option>
            <option value="ThisMonth">This Month</option>
            <option value="ThisQuarter">This Quarter</option>
          </select>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <Download className="h-4 w-4" /> Export Demo CSV
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {REPORT_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
              activeTab === t.id
                ? 'bg-[#0B1F4B] text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-slate-50/70 p-5">
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.label}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-bold text-slate-800">{r.label}</span>
                <span className="font-semibold text-blue-800">{r.amount}</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-linear-to-r from-[#0B1F4B] via-blue-600 to-emerald-500"
                  style={{ width: `${r.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-140 text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
              <th className="py-3 pr-4">Segment</th>
              <th className="py-3 pr-4">Demo Count</th>
              <th className="py-3 pr-4">Demo Amount</th>
              <th className="py-3">Demo Commission</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.label}>
                <td className="py-3 pr-4 font-bold text-slate-900">{r.label}</td>
                <td className="py-3 pr-4 text-slate-700">{r.count}</td>
                <td className="py-3 pr-4 font-semibold text-slate-900">{r.amount}</td>
                <td className="py-3 font-bold text-emerald-700">{r.commission}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
