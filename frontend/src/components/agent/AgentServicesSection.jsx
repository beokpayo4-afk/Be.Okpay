import { useState, useEffect } from 'react';
import {
  Smartphone,
  Tv,
  Zap,
  Wifi,
  Droplets,
  Flame,
  CarFront,
  ArrowLeftRight,
  Fingerprint,
  CreditCard,
  ArrowUpRight,
  ArrowRight,
  Clock,
  AlertTriangle,
  ShieldCheck,
  X,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import {
  AGENT_RECHARGE_SERVICES,
  AGENT_BANKING_SERVICES,
} from '../../data/agentDashboardData';

const SERVICE_ICONS = {
  Smartphone,
  Tv,
  Zap,
  Wifi,
  Droplets,
  Flame,
  CarFront,
  ArrowLeftRight,
  Fingerprint,
  CreditCard,
  ArrowUpRight,
};

/**
 * Interactive Recharge & Bill Payment Form + Validation + Review Screen Modal.
 * Strictly frontend-only: validates fields, previews the Review Screen,
 * and shows a clear Demo / Coming Soon notice without submitting real payments.
 */
export function RechargeServiceModal({ service, onClose }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState('form'); // 'form' | 'review'

  useEffect(() => {
    setValues({});
    setErrors({});
    setStep('form');
  }, [service]);

  useEffect(() => {
    if (!service) return undefined;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [service, onClose]);

  if (!service) return null;

  const Icon = SERVICE_ICONS[service.icon] || Zap;

  const handleFieldChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleProceedToReview = (e) => {
    e.preventDefault();
    const nextErrors = {};

    for (const field of service.fields) {
      const raw = (values[field.name] ?? '').toString().trim();
      if (field.required && !raw) {
        nextErrors[field.name] = `${field.label} is required.`;
        continue;
      }
      if (field.validation === 'mobile' && !/^[6-9]\d{9}$/.test(raw)) {
        nextErrors[field.name] = 'Enter a valid 10-digit Indian mobile number.';
        continue;
      }
      if (field.minLength && raw.length < field.minLength) {
        nextErrors[field.name] = `${field.label} must be at least ${field.minLength} characters.`;
        continue;
      }
      if (field.type === 'number') {
        const num = Number(raw);
        if (Number.isNaN(num) || (field.min && num < field.min) || (field.max && num > field.max)) {
          nextErrors[field.name] = `Enter an amount between ₹${field.min} and ₹${field.max}.`;
        }
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStep('review');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="agent-service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
          aria-label="Close service form"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-start gap-3.5 pr-10">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-200">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
              <Clock className="h-3 w-3" />
              {service.status}
            </span>
            <h2 id="agent-service-modal-title" className="mt-1.5 text-xl font-extrabold text-slate-900">
              {service.name}
            </h2>
            <p className="text-xs text-slate-500">{service.description}</p>
          </div>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleProceedToReview} noValidate className="mt-5 space-y-4">
            {service.fields.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={`agent-svc-${field.name}`}
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  {field.label}
                  {field.required && <span className="ml-0.5 text-rose-500">*</span>}
                </label>

                {field.type === 'select' ? (
                  <select
                    id={`agent-svc-${field.name}`}
                    value={values[field.name] || ''}
                    onChange={(e) => handleFieldChange(field.name, e.target.value)}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                      errors[field.name]
                        ? 'border-rose-400 focus:ring-rose-500/20'
                        : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/15'
                    }`}
                  >
                    <option value="">Select {field.label}</option>
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`agent-svc-${field.name}`}
                    type={field.type}
                    value={values[field.name] || ''}
                    maxLength={field.maxLength}
                    placeholder={field.placeholder}
                    onChange={(e) =>
                      handleFieldChange(
                        field.name,
                        field.type === 'tel' ? e.target.value.replace(/\D/g, '') : e.target.value
                      )
                    }
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors[field.name]
                        ? 'border-rose-400 focus:ring-rose-500/20'
                        : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/15'
                    }`}
                  />
                )}

                {errors[field.name] && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors[field.name]}</span>
                  </p>
                )}
              </div>
            ))}

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
              >
                Review Details
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Review Summary (Frontend Preview)
              </p>

              <dl className="mt-3 divide-y divide-slate-200/70 text-sm">
                <div className="flex justify-between py-2">
                  <dt className="text-slate-500">Service</dt>
                  <dd className="font-bold text-slate-900">{service.name}</dd>
                </div>
                {service.fields.map((field) => (
                  <div key={field.name} className="flex justify-between py-2">
                    <dt className="text-slate-500">{field.label}</dt>
                    <dd className="font-semibold text-slate-900">
                      {field.name === 'amount' ? `₹${values[field.name]}` : values[field.name]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600" />
              <div>
                <p className="font-bold text-amber-950">Demo / Coming Soon Notice</p>
                <p className="mt-1">
                  Live recharge and bill payment processing is not connected yet. No real
                  transaction has been submitted and your wallet balance has not been debited.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setStep('form')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Edit Details
              </button>
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-xl bg-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-500"
              >
                Coming Soon
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Banking Coming Soon info modal — never collects PIN, CVV, OTP, or card credentials.
 */
function BankingComingSoonModal({ service, onClose }) {
  if (!service) return null;
  const Icon = SERVICE_ICONS[service.icon] || CreditCard;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white">
          <Icon className="h-6 w-6" />
        </div>

        <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
          <Clock className="h-3 w-3" />
          Coming Soon
        </span>

        <h3 className="mt-2 text-xl font-extrabold text-slate-900">{service.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs text-emerald-950">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <span>{service.note}</span>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders Recharge & Bill Payment cards and Banking Services cards inside the Agent Dashboard.
 */
export default function AgentServicesSection({
  searchQuery = '',
  filterGroup = 'all', // 'all' | 'recharge' | 'banking'
  onOpenRechargeService,
}) {
  const [selectedBanking, setSelectedBanking] = useState(null);
  const q = searchQuery.trim().toLowerCase();

  const rechargeItems = AGENT_RECHARGE_SERVICES.filter(
    (s) => !q || s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
  );
  const bankingItems = AGENT_BANKING_SERVICES.filter(
    (s) => !q || s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-8">
      {(filterGroup === 'all' || filterGroup === 'recharge') && (
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Recharge &amp; Bill Payment
              </h2>
              <p className="text-xs text-slate-500">
                Click any service to open its validated form &amp; review screen (Demo / Coming Soon).
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              {rechargeItems.length} Services
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rechargeItems.map((service) => {
              const Icon = SERVICE_ICONS[service.icon] || Zap;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onOpenRechargeService(service)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
                        Demo
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-slate-900 group-hover:text-blue-700">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      {service.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                    Open Form
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {(filterGroup === 'all' || filterGroup === 'banking') && (
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Banking Services
              </h2>
              <p className="text-xs text-slate-500">
                Assisted banking rails — marked Coming Soon pending approved PSP API integration.
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {bankingItems.length} Services
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bankingItems.map((service) => {
              const Icon = SERVICE_ICONS[service.icon] || CreditCard;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedBanking(service)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A] transition-colors group-hover:bg-[#1E3A8A] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
                        <Clock className="h-2.5 w-2.5" />
                        Coming Soon
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-slate-900 group-hover:text-blue-700">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      {service.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-600 group-hover:text-blue-700">
                    View Info
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <BankingComingSoonModal
        service={selectedBanking}
        onClose={() => setSelectedBanking(null)}
      />
    </div>
  );
}
