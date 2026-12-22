import { useEffect } from 'react';
import { X, Clock, AlertTriangle, ShieldCheck, CreditCard } from 'lucide-react';
import { DASHBOARD_SERVICE_ICONS } from './DashboardServiceSection';

/**
 * Frontend-only modal shown when clicking "Open Service" on any dashboard service card.
 * Clearly communicates Coming Soon status without simulating payments or collecting credentials.
 */
export default function ServicePreviewModal({ service, onClose }) {
  useEffect(() => {
    if (!service) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const Icon = DASHBOARD_SERVICE_ICONS[service.icon] || CreditCard;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dashboard-service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          aria-label="Close service preview"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        <div className="flex items-start gap-4 pr-10">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F4B] text-white shadow-md">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                {service.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                <Clock className="h-3 w-3" />
                {service.status}
              </span>
            </div>
            <h2
              id="dashboard-service-modal-title"
              className="mt-2 text-xl font-extrabold text-slate-900"
            >
              {service.name}
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">{service.description}</p>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="text-xs leading-relaxed sm:text-sm">
            <p className="font-bold text-amber-950">Service Coming Soon (Frontend Preview)</p>
            <p className="mt-1 text-amber-800">
              Live payment processing for <strong>{service.name}</strong> is not active yet. This
              service will go live once authorized payment gateway and BBPS/PSP APIs are connected.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>No financial credentials or real payments are collected here.</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
