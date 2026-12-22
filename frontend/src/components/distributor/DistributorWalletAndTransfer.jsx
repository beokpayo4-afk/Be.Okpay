import { useState } from 'react';
import {
  Wallet,
  PlusCircle,
  Send,
  ArrowDownLeft,
  ArrowUpRight,
  Info,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import {
  DEMO_DISTRIBUTOR_PROFILE,
  DISTRIBUTOR_WALLET_TRANSACTIONS,
} from '../../data/distributorDashboardData';

const QUICK_AMOUNTS = [10000, 25000, 50000, 100000];

/**
 * Distributor Wallet Management Section (Available Balance, Add Money UI-only,
 * and Credit/Debit Wallet Transaction History).
 */
export function DistributorWalletSection({ mode = 'overview', onNavigateSection }) {
  const [amount, setAmount] = useState('');
  const [fundingMethod, setFundingMethod] = useState('NEFT / RTGS Pool');
  const [error, setError] = useState('');
  const [demoNotice, setDemoNotice] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const filteredWalletTxns = DISTRIBUTOR_WALLET_TRANSACTIONS.filter((t) =>
    typeFilter === 'All' ? true : t.type === typeFilter
  );

  const handleAddMoneyPreview = (e) => {
    e.preventDefault();
    setDemoNotice('');
    const num = Number(amount);
    if (!amount || Number.isNaN(num) || num < 1000) {
      setError('Enter a valid demo load amount of at least ₹1,000.');
      return;
    }
    if (num > 500000) {
      setError('Demo preview amount cannot exceed ₹5,00,000.');
      return;
    }
    setError('');
    setDemoNotice(
      `Demo Mode / UI Only: Add Money request for ₹${num.toLocaleString(
        'en-IN'
      )} via ${fundingMethod} was validated in UI preview only. No live funds were added or debited.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Available Balance Banner */}
      <div className="overflow-hidden rounded-3xl bg-linear-to-r from-[#0B1F4B] via-[#1E3A8A] to-blue-700 p-6 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
              <Wallet className="h-3.5 w-3.5" />
              Distributor Pool Wallet · DEMO DATA
            </div>
            <p className="mt-3 text-xs font-medium text-blue-100">Available Wallet Balance</p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {DEMO_DISTRIBUTOR_PROFILE.availableBalance}
            </p>
            <p className="mt-1 text-xs text-blue-200">
              Distributor ID: <span className="font-mono">{DEMO_DISTRIBUTOR_PROFILE.distributorId}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigateSection('add-money')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-emerald-600"
            >
              <PlusCircle className="h-4 w-4" />
              Add Money (UI Only)
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('fund-transfer')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <Send className="h-4 w-4" />
              Fund Transfer
            </button>
          </div>
        </div>
      </div>

      {/* Add Money UI-Only Card */}
      {(mode === 'overview' || mode === 'add-money') && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Add Money to Distributor Wallet</h2>
              <p className="text-xs text-slate-500">
                Frontend UI preview only — no real bank debit or payment confirmation is performed.
              </p>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              Coming Soon · UI Only
            </span>
          </div>

          <form onSubmit={handleAddMoneyPreview} noValidate className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <label htmlFor="dist-add-amt" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Load Amount (INR)
                </label>
                <input
                  id="dist-add-amt"
                  type="number"
                  min="1000"
                  max="500000"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter demo amount (e.g. 25000)"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {QUICK_AMOUNTS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setAmount(String(val));
                        setError('');
                      }}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                    >
                      + ₹{val.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Settlement Funding Mode (Preview)
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {['NEFT / RTGS Pool', 'IMPS Virtual A/C', 'UPI Collect (Demo)'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFundingMethod(method)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                        fundingMethod === method
                          ? 'border-blue-600 bg-blue-50 text-blue-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </p>
              )}

              {demoNotice && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{demoNotice}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
              >
                <PlusCircle className="h-4 w-4" />
                Preview Add Money (Demo)
              </button>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 text-xs text-slate-700 lg:col-span-5">
              <p className="font-bold text-[#0B1F4B]">Important Notice</p>
              <ul className="mt-2 space-y-2 text-slate-600">
                <li>• Wallet balance and entries are clearly labelled DEMO DATA.</li>
                <li>• Do not enter real bank account numbers, OTP, PIN, or card details.</li>
                <li>• Live distributor pool top-ups will activate after banking partner integration.</li>
              </ul>
            </div>
          </form>
        </div>
      )}

      {/* Wallet Debit & Credit History Table */}
      {(mode === 'overview' || mode === 'transactions') && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Wallet Credit &amp; Debit History</h2>
              <p className="text-xs text-slate-500">Illustrative pool ledger entries (DEMO DATA)</p>
            </div>
            <div className="flex items-center gap-1.5">
              {['All', 'Credit', 'Debit'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTypeFilter(tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    typeFilter === tab
                      ? 'bg-[#0B1F4B] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-165 text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Entry ID</th>
                  <th className="py-3 pr-4">Date &amp; Time</th>
                  <th className="py-3 pr-4">Type</th>
                  <th className="py-3 pr-4">Description</th>
                  <th className="py-3 pr-4">Amount</th>
                  <th className="py-3 pr-4">Balance After</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredWalletTxns.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-blue-800">{row.id}</td>
                    <td className="py-3.5 pr-4 text-xs text-slate-600">
                      {row.date} · {row.time}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          row.type === 'Credit'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {row.type === 'Credit' ? (
                          <ArrowDownLeft className="h-3 w-3" />
                        ) : (
                          <ArrowUpRight className="h-3 w-3" />
                        )}
                        {row.type}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 text-xs font-medium text-slate-800">{row.description}</td>
                    <td
                      className={`py-3.5 pr-4 text-xs font-bold ${
                        row.type === 'Credit' ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    >
                      {row.amount}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-slate-600">{row.balanceAfter}</td>
                    <td className="py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          row.status === 'Demo Success'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Distributor-to-Agent Fund Transfer Interface with Review Screen & Coming Soon / Demo Mode notice.
 */
export function DistributorFundTransferSection({ agents }) {
  const activeAgents = agents.filter((a) => a.status === 'Active');
  const [selectedAgentId, setSelectedAgentId] = useState(activeAgents[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');
  const [step, setStep] = useState('form'); // 'form' | 'review'

  const selectedAgent = agents.find((a) => a.id === selectedAgentId);

  const handleReview = (e) => {
    e.preventDefault();
    const num = Number(amount);
    if (!selectedAgentId) {
      setError('Please select an active demo agent.');
      return;
    }
    if (!amount || Number.isNaN(num) || num < 500) {
      setError('Enter a valid demo transfer amount of at least ₹500.');
      return;
    }
    if (num > DEMO_DISTRIBUTOR_PROFILE.availableBalanceNumeric) {
      setError('Amount exceeds sample available distributor wallet balance.');
      return;
    }
    setError('');
    setStep('review');
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">Agent Fund Transfer</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              Coming Soon · Demo Mode
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Allocate wallet liquidity to onboarded agents. Preview-only workflow — no actual transfer is executed.
          </p>
        </div>
        <div className="rounded-xl bg-blue-50 px-4 py-2 text-right">
          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
            Available Balance (Demo)
          </p>
          <p className="text-sm font-extrabold text-[#0B1F4B]">
            {DEMO_DISTRIBUTOR_PROFILE.availableBalance}
          </p>
        </div>
      </div>

      {step === 'form' ? (
        <form onSubmit={handleReview} noValidate className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="ft-agent" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Select Agent *
            </label>
            <select
              id="ft-agent"
              value={selectedAgentId}
              onChange={(e) => setSelectedAgentId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {activeAgents.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {a.businessName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ft-agent-id" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Agent ID (Auto-filled Demo)
            </label>
            <input
              id="ft-agent-id"
              type="text"
              readOnly
              value={selectedAgentId}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold text-blue-800"
            />
          </div>

          <div>
            <label htmlFor="ft-amount" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Transfer Amount (INR) *
            </label>
            <input
              id="ft-amount"
              type="number"
              min="500"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. 15000"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ft-remarks" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Remarks (Optional)
            </label>
            <input
              id="ft-remarks"
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g. Daily retail liquidity allocation"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          {error && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600 md:col-span-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </p>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
            >
              <Send className="h-4 w-4" />
              Review Fund Transfer
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Transfer Review Summary (Demo Preview)
            </p>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Recipient Agent</dt>
                <dd className="font-bold text-slate-900">{selectedAgent?.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Agent ID</dt>
                <dd className="font-mono font-semibold text-blue-800">{selectedAgentId}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Available Distributor Pool</dt>
                <dd className="font-semibold text-slate-800">
                  {DEMO_DISTRIBUTOR_PROFILE.availableBalance}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Transfer Amount</dt>
                <dd className="text-base font-extrabold text-emerald-700">
                  ₹ {Number(amount).toLocaleString('en-IN')}.00
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Remarks</dt>
                <dd className="font-medium text-slate-700">{remarks || '—'}</dd>
              </div>
            </dl>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-bold">Coming Soon / Demo Mode Only</p>
              <p className="mt-0.5">
                Live wallet fund transfers are disabled in this frontend phase. No balance has been
                debited or credited.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back &amp; Edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
