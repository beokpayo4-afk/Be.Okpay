import { useEffect } from 'react';
import { X, AlertTriangle, Clock, ShieldCheck, Info, Check } from 'lucide-react';
import { SERVICE_ICON_MAP } from './ServiceCard';

/**
 * Service Information Modal displaying service overview, key capabilities,
 * demo required fields, and a clear notice that live payment processing is not available yet.
 */
export default function ServiceDetailModal({ service, onClose }) {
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

  const Icon = SERVICE_ICON_MAP[service.icon];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          aria-label="Close service details"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Service Header */}
        <div className="flex items-start gap-4 pr-10">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-white shadow-md shadow-blue-900/20">
            {Icon && <Icon className="h-6 w-6" />}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                {service.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200/80">
                <Clock className="h-3 w-3" />
                {service.status}
              </span>
            </div>

            <h2
              id="service-modal-title"
              className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900"
            >
              {service.name}
            </h2>
          </div>
        </div>

        {/* Full Service Description */}
        <p className="mt-4 text-sm leading-relaxed text-slate-600">{service.details}</p>

        {/* Key Highlights */}
        {service.features && service.features.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {service.features.map((feat) => (
              <span
                key={feat}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F8FE] px-2.5 py-1 text-xs font-medium text-blue-900"
              >
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                {feat}
              </span>
            ))}
          </div>
        )}

        {/* Clear Live Processing Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-amber-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="text-xs leading-relaxed sm:text-sm">
            <p className="font-bold text-amber-950">
              Live Payment Processing Not Available Yet
            </p>
            <p className="mt-1 text-amber-800">
              This service is displayed as a frontend preview only. Live payment processing will
              begin once approved payment service provider (PSP) APIs are integrated.
            </p>
          </div>
        </div>

        {/* Demo Required Information Fields */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 sm:text-sm">
              Required Information (Demo Preview)
            </h3>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
              <Info className="h-3.5 w-3.5 text-blue-700" />
              Read-only preview
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {service.demoFields.map((field) => (
              <div key={field.label} className="flex flex-col">
                <label className="mb-1.5 text-xs font-semibold text-slate-700">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  disabled
                  readOnly
                  placeholder={field.placeholder}
                  className="cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500 placeholder:text-slate-400"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Security Note & Footer Actions */}
        <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>No card details, CVV, PIN, or OTP are collected or stored.</span>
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
              disabled
              className="cursor-not-allowed rounded-xl bg-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-500"
            >
              Coming Soon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
