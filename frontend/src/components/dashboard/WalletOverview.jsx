import {
  Wallet,
  ArrowLeftRight,
  CheckCircle2,
  Clock,
  PlusCircle,
  ListOrdered,
  Info,
} from 'lucide-react';
import { WALLET_SUMMARY_CARDS } from '../../data/dashboardData';

const SUMMARY_ICON_MAP = {
  Wallet,
  ArrowLeftRight,
  CheckCircle2,
  Clock,
};

const TONE_STYLES = {
  blue: {
    iconBg: 'bg-blue-50 text-blue-700 ring-1 ring-blue-100',
    trendText: 'text-blue-700',
    accent: 'border-t-blue-600',
  },
  navy: {
    iconBg: 'bg-slate-100 text-[#0B1F4B] ring-1 ring-slate-200',
    trendText: 'text-slate-600',
    accent: 'border-t-[#0B1F4B]',
  },
  emerald: {
    iconBg: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100',
    trendText: 'text-emerald-700',
    accent: 'border-t-emerald-500',
  },
  amber: {
    iconBg: 'bg-amber-50 text-amber-600 ring-1 ring-amber-100',
    trendText: 'text-amber-700',
    accent: 'border-t-amber-500',
  },
};

/**
 * Wallet & Balance Overview section featuring 4 clearly labelled DEMO summary cards,
 * Add Money button, and View Transactions button.
 */
export default function WalletOverview({ onAddMoney, onViewTransactions }) {
  return (
    <section aria-labelledby="wallet-overview-heading" className="space-y-4">
      {/* Section Header + Primary Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="wallet-overview-heading"
              className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl"
            >
              Wallet & Balance Overview
            </h2>
            <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Illustrative summary metrics for frontend preview — balances shown are not real funds.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onAddMoney}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-700/20 transition-all hover:bg-blue-800 hover:shadow-md"
          >
            <PlusCircle className="h-4 w-4" />
            Add Money
          </button>
          <button
            type="button"
            onClick={onViewTransactions}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <ListOrdered className="h-4 w-4" />
            View Transactions
          </button>
        </div>
      </div>

      {/* 4 Summary Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {WALLET_SUMMARY_CARDS.map((card) => {
          const Icon = SUMMARY_ICON_MAP[card.icon] || Wallet;
          const style = TONE_STYLES[card.tone] || TONE_STYLES.blue;

          return (
            <div
              key={card.id}
              className={`rounded-2xl border border-slate-200/90 border-t-4 ${style.accent} bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  DEMO
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.title}
                </p>
                <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{card.subtitle}</p>
              </div>

              <div className="mt-3.5 border-t border-slate-100 pt-2.5">
                <span className={`text-xs font-semibold ${style.trendText}`}>
                  {card.trend}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clear Demo Disclaimer */}
      <div className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2.5 text-xs text-blue-900">
        <Info className="h-4 w-4 shrink-0 text-blue-700" />
        <span>
          <strong>DEMO Notice:</strong> Wallet balances and transaction counters displayed above
          are placeholder demo values only. Live wallet top-ups and real money transfers are not
          enabled in this frontend phase.
        </span>
      </div>
    </section>
  );
}
