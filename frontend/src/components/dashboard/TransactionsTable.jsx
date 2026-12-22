import { useMemo, useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  Download,
  CheckCircle2,
  Clock,
  XCircle,
  RotateCcw,
} from 'lucide-react';

const STATUS_BADGE_MAP = {
  Success: {
    classes: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80',
    icon: CheckCircle2,
  },
  Pending: {
    classes: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/80',
    icon: Clock,
  },
  Failed: {
    classes: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/80',
    icon: XCircle,
  },
};

/**
 * Professional Recent Transactions table with search, status filter, service filter,
 * View Details trigger, and Download Receipt UI action.
 * Clearly labels all entries as DEMO records.
 */
export default function TransactionsTable({
  transactions,
  globalSearch = '',
  onViewDetails,
  onDownloadReceipt,
  title = 'Recent Transactions',
  subtitle = 'Sample DEMO transaction records for UI demonstration — not real payments.',
}) {
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');

  const serviceOptions = useMemo(() => {
    const unique = Array.from(new Set(transactions.map((t) => t.service)));
    return ['All', ...unique];
  }, [transactions]);

  const effectiveQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      const matchesStatus = statusFilter === 'All' || txn.status === statusFilter;
      const matchesService = serviceFilter === 'All' || txn.service === serviceFilter;
      const matchesQuery =
        !effectiveQuery ||
        txn.id.toLowerCase().includes(effectiveQuery) ||
        txn.reference.toLowerCase().includes(effectiveQuery) ||
        txn.service.toLowerCase().includes(effectiveQuery) ||
        txn.provider.toLowerCase().includes(effectiveQuery) ||
        txn.status.toLowerCase().includes(effectiveQuery);

      return matchesStatus && matchesService && matchesQuery;
    });
  }, [transactions, statusFilter, serviceFilter, effectiveQuery]);

  const hasActiveFilters =
    localSearch.trim() !== '' || statusFilter !== 'All' || serviceFilter !== 'All';

  const resetFilters = () => {
    setLocalSearch('');
    setStatusFilter('All');
    setServiceFilter('All');
  };

  return (
    <section
      id="recent-transactions"
      aria-labelledby="recent-transactions-heading"
      className="rounded-2xl border border-slate-200/90 bg-white shadow-xs"
    >
      {/* Table Header & Controls */}
      <div className="border-b border-slate-100 p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="recent-transactions-heading"
                className="text-lg font-extrabold tracking-tight text-slate-900"
              >
                {title}
              </h2>
              <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">
                DEMO RECORDS
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{subtitle}</p>
          </div>

          <div className="text-xs font-semibold text-slate-500">
            Showing <span className="text-slate-900">{filteredTransactions.length}</span> of{' '}
            <span className="text-slate-900">{transactions.length}</span> demo records
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {/* Search Input */}
          <div className="relative sm:col-span-2 lg:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search by Transaction ID, service, or reference..."
              aria-label="Search transactions"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3.5 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Filter by Status */}
          <div className="relative lg:col-span-3">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter transactions by status"
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-8 text-sm font-medium text-slate-700 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="All">All Statuses</option>
              <option value="Success">Success</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          {/* Filter by Service */}
          <div className="relative lg:col-span-3">
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              aria-label="Filter transactions by service"
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? 'All Services' : option}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Button */}
          <div className="lg:col-span-1">
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              title="Reset filters"
              className={`inline-flex h-full w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                hasActiveFilters
                  ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-700'
                  : 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300'
              }`}
            >
              <RotateCcw className="h-4 w-4" />
              <span className="lg:hidden">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Horizontal-Scroll Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-190 border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-3.5">Transaction ID</th>
              <th className="px-5 py-3.5">Service</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">
                  No demo transactions match your search or filter criteria.
                </td>
              </tr>
            ) : (
              filteredTransactions.map((txn) => {
                const statusMeta = STATUS_BADGE_MAP[txn.status] || STATUS_BADGE_MAP.Pending;
                const StatusIcon = statusMeta.icon;

                return (
                  <tr
                    key={txn.id}
                    className="transition-colors hover:bg-blue-50/30"
                  >
                    <td className="px-5 py-4">
                      <p className="font-mono text-xs font-bold text-slate-900">{txn.id}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400">DEMO</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{txn.service}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{txn.provider}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      <p className="font-medium text-slate-800">{txn.date}</p>
                      <p className="text-xs text-slate-400">{txn.time}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-bold text-slate-900">{txn.amount}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${statusMeta.classes}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {txn.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onViewDetails(txn)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-700 hover:text-white"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onDownloadReceipt(txn)}
                          title="Download Demo Receipt Preview"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span className="hidden xl:inline">Receipt</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
