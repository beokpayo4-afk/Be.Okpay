import { useState } from 'react';
import { BarChart3, Download } from 'lucide-react';
import { AGENT_REPORTS_DATA } from '../../data/agentDashboardData';

const REPORT_TABS = [
  { id: 'daily', label: 'Daily Transaction Report' },
  { id: 'monthly', label: 'Monthly Transaction Report' },
  { id: 'commission', label: 'Commission Report' },
  { id: 'serviceWise', label: 'Service-Wise Report' },
];

/**
 * Tabbed Agent Reports section with local CSV demo export.
 */
export default function AgentReportsSection({ onNotify }) {
  const [activeTab, setActiveTab] = useState('daily');

  const handleExportDemoCsv = () => {
    const rows = AGENT_REPORTS_DATA[activeTab] || [];
    if (!rows.length) return;

    const headers = Object.keys(rows[0]);
    const csvLines = [
      'BE.OKPAY AGENT REPORT - SAMPLE DEMO DATA ONLY',
      headers.join(','),
      ...rows.map((row) =>
        headers.map((key) => `"${String(row[key]).replace(/"/g, '""')}"`).join(',')
      ),
    ];

    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BEOKPAY-AGENT-${activeTab.toUpperCase()}-DEMO.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    if (onNotify) onNotify(`Downloaded sample DEMO CSV for ${activeTab} report.`);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Agent Reports &amp; Analytics</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Review illustrative daily, monthly, commission, and service-wise performance tables.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportDemoCsv}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-800"
        >
          <Download className="h-4 w-4" />
          Export Demo CSV
        </button>
      </div>

      {/* Report Tabs */}
      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Agent report types">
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

      {/* Active Report Table */}
      <div className="mt-5 overflow-x-auto">
        {(activeTab === 'daily' || activeTab === 'monthly') && (
          <table className="w-full min-w-150 text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Period</th>
                <th className="py-3 pr-4">Demo Transactions</th>
                <th className="py-3 pr-4">Demo Volume</th>
                <th className="py-3 pr-4">Demo Commission</th>
                <th className="py-3">Success Rate (Demo)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {AGENT_REPORTS_DATA[activeTab].map((row) => (
                <tr key={row.period} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{row.period}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-700">{row.txns}</td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-900">{row.volume}</td>
                  <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">
                    {row.commission}
                  </td>
                  <td className="py-3.5 text-xs font-semibold text-blue-700">{row.successRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'commission' && (
          <table className="w-full min-w-150 text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Service Category</th>
                <th className="py-3 pr-4">Demo Txns</th>
                <th className="py-3 pr-4">Demo Volume</th>
                <th className="py-3 pr-4">Avg Rate (Demo)</th>
                <th className="py-3">Commission Earned (Demo)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {AGENT_REPORTS_DATA.commission.map((row) => (
                <tr key={row.category} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{row.category}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-700">{row.txns}</td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-900">{row.volume}</td>
                  <td className="py-3.5 pr-4 text-xs text-blue-700">{row.avgRate}</td>
                  <td className="py-3.5 text-xs font-bold text-emerald-700">{row.earned}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'serviceWise' && (
          <table className="w-full min-w-140 text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Service Name</th>
                <th className="py-3 pr-4">Demo Txn Count</th>
                <th className="py-3 pr-4">Share</th>
                <th className="py-3">Demo Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {AGENT_REPORTS_DATA.serviceWise.map((row) => (
                <tr key={row.service} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{row.service}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-700">{row.count}</td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-blue-700">{row.share}</td>
                  <td className="py-3.5 text-xs font-bold text-emerald-700">{row.demoVolume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
