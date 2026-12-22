import { useState, useMemo } from 'react';
import { Search, Eye, Edit3, X, Layers, Wallet, Info } from 'lucide-react';
import {
  ADMIN_TRANSACTIONS,
  INITIAL_ADMIN_SERVICES,
  ADMIN_WALLETS,
} from '../../data/adminDashboardData';

/**
 * 1. Transaction Management (/admin/transactions)
 */
export function AdminTransactionsView({ globalSearch = '' }) {
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [userTypeFilter, setUserTypeFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [viewTxn, setViewTxn] = useState(null);

  const query = (localSearch || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    return ADMIN_TRANSACTIONS.filter((t) => {
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (userTypeFilter !== 'All' && t.userType !== userTypeFilter) return false;
      if (serviceFilter !== 'All' && t.service !== serviceFilter) return false;
      if (dateFilter === 'Today' && t.date !== '2026-12-21') return false;
      if (dateFilter === 'Last7Days' && t.date < '2026-12-15') return false;
      if (!query) return true;
      return (
        t.id.toLowerCase().includes(query) ||
        t.user.toLowerCase().includes(query) ||
        t.service.toLowerCase().includes(query) ||
        t.providerRef.toLowerCase().includes(query)
      );
    });
  }, [query, statusFilter, userTypeFilter, serviceFilter, dateFilter]);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">Transaction Management</h2>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
                DEMO DATA
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Monitor platform transactions with masked provider references (no live processing).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search ID, user, ref..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
            <option value="All">All Statuses</option>
            <option value="Successful">Successful</option>
            <option value="Failed">Failed</option>
            <option value="Pending">Pending</option>
            <option value="Refunded">Refunded</option>
          </select>
          <select value={userTypeFilter} onChange={(e) => setUserTypeFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
            <option value="All">All User Types</option>
            <option value="Customer">Customer</option>
            <option value="Agent">Agent</option>
            <option value="Distributor">Distributor</option>
          </select>
          <select value={serviceFilter} onChange={(e) => setServiceFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
            <option value="All">All Services</option>
            <option value="Mobile Recharge">Mobile Recharge</option>
            <option value="Electricity Bill">Electricity Bill</option>
            <option value="FASTag">FASTag</option>
            <option value="Broadband">Broadband</option>
            <option value="DTH Recharge">DTH Recharge</option>
            <option value="Education Payment">Education Payment</option>
          </select>
          <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
            <option value="All">All Dates</option>
            <option value="Today">Today (21 Dec)</option>
            <option value="Last7Days">Last 7 Days</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-215 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Txn ID</th>
              <th className="py-3 pr-4">User &amp; Type</th>
              <th className="py-3 pr-4">Service</th>
              <th className="py-3 pr-4">Amount</th>
              <th className="py-3 pr-4">Commission</th>
              <th className="py-3 pr-4">Date &amp; Time</th>
              <th className="py-3 pr-4">Provider Ref</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-blue-800">{t.id}</td>
                <td className="py-3.5 pr-4">
                  <p className="text-xs font-bold text-slate-900">{t.user}</p>
                  <p className="text-[11px] text-slate-500">{t.userType}</p>
                </td>
                <td className="py-3.5 pr-4 text-xs font-semibold text-slate-800">{t.service}</td>
                <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{t.amount}</td>
                <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">{t.commission}</td>
                <td className="py-3.5 pr-4 text-xs text-slate-600">{t.date} · {t.time}</td>
                <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">{t.providerRef}</td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      t.status === 'Successful'
                        ? 'bg-emerald-50 text-emerald-700'
                        : t.status === 'Failed'
                          ? 'bg-rose-50 text-rose-700'
                          : t.status === 'Refunded'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setViewTxn(t)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    <Eye className="h-3.5 w-3.5" /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewTxn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setViewTxn(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewTxn(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO TRANSACTION RECORD
            </span>
            <h3 className="mt-2 font-mono text-lg font-extrabold text-slate-900">{viewTxn.id}</h3>
            <dl className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between"><dt className="text-slate-500">User</dt><dd className="font-bold">{viewTxn.user} ({viewTxn.userType})</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Service</dt><dd className="font-semibold">{viewTxn.service}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Amount (Demo)</dt><dd className="font-bold">{viewTxn.amount}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Commission</dt><dd className="font-bold text-emerald-700">{viewTxn.commission}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Provider Ref (Masked)</dt><dd className="font-mono font-semibold">{viewTxn.providerRef}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Status</dt><dd className="font-bold text-blue-700">{viewTxn.status}</dd></div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 2. Service Management (/admin/services) — All 12 services with Enable/Disable, Status, Details & Edit modals.
 */
export function AdminServicesView({ onNotify }) {
  const [services, setServices] = useState(INITIAL_ADMIN_SERVICES);
  const [viewSrv, setViewSrv] = useState(null);
  const [editSrv, setEditSrv] = useState(null);

  const toggleEnabled = (id) => {
    setServices((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextEnabled = !s.enabled;
        if (onNotify) onNotify(`Demo config: ${s.name} ${nextEnabled ? 'enabled' : 'disabled'} in UI state.`);
        return { ...s, enabled: nextEnabled };
      })
    );
  };

  const changeStatus = (id, status) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    if (onNotify) onNotify(`Demo config: Service status updated to ${status}.`);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    if (!editSrv) return;
    setServices((prev) => prev.map((s) => (s.id === editSrv.id ? editSrv : s)));
    if (onNotify) onNotify(`Demo config: Updated display details for ${editSrv.name}.`);
    setEditSrv(null);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Service Management (12 Services)</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO CONFIG
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Frontend demo controls only — no real payment provider is connected.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((s) => (
          <div key={s.id} className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/40 p-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                  {s.category}
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={s.enabled}
                    onChange={() => toggleEnabled(s.id)}
                    className="h-3.5 w-3.5 accent-blue-700"
                  />
                  {s.enabled ? 'Enabled' : 'Disabled'}
                </label>
              </div>
              <h3 className="mt-2.5 text-sm font-bold text-slate-900">{s.name}</h3>
              <p className="mt-1 text-xs text-slate-600">{s.description}</p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-3">
              <select
                value={s.status}
                onChange={(e) => changeStatus(s.id, e.target.value)}
                aria-label={`Status for ${s.name}`}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700"
              >
                <option value="Active">Active</option>
                <option value="Coming Soon">Coming Soon</option>
                <option value="Under Maintenance">Under Maintenance</option>
              </select>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setViewSrv(s)}
                  className="rounded-lg bg-white p-1.5 text-slate-600 ring-1 ring-slate-200 hover:text-blue-700"
                  title="View Service Details"
                >
                  <Eye className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditSrv({ ...s })}
                  className="rounded-lg bg-white p-1.5 text-slate-600 ring-1 ring-slate-200 hover:text-blue-700"
                  title="Edit Display Name & Description"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {viewSrv && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs" onClick={() => setViewSrv(null)}>
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setViewSrv(null)} className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500">
              <X className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">DEMO SERVICE DETAILS</span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">{viewSrv.name}</h3>
            <p className="mt-2 text-xs text-slate-600">{viewSrv.description}</p>
            <dl className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between"><dt className="text-slate-500">Category</dt><dd className="font-semibold">{viewSrv.category}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Status</dt><dd className="font-bold text-blue-700">{viewSrv.status}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Enabled</dt><dd className="font-bold">{viewSrv.enabled ? 'Yes (Demo)' : 'No (Demo)'}</dd></div>
            </dl>
          </div>
        </div>
      )}

      {editSrv && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs" onClick={() => setEditSrv(null)}>
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-extrabold text-slate-900">Edit Service (Demo State)</h3>
            <form onSubmit={saveEdit} className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Display Name</label>
                <input
                  type="text"
                  required
                  value={editSrv.name}
                  onChange={(e) => setEditSrv({ ...editSrv, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Description</label>
                <textarea
                  rows={3}
                  required
                  value={editSrv.description}
                  onChange={(e) => setEditSrv({ ...editSrv, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditSrv(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
                <button type="submit" className="rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white">Save Demo</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 3. Wallet Management (/admin/wallets) — Read-only demo balances & credit/debit history.
 */
export function AdminWalletsView() {
  const [tab, setTab] = useState('customers');
  const [selectedLedger, setSelectedLedger] = useState(null);

  const list = ADMIN_WALLETS[tab] || [];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">Wallet Management</h2>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
                DEMO DATA · READ ONLY
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Inspect sample wallet balances. Arbitrary balance edits and live financial operations are intentionally disabled.
            </p>
          </div>

          <div className="flex gap-1.5">
            {[
              { id: 'customers', label: 'Customer Wallets' },
              { id: 'agents', label: 'Agent Wallets' },
              { id: 'distributors', label: 'Distributor Wallets' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  tab === t.id ? 'bg-[#0B1F4B] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5 text-xs text-blue-900">
          <Info className="h-4 w-4 shrink-0 text-blue-600" />
          <span>No real ledger mutations are permitted in frontend demo mode.</span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-140 text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                <th className="py-3 pr-4">Wallet ID</th>
                <th className="py-3 pr-4">Account Holder</th>
                <th className="py-3 pr-4">User ID</th>
                <th className="py-3 pr-4">Balance (Demo)</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map((w) => (
                <tr key={w.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-blue-800">{w.id}</td>
                  <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{w.name}</td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">{w.userId}</td>
                  <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">{w.balance}</td>
                  <td className="py-3.5">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {w.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Credit / Debit History */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900">Wallet Credit / Debit History (Demo)</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-160 text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
                <th className="py-2.5 pr-4">Entry ID</th>
                <th className="py-2.5 pr-4">User</th>
                <th className="py-2.5 pr-4">Type</th>
                <th className="py-2.5 pr-4">Amount</th>
                <th className="py-2.5 pr-4">Date</th>
                <th className="py-2.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ADMIN_WALLETS.history.map((h) => (
                <tr key={h.id}>
                  <td className="py-3 pr-4 font-mono font-semibold text-blue-800">{h.id}</td>
                  <td className="py-3 pr-4 font-semibold text-slate-900">{h.user} ({h.userType})</td>
                  <td className="py-3 pr-4">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${h.type === 'Credit' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>
                      {h.type}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-bold text-slate-900">{h.amount}</td>
                  <td className="py-3 pr-4 text-slate-600">{h.date}</td>
                  <td className="py-3 text-right">
                    <button type="button" onClick={() => setSelectedLedger(h)} className="rounded-lg bg-blue-50 px-2.5 py-1 font-semibold text-blue-700 hover:bg-blue-100">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedLedger && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs" onClick={() => setSelectedLedger(null)}>
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-mono text-base font-extrabold text-slate-900">{selectedLedger.id}</h3>
            <p className="mt-1 text-xs text-slate-500">Sample Wallet Ledger Entry (DEMO DATA)</p>
            <dl className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between"><dt className="text-slate-500">Account</dt><dd className="font-bold">{selectedLedger.user}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Type</dt><dd className="font-semibold">{selectedLedger.type}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Amount</dt><dd className="font-bold">{selectedLedger.amount}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Note</dt><dd className="font-semibold">{selectedLedger.note}</dd></div>
            </dl>
            <div className="mt-4 flex justify-end">
              <button type="button" onClick={() => setSelectedLedger(null)} className="rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
