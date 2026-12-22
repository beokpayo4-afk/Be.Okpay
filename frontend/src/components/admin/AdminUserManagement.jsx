import { useState, useMemo } from 'react';
import {
  Search,
  Eye,
  Edit3,
  CheckCircle2,
  XCircle,
  Power,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  INITIAL_ADMIN_CUSTOMERS,
  INITIAL_ADMIN_AGENTS,
  INITIAL_ADMIN_DISTRIBUTORS,
} from '../../data/adminDashboardData';

/**
 * 1. Customer Management (/admin/customers)
 * Search, status filter, pagination, View Profile modal, Edit Profile modal, Activate/Deactivate UI (demo state).
 */
export function AdminCustomersView({ globalSearch = '', onNotify }) {
  const [customers, setCustomers] = useState(INITIAL_ADMIN_CUSTOMERS);
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const pageSize = 5;

  const query = (localSearch || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (!query) return true;
      return (
        c.name.toLowerCase().includes(query) ||
        c.id.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        c.city.toLowerCase().includes(query)
      );
    });
  }, [customers, statusFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleStatus = (id) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const next = c.status === 'Active' ? 'Inactive' : 'Active';
        if (onNotify) onNotify(`Demo state: Customer ${c.id} set to ${next}.`);
        return { ...c, status: next };
      })
    );
  };

  const handleEditSave = (e) => {
    e.preventDefault();
    if (!editItem) return;
    setCustomers((prev) => prev.map((c) => (c.id === editItem.id ? editItem : c)));
    if (onNotify) onNotify(`Demo state: Updated profile for ${editItem.name}.`);
    setEditItem(null);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">Customer Management</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Manage sample customer accounts with masked mobile numbers (local frontend state only).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search customer, ID, email..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter customers by status"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-185 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Customer ID</th>
              <th className="py-3 pr-4">Name &amp; Email</th>
              <th className="py-3 pr-4">Mobile (Masked)</th>
              <th className="py-3 pr-4">Reg Date</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paged.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-blue-800">{c.id}</td>
                <td className="py-3.5 pr-4">
                  <p className="text-xs font-bold text-slate-900">{c.name}</p>
                  <p className="text-[11px] text-slate-500">{c.email}</p>
                </td>
                <td className="py-3.5 pr-4 font-mono text-xs text-slate-700">{c.mobile}</td>
                <td className="py-3.5 pr-4 text-xs text-slate-600">{c.regDate}</td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      c.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setViewItem(c)}
                      className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                      title="View Profile"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditItem({ ...c })}
                      className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                      title="Edit Demo Profile"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleStatus(c.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        c.status === 'Active'
                          ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      <Power className="h-3 w-3" />
                      {c.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span>
          Showing {paged.length} of {filtered.length} demo customers (Page {safePage} of {totalPages})
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Prev
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Next <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* View Modal */}
      {viewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setViewItem(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewItem(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO CUSTOMER PROFILE
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">{viewItem.name}</h3>
            <dl className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between"><dt className="text-slate-500">Customer ID</dt><dd className="font-mono font-bold">{viewItem.id}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Email</dt><dd className="font-semibold">{viewItem.email}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Mobile (Masked)</dt><dd className="font-mono font-semibold">{viewItem.mobile}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">City</dt><dd className="font-semibold">{viewItem.city}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Registered</dt><dd className="font-semibold">{viewItem.regDate}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Status</dt><dd className="font-bold text-blue-700">{viewItem.status}</dd></div>
            </dl>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setEditItem(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-extrabold text-slate-900">Edit Customer (Demo UI)</h3>
            <form onSubmit={handleEditSave} className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Name</label>
                <input
                  type="text"
                  required
                  value={editItem.name}
                  onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">City</label>
                <input
                  type="text"
                  required
                  value={editItem.city}
                  onChange={(e) => setEditItem({ ...editItem, city: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditItem(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">Cancel</button>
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
 * 2. Agent Management (/admin/agents)
 */
export function AdminAgentsView({ globalSearch = '', onNotify }) {
  const [agents, setAgents] = useState(INITIAL_ADMIN_AGENTS);
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewAgent, setViewAgent] = useState(null);

  const query = (localSearch || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    return agents.filter((a) => {
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      if (!query) return true;
      return (
        a.name.toLowerCase().includes(query) ||
        a.id.toLowerCase().includes(query) ||
        a.businessName.toLowerCase().includes(query) ||
        a.distributorName.toLowerCase().includes(query)
      );
    });
  }, [agents, statusFilter, query]);

  const updateStatus = (id, status) => {
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    if (onNotify) onNotify(`Demo state: Agent ${id} updated to ${status}.`);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">Agent Management</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Review, approve, activate, or suspend demo agents (frontend state only).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search agent, business, distributor..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter agents by status"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-205 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Agent ID &amp; Name</th>
              <th className="py-3 pr-4">Business</th>
              <th className="py-3 pr-4">Mobile (Masked)</th>
              <th className="py-3 pr-4">Distributor</th>
              <th className="py-3 pr-4">Wallet (Demo)</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4">
                  <p className="text-xs font-bold text-slate-900">{a.name}</p>
                  <p className="font-mono text-[11px] text-blue-700">{a.id}</p>
                </td>
                <td className="py-3.5 pr-4 text-xs text-slate-700">{a.businessName}</td>
                <td className="py-3.5 pr-4 font-mono text-xs text-slate-700">{a.mobile}</td>
                <td className="py-3.5 pr-4 text-xs font-semibold text-slate-800">{a.distributorName}</td>
                <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">{a.walletBalance}</td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      a.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : a.status === 'Pending'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setViewAgent(a)}
                      className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                      title="Agent Details"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    {a.status !== 'Active' && (
                      <button
                        type="button"
                        onClick={() => updateStatus(a.id, 'Active')}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {a.status === 'Pending' ? 'Approve' : 'Activate'}
                      </button>
                    )}
                    {a.status !== 'Suspended' && (
                      <button
                        type="button"
                        onClick={() => updateStatus(a.id, 'Suspended')}
                        className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        {a.status === 'Pending' ? 'Reject' : 'Suspend'}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewAgent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setViewAgent(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewAgent(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO AGENT DETAILS
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">{viewAgent.name}</h3>
            <dl className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between"><dt className="text-slate-500">Agent ID</dt><dd className="font-mono font-bold">{viewAgent.id}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Business</dt><dd className="font-semibold">{viewAgent.businessName}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Distributor</dt><dd className="font-semibold">{viewAgent.distributorName}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Mobile (Masked)</dt><dd className="font-mono font-semibold">{viewAgent.mobile}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Reg Date</dt><dd className="font-semibold">{viewAgent.regDate}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Wallet (Demo)</dt><dd className="font-bold text-emerald-700">{viewAgent.walletBalance}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Status</dt><dd className="font-bold text-blue-700">{viewAgent.status}</dd></div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 3. Distributor Management (/admin/distributors)
 */
export function AdminDistributorsView({ globalSearch = '', onNotify }) {
  const [distributors, setDistributors] = useState(INITIAL_ADMIN_DISTRIBUTORS);
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewDist, setViewDist] = useState(null);

  const query = (localSearch || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    return distributors.filter((d) => {
      if (statusFilter !== 'All' && d.status !== statusFilter) return false;
      if (!query) return true;
      return (
        d.businessName.toLowerCase().includes(query) ||
        d.ownerName.toLowerCase().includes(query) ||
        d.id.toLowerCase().includes(query)
      );
    });
  }, [distributors, statusFilter, query]);

  const updateStatus = (id, status) => {
    setDistributors((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
    if (onNotify) onNotify(`Demo state: Distributor ${id} updated to ${status}.`);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">Distributor Management</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Manage distribution partners, agent counts, and demo onboarding approvals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search business, owner, ID..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter distributors by status"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-205 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Distributor ID &amp; Firm</th>
              <th className="py-3 pr-4">Owner</th>
              <th className="py-3 pr-4">Mobile (Masked)</th>
              <th className="py-3 pr-4">Agents</th>
              <th className="py-3 pr-4">Wallet (Demo)</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((d) => (
              <tr key={d.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4">
                  <p className="text-xs font-bold text-slate-900">{d.businessName}</p>
                  <p className="font-mono text-[11px] text-blue-700">{d.id}</p>
                </td>
                <td className="py-3.5 pr-4 text-xs text-slate-800">{d.ownerName}</td>
                <td className="py-3.5 pr-4 font-mono text-xs text-slate-700">{d.mobile}</td>
                <td className="py-3.5 pr-4 text-xs font-bold text-slate-900">{d.totalAgents}</td>
                <td className="py-3.5 pr-4 text-xs font-bold text-emerald-700">{d.walletBalance}</td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      d.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : d.status === 'Pending'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {d.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setViewDist(d)}
                      className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                      title="Distributor Details"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    {d.status !== 'Active' && (
                      <button
                        type="button"
                        onClick={() => updateStatus(d.id, 'Active')}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {d.status === 'Pending' ? 'Approve' : 'Activate'}
                      </button>
                    )}
                    {d.status !== 'Suspended' && (
                      <button
                        type="button"
                        onClick={() => updateStatus(d.id, 'Suspended')}
                        className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        {d.status === 'Pending' ? 'Reject' : 'Suspend'}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewDist && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setViewDist(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewDist(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO DISTRIBUTOR DETAILS
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">{viewDist.businessName}</h3>
            <dl className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between"><dt className="text-slate-500">Distributor ID</dt><dd className="font-mono font-bold">{viewDist.id}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Owner</dt><dd className="font-semibold">{viewDist.ownerName}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Region</dt><dd className="font-semibold">{viewDist.region}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Mobile (Masked)</dt><dd className="font-mono font-semibold">{viewDist.mobile}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Total Agents</dt><dd className="font-bold">{viewDist.totalAgents}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Wallet (Demo)</dt><dd className="font-bold text-emerald-700">{viewDist.walletBalance}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Status</dt><dd className="font-bold text-blue-700">{viewDist.status}</dd></div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
