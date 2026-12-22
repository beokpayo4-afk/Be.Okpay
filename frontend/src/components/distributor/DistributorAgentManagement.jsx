import { useState, useMemo } from 'react';
import {
  Search,
  UserPlus,
  Eye,
  Edit3,
  CheckCircle2,
  XCircle,
  X,
  Info,
  AlertCircle,
} from 'lucide-react';

const EMPTY_FORM = {
  name: '',
  mobile: '',
  email: '',
  businessName: '',
  state: 'Maharashtra',
  district: '',
  city: '',
  address: '',
  panDemo: '',
  status: 'Pending',
};

function maskPanDemo(val) {
  const clean = val.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (clean.length < 5) return 'DEMO****X';
  return `${clean.slice(0, 5)}****${clean.slice(-1)}`;
}

function maskMobileDemo(val) {
  const digits = val.replace(/\D/g, '');
  if (digits.length < 10) return '+91 98•••••000';
  return `+91 ${digits.slice(0, 2)}•••••${digits.slice(-3)}`;
}

/**
 * Complete Distributor Agent Management (local frontend DEMO state only):
 * - My Agents list + search + status filter + details modal + edit modal
 * - Add New Agent form with validation & masked PAN demo input
 * - Agent Approval queue with Approve/Reject confirmation dialog
 */
export default function DistributorAgentManagement({
  mode = 'my-agents', // 'my-agents' | 'add-agent' | 'agent-approval'
  agents,
  onAddAgent,
  onUpdateAgent,
  onChangeAgentStatus,
  globalSearch = '',
  onNotify,
}) {
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(mode === 'agent-approval' ? 'Pending' : 'All');
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [formNotice, setFormNotice] = useState('');

  const [viewAgent, setViewAgent] = useState(null);
  const [editAgent, setEditAgent] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null); // { agent, nextStatus }

  const effectiveStatusFilter = mode === 'agent-approval' ? 'Pending' : statusFilter;
  const query = (localSearch || globalSearch).trim().toLowerCase();

  const filteredAgents = useMemo(() => {
    return agents.filter((a) => {
      const matchesStatus =
        effectiveStatusFilter === 'All' || a.status === effectiveStatusFilter;
      if (!matchesStatus) return false;
      if (!query) return true;
      return (
        a.name.toLowerCase().includes(query) ||
        a.id.toLowerCase().includes(query) ||
        a.businessName.toLowerCase().includes(query) ||
        a.city.toLowerCase().includes(query) ||
        a.district.toLowerCase().includes(query)
      );
    });
  }, [agents, effectiveStatusFilter, query]);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setFormNotice('');

    if (!formData.name.trim() || formData.name.trim().length < 3) {
      setFormError('Please enter a valid Agent Name (min 3 characters).');
      return;
    }
    if (!/^\d{10}$/.test(formData.mobile.replace(/\D/g, ''))) {
      setFormError('Enter a 10-digit demo mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setFormError('Enter a valid email address.');
      return;
    }
    if (!formData.businessName.trim() || !formData.district.trim() || !formData.city.trim()) {
      setFormError('Business/shop name, district, and city are required.');
      return;
    }
    if (!formData.address.trim()) {
      setFormError('Please enter business address.');
      return;
    }

    const newDemoAgent = {
      id: `BEOK-AGT-DEMO-${Math.floor(500 + Math.random() * 450)}`,
      name: formData.name.trim(),
      mobile: maskMobileDemo(formData.mobile),
      email: formData.email.trim(),
      businessName: formData.businessName.trim(),
      state: formData.state.trim() || 'Maharashtra',
      district: formData.district.trim(),
      city: formData.city.trim(),
      address: formData.address.trim(),
      panMasked: maskPanDemo(formData.panDemo || 'ABCDE1234F'),
      status: formData.status,
      joinedDate: '21 Dec 2026',
      walletBalance: '₹ 0.00',
      retailerCount: 0,
    };

    onAddAgent(newDemoAgent);
    setFormError('');
    setFormData(EMPTY_FORM);
    setFormNotice(
      `Local Demo State Updated: "${newDemoAgent.name}" (${newDemoAgent.id}) was added to the in-memory preview list only. No real agent account has been created.`
    );
    if (onNotify) onNotify('Demo agent added to local preview list (not persisted to live backend).');
  };

  const handleEditSave = (e) => {
    e.preventDefault();
    if (!editAgent) return;
    onUpdateAgent(editAgent);
    setEditAgent(null);
    if (onNotify) onNotify('Demo agent profile updated in local frontend state only.');
  };

  const executeConfirmStatus = () => {
    if (!confirmAction) return;
    onChangeAgentStatus(confirmAction.agent.id, confirmAction.nextStatus);
    if (onNotify) {
      onNotify(
        `Demo state updated: ${confirmAction.agent.name} marked as ${confirmAction.nextStatus} (local preview only).`
      );
    }
    setConfirmAction(null);
  };

  return (
    <div className="space-y-6">
      {/* Add New Agent Form */}
      {mode === 'add-agent' && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-blue-700" />
                <h2 className="text-lg font-bold text-slate-900">Add New Agent (Demo Form)</h2>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Updates local frontend demo state only — does not create a real live agent account.
              </p>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO STATE ONLY
            </span>
          </div>

          <form onSubmit={handleAddSubmit} noValidate className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Agent Full Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Siddharth Jadhav"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Mobile Number (10 digits) *</label>
              <input
                type="tel"
                maxLength={10}
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                placeholder="9876543210 (stored masked)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Email Address *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="agent@example.com"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Business / Shop Name *</label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="e.g. Jadhav Digital Point"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">State *</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">District *</label>
              <input
                type="text"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                placeholder="e.g. Pune"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">City *</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="e.g. Pune"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                PAN Number (Masked Demo Input Only)
              </label>
              <input
                type="text"
                maxLength={10}
                value={formData.panDemo}
                onChange={(e) => setFormData({ ...formData, panDemo: e.target.value })}
                placeholder="Demo placeholder e.g. ABCDE1234F"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 font-mono text-sm uppercase focus:border-blue-600 focus:outline-none"
              />
              <p className="mt-1 text-[10px] text-slate-400">
                Do not enter real PAN. Stored masked in local demo state only.
              </p>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Initial Status (Demo)</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              >
                <option value="Pending">Pending</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>

            <div className="md:col-span-2 lg:col-span-3">
              <label className="mb-1 block text-xs font-semibold text-slate-700">Shop Address *</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Shop number, street, landmark"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            {formError && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600 md:col-span-2 lg:col-span-3">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </p>
            )}

            {formNotice && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 md:col-span-2 lg:col-span-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{formNotice}</span>
              </div>
            )}

            <div className="md:col-span-2 lg:col-span-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
              >
                <UserPlus className="h-4 w-4" />
                Add Agent to Demo List
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Agent List / Approval Queue */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                {mode === 'agent-approval' ? 'Pending Agent Approvals' : 'My Agents Directory'}
              </h2>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
                DEMO DATA
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {mode === 'agent-approval'
                ? 'Review pending demo onboarding requests. Actions update local UI state only.'
                : 'Search, inspect, edit, or update status for onboarded demo agents.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search agent, ID, city..."
                className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            {mode !== 'agent-approval' && (
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter agents by status"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Suspended">Suspended</option>
              </select>
            )}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-190 text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Agent &amp; ID</th>
                <th className="py-3 pr-4">Business / Location</th>
                <th className="py-3 pr-4">Contact (Masked)</th>
                <th className="py-3 pr-4">PAN (Demo)</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAgents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-xs text-slate-500">
                    No demo agents match your current filter.
                  </td>
                </tr>
              ) : (
                filteredAgents.map((agent) => (
                  <tr key={agent.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4">
                      <p className="text-xs font-bold text-slate-900">{agent.name}</p>
                      <p className="font-mono text-[11px] font-semibold text-blue-700">{agent.id}</p>
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="text-xs font-semibold text-slate-800">{agent.businessName}</p>
                      <p className="text-[11px] text-slate-500">
                        {agent.city}, {agent.district}
                      </p>
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="font-mono text-xs text-slate-700">{agent.mobile}</p>
                      <p className="text-[11px] text-slate-400">{agent.email}</p>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">
                      {agent.panMasked}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          agent.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : agent.status === 'Pending'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {agent.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewAgent(agent)}
                          className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                          title="View Agent Details"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditAgent({ ...agent })}
                          className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                          title="Edit Demo Profile"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        {agent.status !== 'Active' && (
                          <button
                            type="button"
                            onClick={() => setConfirmAction({ agent, nextStatus: 'Active' })}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Approve
                          </button>
                        )}
                        {agent.status !== 'Suspended' && (
                          <button
                            type="button"
                            onClick={() => setConfirmAction({ agent, nextStatus: 'Suspended' })}
                            className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            {agent.status === 'Pending' ? 'Reject' : 'Suspend'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Agent Details Modal */}
      {viewAgent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setViewAgent(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewAgent(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
              aria-label="Close agent details"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO AGENT PROFILE
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">{viewAgent.name}</h3>
            <p className="text-xs font-semibold text-blue-700">{viewAgent.businessName}</p>

            <dl className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-500">Agent ID</dt>
                <dd className="font-mono font-bold text-slate-900">{viewAgent.id}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Mobile (Masked)</dt>
                <dd className="font-mono font-semibold text-slate-800">{viewAgent.mobile}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Email</dt>
                <dd className="font-semibold text-slate-800">{viewAgent.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Location</dt>
                <dd className="font-semibold text-slate-800">
                  {viewAgent.city}, {viewAgent.district}, {viewAgent.state}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">PAN (Masked Demo)</dt>
                <dd className="font-mono font-semibold text-slate-800">{viewAgent.panMasked}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Wallet Balance (Demo)</dt>
                <dd className="font-bold text-emerald-700">{viewAgent.walletBalance}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Status</dt>
                <dd className="font-bold text-blue-700">{viewAgent.status}</dd>
              </div>
            </dl>
            <p className="mt-3 text-[11px] text-slate-500">Address: {viewAgent.address}</p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setViewAgent(null)}
                className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Agent Profile Modal (Demo State Only) */}
      {editAgent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditAgent(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setEditAgent(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
              aria-label="Close edit modal"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-lg font-extrabold text-slate-900">Edit Agent Profile (Demo UI)</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Changes update local frontend demo state only.
            </p>

            <form onSubmit={handleEditSave} className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Agent Name</label>
                <input
                  type="text"
                  required
                  value={editAgent.name}
                  onChange={(e) => setEditAgent({ ...editAgent, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Business / Shop Name</label>
                <input
                  type="text"
                  required
                  value={editAgent.businessName}
                  onChange={(e) => setEditAgent({ ...editAgent, businessName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">City</label>
                  <input
                    type="text"
                    required
                    value={editAgent.city}
                    onChange={(e) => setEditAgent({ ...editAgent, city: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Status</label>
                  <select
                    value={editAgent.status}
                    onChange={(e) => setEditAgent({ ...editAgent, status: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditAgent(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Save Demo Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Approve / Reject / Suspend Confirmation Dialog */}
      {confirmAction && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setConfirmAction(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO CONFIRMATION
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">
              Confirm Status Update to &ldquo;{confirmAction.nextStatus}&rdquo;?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              You are about to update <strong>{confirmAction.agent.name}</strong> (
              <span className="font-mono">{confirmAction.agent.id}</span>) in local frontend demo
              state only. No real agent account will be approved, activated, or suspended.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeConfirmStatus}
                className={`rounded-xl px-5 py-2 text-xs font-semibold text-white ${
                  confirmAction.nextStatus === 'Active'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                Confirm (Demo Only)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
