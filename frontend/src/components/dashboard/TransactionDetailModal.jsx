import { useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  XCircle,
  Download,
  ReceiptText,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { DEMO_CUSTOMER_PROFILE } from '../../data/dashboardData';

const STATUS_STYLE_MAP = {
  Success: {
    pill: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
    icon: CheckCircle2,
  },
  Pending: {
    pill: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
    icon: Clock,
  },
  Failed: {
    pill: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
    icon: XCircle,
  },
};

/**
 * Transaction Detail Modal showing reference, service, amount, date/time,
 * status, payment method label, and a clearly labelled DEMO receipt preview.
 */
export default function TransactionDetailModal({ transaction, onClose, onDownloadReceipt }) {
  useEffect(() => {
    if (!transaction) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [transaction, onClose]);

  if (!transaction) return null;

  const statusMeta = STATUS_STYLE_MAP[transaction.status] || STATUS_STYLE_MAP.Pending;
  const StatusIcon = statusMeta.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="transaction-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          aria-label="Close transaction details"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-3.5 pr-10">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F4B] text-white shadow-md">
            <ReceiptText className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">
                DEMO TRANSACTION
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusMeta.pill}`}
              >
                <StatusIcon className="h-3.5 w-3.5" />
                {transaction.status}
              </span>
            </div>
            <h2
              id="transaction-modal-title"
              className="mt-1.5 text-xl font-extrabold text-slate-900"
            >
              Transaction Details
            </h2>
          </div>
        </div>

        {/* Core Metadata Grid */}
        <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Transaction Reference
            </p>
            <p className="mt-0.5 font-mono text-xs font-bold text-slate-900">
              {transaction.reference}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Transaction ID
            </p>
            <p className="mt-0.5 font-mono text-xs font-bold text-slate-900">
              {transaction.id}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Service Name
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">{transaction.service}</p>
            <p className="text-xs text-slate-500">{transaction.provider}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Amount (DEMO)
            </p>
            <p className="mt-0.5 text-lg font-extrabold text-blue-800">{transaction.amount}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Date & Time
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-800">
              {transaction.date} · {transaction.time}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Payment Method
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-800">
              {transaction.paymentMethod}
            </p>
          </div>
        </div>

        {/* Branded DEMO Receipt Preview */}
        <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <p className="text-sm font-extrabold tracking-tight text-[#0B1F4B]">
                BE.<span className="text-emerald-600">OK</span>
                <span className="text-blue-700">PAY</span> RECEIPT PREVIEW
              </p>
              <p className="text-[11px] text-slate-500">
                Sample UI Receipt — Not a Valid Financial Tax/Payment Slip
              </p>
            </div>
            <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] font-bold uppercase text-slate-600">
              DEMO ONLY
            </span>
          </div>

          <div className="mt-3 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Customer Name</span>
              <span className="font-semibold text-slate-800">
                {DEMO_CUSTOMER_PROFILE.name} (Demo)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Category</span>
              <span className="font-semibold text-slate-800">{transaction.category}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Payment Status</span>
              <span className="font-semibold text-slate-800">{transaction.status}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Remarks</span>
              <span className="font-medium text-slate-700">{transaction.customerNote}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-sm">
              <span className="font-bold text-slate-900">Total Sample Amount</span>
              <span className="font-extrabold text-slate-900">{transaction.amount}</span>
            </div>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>
            This is a placeholder DEMO transaction record for frontend demonstration only and does
            not represent a real bank or wallet debit.
          </span>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>BE.OKPAY Frontend Preview</span>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onDownloadReceipt(transaction)}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-800"
            >
              <Download className="h-4 w-4" />
              Download Demo Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
