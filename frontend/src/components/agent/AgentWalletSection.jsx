import { useState } from 'react';
import {
  Wallet,
  PlusCircle,
  ArrowDownLeft,
  ArrowUpRight,
  AlertTriangle,
  Info,
  AlertCircle,
} from 'lucide-react';
import { AGENT_WALLET_TRANSACTIONS } from '../../data/agentDashboardData';

const QUICK_AMOUNTS = [1000, 2500, 5000, 10000];

/**
 * Agent Wallet Section supporting:
 * - Wallet overview (mode="overview" | "add-money" | "transactions")
 * - UI-only Add Money form with validation (never shows fake payment success)
 * - Credit/Debit Wallet Transaction History table
 */
export default function AgentWalletSection({ mode = 'overview', onNavigateSection }) {
  const [typeFilter, setTypeFilter] = useState('All');
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('NEFT / RTGS');
  const [referenceNote, setReferenceNote] = useState('');
  const [formError, setFormError] = useState('');
  const [demoNotice, setDemoNotice] = useState('');

  const filteredTxns = AGENT_WALLET_TRANSACTIONS.filter((item) => {
    if (typeFilter === 'All') return true;
    return item.type === typeFilter;
  });

  const handleAddMoneyReview = (e) => {
    e.preventDefault();
    setDemoNotice('');

    const numeric = Number(amount);
    if (!amount || Number.isNaN(numeric) || numeric < 100) {
      setFormError('Please enter a valid demo amount of at least ₹100.');
      return;
    }
    if (numeric > 200000) {
      setFormError('Demo wallet load amount cannot exceed ₹2,00,000.');
      return;
    }

    setFormError('');
    setDemoNotice(
      `UI Preview Only: You entered ₹${numeric.toLocaleString('en-IN')} via ${paymentMode}. Live wallet top-ups are not enabled yet — no payment was processed and no balance was modified.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Wallet Balance Hero Banner */}
      <div className="rounded-3xl bg-linear-to-r from-[#0B1F4B] via-[#1E3A8A] to-blue-700 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-blue-100">
                <Wallet className="h-3.5 w-3.5 text-emerald-300" />
                Agent Settlement Wallet
              </span>
              <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200 ring-1 ring-amber-300/30">
                DEMO DATA
              </span>
            </div>

            <p className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              ₹42,850.00
            </p>
            <p className="mt-1.5 text-xs text-blue-100/90 sm:text-sm">
              Available Wallet Balance (Sample placeholder value — not real funds)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {mode !== 'add-money' && (
              <button
                type="button"
                onClick={() => onNavigateSection('add-money')}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/25 transition-all hover:bg-emerald-400"
              >
                <PlusCircle className="h-4 w-4" />
                Add Money
              </button>
            )}
            {mode !== 'transactions' && (
              <button
                type="button"
                onClick={() => onNavigateSection('wallet-transactions')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Wallet Transactions
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Add Money UI-Only Form */}
      {(mode === 'add-money' || mode === 'overview') && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Add Money to Wallet (UI Preview)</h2>
              <p className="text-xs text-slate-500">
                Preview the agent wallet top-up request form. Live payment gateway integration is pending.
              </p>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
              UI Only • Coming Soon
            </span>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              Live wallet loading is not available yet. Do not enter real bank credentials, card numbers, CVV, PIN, or OTP.
            </span>
          </div>

          <form onSubmit={handleAddMoneyReview} noValidate className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="agent-add-amount" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Load Amount (INR) *
              </label>
              <input
                id="agent-add-amount"
                type="number"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Enter amount (min ₹100)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_AMOUNTS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmount(String(preset));
                      setFormError('');
                    }}
                    className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    +₹{preset.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="agent-add-mode" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Preferred Mode (Demo)
              </label>
              <select
                id="agent-add-mode"
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                <option value="NEFT / RTGS">NEFT / RTGS Settlement</option>
                <option value="IMPS">IMPS Partner Transfer</option>
                <option value="UPI">UPI Intent (Coming Soon)</option>
              </select>
            </div>

            <div>
              <label htmlFor="agent-add-note" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Remarks / Reference (Optional)
              </label>
              <input
                id="agent-add-note"
                type="text"
                value={referenceNote}
                onChange={(e) => setReferenceNote(e.target.value)}
                placeholder="e.g., Daily counter float"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
            </div>

            {formError && (
              <div className="md:col-span-3">
                <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </p>
              </div>
            )}

            {demoNotice && (
              <div className="md:col-span-3">
                <div className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 p-3.5 text-xs text-blue-900">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <span>{demoNotice}</span>
                </div>
              </div>
            )}

            <div className="md:col-span-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
              >
                <PlusCircle className="h-4 w-4" />
                Preview Add Money Request (Demo)
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Wallet Transaction History Table */}
      {(mode === 'transactions' || mode === 'overview') && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Wallet Transaction History</h2>
              <p className="text-xs text-slate-500">
                Sample credit and debit wallet ledger entries (DEMO DATA).
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {['All', 'Credit', 'Debit'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTypeFilter(tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    typeFilter === tab
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-170 text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Entry ID</th>
                  <th className="py-3 pr-4">Date &amp; Time</th>
                  <th className="py-3 pr-4">Type</th>
                  <th className="py-3 pr-4">Description</th>
                  <th className="py-3 pr-4">Amount (Demo)</th>
                  <th className="py-3 pr-4">Balance</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTxns.map((row) => {
                  const isCredit = row.type === 'Credit';
                  return (
                    <tr key={row.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-slate-800">
                        {row.id}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-slate-600">
                        {row.date} · {row.time}
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isCredit
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {isCredit ? (
                            <ArrowDownLeft className="h-3 w-3" />
                          ) : (
                            <ArrowUpRight className="h-3 w-3" />
                          )}
                          {row.type}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-medium text-slate-700">
                        {row.description}
                      </td>
                      <td
                        className={`py-3.5 pr-4 text-xs font-bold ${
                          isCredit ? 'text-emerald-700' : 'text-slate-900'
                        }`}
                      >
                        {row.amount}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-slate-600">{row.closingBalance}</td>
                      <td className="py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            row.status.includes('Pending')
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
