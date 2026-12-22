import { useState, useMemo } from 'react';
import { Search, Eye, X, ReceiptText, Landmark, Info } from 'lucide-react';
import {
  DISTRIBUTOR_TRANSACTIONS,
  DISTRIBUTOR_SETTLEMENTS,
} from '../../data/distributorDashboardData';

/**
 * Distributor Network Transaction History with search, date filter, status filter,
 * and Transaction Details Modal (DEMO DATA).
 */
export function DistributorTransactionsSection({ globalSearch = '', compact = false }) {
  const [localSearch, setLocalSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedTxn, setSelectedTxn] = useState(null);

  const query = (localSearch || globalSearch).trim().toLowerCase();

  const filteredTxns = useMemo(() => {
    const list = DISTRIBUTOR_TRANSACTIONS.filter((txn) => {
      if (statusFilter !== 'All' && txn.status !== statusFilter) return false;
      if (dateFilter === 'Today' && txn.date !== '2026-12-21') return false;
      if (dateFilter === 'Last7Days' && txn.date < '2026-12-15') return false;
      if (!query) return true;
      return (
        txn.id.toLowerCase().includes(query) ||
        txn.agentName.toLowerCase().includes(query) ||
        txn.retailerName.toLowerCase().includes(query) ||
        txn.service.toLowerCase().includes(query)
      );
    });
    return compact ? list.slice(0, 4) : list;
  }, [query, dateFilter, statusFilter, compact]);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              {compact ? 'Recent Network Transactions' : 'Transaction History'}
            </h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Track agent and retailer transactions across your distribution zone.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search ID, agent, retailer..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter transactions by date"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="All">All Dates</option>
            <option value="Today">Today (21 Dec)</option>
            <option value="Last7Days">Last 7 Days</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter transactions by status"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Demo Success">Demo Success</option>
            <option value="Demo Pending">Demo Pending</option>
            <option value="Demo Failed">Demo Failed</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-195 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Transaction ID</th>
              <th className="py-3 pr-4">Agent Name</th>
              <th className="py-3 pr-4">Retailer Name</th>
              <th className="py-3 pr-4">Service</th>
              <th className="py-3 pr-4">Amount</th>
              <th className="py-3 pr-4">Commission</th>
              <th className="py-3 pr-4">Date</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTxns.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-10 text-center text-xs text-slate-500">
                  No demo transactions match your filters.
                </td>
              </tr>
            ) : (
              filteredTxns.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-blue-800">
                    {txn.id}
                  </td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-900">
                    {txn.agentName}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-700">{txn.retailerName}</td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-800">
                    {txn.service}
                  </td>
                  <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{txn.amount}</td>
                  <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">
                    {txn.commission}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600">{txn.date}</td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        txn.status === 'Demo Success'
                          ? 'bg-emerald-50 text-emerald-700'
                          : txn.status === 'Demo Pending'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedTxn(txn)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedTxn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedTxn(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTxn(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
              aria-label="Close transaction modal"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <ReceiptText className="h-5 w-5" />
              </div>
              <div>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700">
                  DEMO TRANSACTION
                </span>
                <h3 className="font-mono text-base font-extrabold text-slate-900">
                  {selectedTxn.id}
                </h3>
              </div>
            </div>
            <dl className="mt-4 space-y-2.5 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-500">Agent</dt>
                <dd className="font-bold text-slate-900">{selectedTxn.agentName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Retailer</dt>
                <dd className="font-semibold text-slate-800">{selectedTxn.retailerName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Service</dt>
                <dd className="font-semibold text-slate-800">{selectedTxn.service}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Reference</dt>
                <dd className="font-mono font-semibold text-slate-800">{selectedTxn.reference}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Date &amp; Time</dt>
                <dd className="font-semibold text-slate-800">
                  {selectedTxn.date} · {selectedTxn.time}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Amount (Demo)</dt>
                <dd className="font-bold text-slate-900">{selectedTxn.amount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Distributor Commission</dt>
                <dd className="font-bold text-emerald-700">{selectedTxn.commission}</dd>
              </div>
            </dl>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedTxn(null)}
                className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Settlement History Table with masked demo bank references & View Details Modal.
 * Does not initiate real settlements.
 */
export function DistributorSettlementSection() {
  const [selectedSettlement, setSelectedSettlement] = useState(null);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Landmark className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Settlement History</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Sample bank payout records with masked references. Real settlements are not active in this phase.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
        <Info className="h-4 w-4 shrink-0 text-amber-600" />
        <span>Live settlement initiation is disabled in frontend demo mode.</span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-160 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Settlement ID</th>
              <th className="py-3 pr-4">Date</th>
              <th className="py-3 pr-4">Amount (Demo)</th>
              <th className="py-3 pr-4">Bank Reference (Masked)</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {DISTRIBUTOR_SETTLEMENTS.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-blue-800">
                  {row.id}
                </td>
                <td className="py-3.5 pr-4 text-xs text-slate-600">{row.date}</td>
                <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{row.amount}</td>
                <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">
                  {row.bankReference}
                </td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      row.status === 'Demo Settled'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedSettlement(row)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedSettlement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedSettlement(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSettlement(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
              aria-label="Close settlement modal"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO SETTLEMENT RECORD
            </span>
            <h3 className="mt-2 font-mono text-lg font-extrabold text-slate-900">
              {selectedSettlement.id}
            </h3>
            <dl className="mt-4 space-y-2.5 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-500">Date</dt>
                <dd className="font-semibold text-slate-900">{selectedSettlement.date}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Amount (Demo)</dt>
                <dd className="font-bold text-emerald-700">{selectedSettlement.amount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Bank</dt>
                <dd className="font-semibold text-slate-800">{selectedSettlement.bankName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Mode</dt>
                <dd className="font-semibold text-slate-800">{selectedSettlement.mode}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Masked Reference</dt>
                <dd className="font-mono font-semibold text-slate-800">
                  {selectedSettlement.bankReference}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Status</dt>
                <dd className="font-bold text-blue-700">{selectedSettlement.status}</dd>
              </div>
            </dl>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedSettlement(null)}
                className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
