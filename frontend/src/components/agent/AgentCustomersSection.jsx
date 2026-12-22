import { useState, useMemo } from 'react';
import { Search, Users, Eye, X, MapPin, Phone, Calendar } from 'lucide-react';
import { AGENT_CUSTOMERS } from '../../data/agentDashboardData';

/**
 * Agent Customer Management UI with masked demo mobile numbers,
 * search, status filtering, and a Customer Details Modal.
 */
export default function AgentCustomersSection({ globalSearch = '' }) {
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const query = (localSearch || globalSearch).trim().toLowerCase();

  const filteredCustomers = useMemo(
    () =>
      AGENT_CUSTOMERS.filter((c) => {
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        if (!matchesStatus) return false;
        if (!query) return true;
        return (
          c.name.toLowerCase().includes(query) ||
          c.id.toLowerCase().includes(query) ||
          c.maskedMobile.toLowerCase().includes(query) ||
          c.city.toLowerCase().includes(query)
        );
      }),
    [query, statusFilter]
  );

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">My Customers</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Sample walk-in and registered customer records with masked mobile numbers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search customer or city..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter customers by status"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending KYC">Pending KYC</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-160 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 pr-4">Customer</th>
              <th className="py-3 pr-4">Mobile (Masked)</th>
              <th className="py-3 pr-4">Registration Date</th>
              <th className="py-3 pr-4">City</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-xs text-slate-500">
                  No demo customers matched your search criteria.
                </td>
              </tr>
            ) : (
              filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4">
                    <p className="text-xs font-bold text-slate-900">{customer.name}</p>
                    <p className="font-mono text-[11px] text-slate-400">{customer.id}</p>
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-slate-700">
                    {customer.maskedMobile}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600">
                    {customer.registrationDate}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600">{customer.city}</td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        customer.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : customer.status === 'Pending KYC'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedCustomer(customer)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCustomer(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
              aria-label="Close customer details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700">
                  DEMO CUSTOMER PROFILE
                </span>
                <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                  {selectedCustomer.name}
                </h3>
              </div>
            </div>

            <dl className="mt-5 space-y-3 rounded-2xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-500">Customer ID</dt>
                <dd className="font-mono font-bold text-slate-900">{selectedCustomer.id}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="inline-flex items-center gap-1 text-slate-500">
                  <Phone className="h-3.5 w-3.5" /> Mobile (Masked)
                </dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {selectedCustomer.maskedMobile}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="inline-flex items-center gap-1 text-slate-500">
                  <MapPin className="h-3.5 w-3.5" /> City
                </dt>
                <dd className="font-semibold text-slate-900">{selectedCustomer.city}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="inline-flex items-center gap-1 text-slate-500">
                  <Calendar className="h-3.5 w-3.5" /> Registered On
                </dt>
                <dd className="font-semibold text-slate-900">
                  {selectedCustomer.registrationDate}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Sample Transactions</dt>
                <dd className="font-bold text-blue-700">{selectedCustomer.totalTransactions}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Last Service Used</dt>
                <dd className="font-semibold text-slate-900">{selectedCustomer.lastService}</dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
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
