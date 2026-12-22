import { useState, useMemo } from 'react';
import { Search, Eye, X, Store, Layers, Info } from 'lucide-react';
import {
  DISTRIBUTOR_RETAILERS,
  INITIAL_DISTRIBUTOR_SERVICES,
} from '../../data/distributorDashboardData';

/**
 * Retailer Management Table with search, status filter, masked demo mobile numbers,
 * and Retailer Details Modal.
 */
export function DistributorRetailerSection({ globalSearch = '' }) {
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRetailer, setSelectedRetailer] = useState(null);

  const query = (localSearch || globalSearch).trim().toLowerCase();

  const filteredRetailers = useMemo(() => {
    return DISTRIBUTOR_RETAILERS.filter((r) => {
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      if (!matchesStatus) return false;
      if (!query) return true;
      return (
        r.name.toLowerCase().includes(query) ||
        r.agentName.toLowerCase().includes(query) ||
        r.id.toLowerCase().includes(query) ||
        r.city.toLowerCase().includes(query)
      );
    });
  }, [query, statusFilter]);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Store className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Retailer Management</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Monitor retail counters mapped under your onboarded agents (sample masked records).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search retailer, agent, city..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter retailers by status"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Under Review">Under Review</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-180 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Retailer Name</th>
              <th className="py-3 pr-4">Mapped Agent</th>
              <th className="py-3 pr-4">Mobile (Masked)</th>
              <th className="py-3 pr-4">Registration Date</th>
              <th className="py-3 pr-4">Wallet Balance (Demo)</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredRetailers.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-10 text-center text-xs text-slate-500">
                  No demo retailers match your search.
                </td>
              </tr>
            ) : (
              filteredRetailers.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4">
                    <p className="text-xs font-bold text-slate-900">{r.name}</p>
                    <p className="font-mono text-[11px] text-slate-400">{r.id}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-blue-800">{r.agentName}</td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-slate-700">{r.mobile}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600">{r.registrationDate}</td>
                  <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">
                    {r.walletBalance}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        r.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : r.status === 'Under Review'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedRetailer(r)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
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

      {selectedRetailer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedRetailer(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedRetailer(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
              aria-label="Close retailer modal"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO RETAILER RECORD
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">{selectedRetailer.name}</h3>
            <dl className="mt-4 space-y-2.5 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-500">Retailer ID</dt>
                <dd className="font-mono font-bold text-slate-900">{selectedRetailer.id}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Mapped Agent</dt>
                <dd className="font-semibold text-blue-800">{selectedRetailer.agentName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Mobile (Masked)</dt>
                <dd className="font-mono font-semibold text-slate-800">{selectedRetailer.mobile}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">City</dt>
                <dd className="font-semibold text-slate-800">{selectedRetailer.city}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Registration Date</dt>
                <dd className="font-semibold text-slate-800">{selectedRetailer.registrationDate}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Demo Wallet Balance</dt>
                <dd className="font-bold text-emerald-700">{selectedRetailer.walletBalance}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Monthly Demo Txns</dt>
                <dd className="font-bold text-slate-900">{selectedRetailer.monthlyTxns}</dd>
              </div>
            </dl>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedRetailer(null)}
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
 * Service Management Configuration (Demo Only): shows all 11 BE.OKPAY services
 * with Active, Coming Soon, or Under Maintenance statuses.
 */
export function DistributorServiceSection({ onNotify }) {
  const [services, setServices] = useState(INITIAL_DISTRIBUTOR_SERVICES);

  const cycleStatus = (id) => {
    const order = ['Active', 'Coming Soon', 'Under Maintenance'];
    setServices((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = order[(order.indexOf(s.status) + 1) % order.length];
        if (onNotify) onNotify(`Demo config preview: ${s.name} set to ${next} (local UI only).`);
        return { ...s, status: next };
      })
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Service Management</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO CONFIGURATION
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Preview availability status across all 11 BE.OKPAY services. Status toggles affect local UI state only.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5 text-xs text-blue-900">
        <Info className="h-4 w-4 shrink-0 text-blue-600" />
        <span>
          Banking services (Money Transfer, AEPS, Card Payment) remain <strong>Coming Soon</strong>{' '}
          until live PSP compliance is activated.
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/40 p-4 transition-all hover:border-blue-300 hover:bg-white"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                  {srv.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    srv.status === 'Active'
                      ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                      : srv.status === 'Coming Soon'
                        ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
                        : 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                  }`}
                >
                  {srv.status}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">{srv.name}</h3>
              <p className="mt-0.5 text-xs text-slate-500">Override Slab: {srv.demoRate}</p>
            </div>

            <button
              type="button"
              onClick={() => cycleStatus(srv.id)}
              className="mt-4 w-full rounded-xl border border-slate-200 bg-white py-1.5 text-xs font-semibold text-blue-700 hover:border-blue-300 hover:bg-blue-50"
            >
              Cycle Demo Status
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
