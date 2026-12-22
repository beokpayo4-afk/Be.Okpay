import { useState } from 'react';
import { BarChart3, Download } from 'lucide-react';
import { DISTRIBUTOR_REPORTS_DATA } from '../../data/distributorDashboardData';

const REPORT_TABS = [
  { id: 'daily', label: 'Daily Business' },
  { id: 'monthly', label: 'Monthly Business' },
  { id: 'agentPerformance', label: 'Agent Performance' },
  { id: 'retailerPerformance', label: 'Retailer Performance' },
  { id: 'commissionReport', label: 'Commission Report' },
  { id: 'serviceWise', label: 'Service-Wise Txns' },
];

/**
 * Distributor Reports & Analytics with interactive horizontal bar chart,
 * tabular breakdown, and local CSV demo export.
 */
export default function DistributorReportsSection({ onNotify, compact = false }) {
  const [activeTab, setActiveTab] = useState('daily');
  const rows = DISTRIBUTOR_REPORTS_DATA[activeTab] || [];

  const handleExportCsv = () => {
    if (!rows.length) return;
    const csvLines = [
      'BE.OKPAY DISTRIBUTOR REPORT - SAMPLE DEMO DATA ONLY',
      'Label,Demo Transactions,Demo Volume,Demo Commission',
      ...rows.map((r) => `"${r.label}",${r.txns},"${r.volume}","${r.commission}"`),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BEOKPAY-DISTRIBUTOR-${activeTab.toUpperCase()}-DEMO.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    if (onNotify) onNotify(`Downloaded sample DEMO CSV for ${activeTab}.`);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">
              {compact ? 'Business Analytics Overview' : 'Reports & Analytics'}
            </h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Visual bar chart and report tables using illustrative distributor metrics.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-800"
        >
          <Download className="h-4 w-4" />
          Export Demo CSV
        </button>
      </div>

      {/* Report Tabs */}
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Distributor reports">
        {REPORT_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-[#0B1F4B] text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-blue-700'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Visual Bar Chart */}
      <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Performance Distribution Chart (Demo Relative Index)
        </p>
        <div className="mt-4 space-y-3.5">
          {rows.map((row) => (
            <div key={row.label}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">{row.label}</span>
                <span className="font-semibold text-blue-800">
                  {row.volume} · <span className="text-emerald-700">{row.commission}</span>
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200/80">
                <div
                  className="h-full rounded-full bg-linear-to-r from-[#1E3A8A] via-blue-600 to-emerald-500 transition-all duration-500"
                  style={{ width: `${row.chartPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Data Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-140 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Segment / Period</th>
              <th className="py-3 pr-4">Demo Transactions</th>
              <th className="py-3 pr-4">Demo Volume</th>
              <th className="py-3">Demo Commission</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.label} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{row.label}</td>
                <td className="py-3.5 pr-4 text-xs text-slate-700">{row.txns}</td>
                <td className="py-3.5 pr-4 text-xs font-semibold text-slate-900">{row.volume}</td>
                <td className="py-3.5 text-xs font-bold text-emerald-700">{row.commission}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
