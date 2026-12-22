import {
  Landmark,
  ReceiptText,
  Smartphone,
  Terminal,
  GraduationCap,
  Banknote,
  ArrowLeftRight,
  UserPlus,
  Fingerprint,
  FileSearch,
  QrCode,
  CreditCard,
  ArrowUpRight,
  BriefcaseBusiness,
  Zap,
  Flame,
  Waves,
  Wifi,
  WalletCards,
  FileText,
  CarFront,
  Building2,
  HeartPulse,
  Tv,
  Router,
  Cpu,
  MonitorSmartphone,
  School,
  FileCheck2,
  BookOpen,
  Wallet,
  Award,
  Check,
  Clock,
  ArrowRight,
} from 'lucide-react';

export const SERVICE_ICON_MAP = {
  Landmark,
  ReceiptText,
  Smartphone,
  Terminal,
  GraduationCap,
  Banknote,
  ArrowLeftRight,
  UserPlus,
  Fingerprint,
  FileSearch,
  QrCode,
  CreditCard,
  ArrowUpRight,
  BriefcaseBusiness,
  Zap,
  Flame,
  Waves,
  Wifi,
  WalletCards,
  FileText,
  CarFront,
  Building2,
  HeartPulse,
  Tv,
  Router,
  Cpu,
  MonitorSmartphone,
  School,
  FileCheck2,
  BookOpen,
  Wallet,
  Award,
};

/**
 * Reusable BE.OKPAY Service Card supporting two clean layouts:
 * - "compact" / "compact-white": Clean horizontal icon + title header with description (Banking & Recharge bands)
 * - "checklist": Elevated white card with circular navy icon badge, description, and checkmark bullets (BBPS, Micro ATM & Education bands)
 */
export default function ServiceCard({ service, variant = 'checklist', onExplore }) {
  const Icon = SERVICE_ICON_MAP[service.icon] || CreditCard;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onExplore(service);
    }
  };

  if (variant === 'compact' || variant === 'compact-white') {
    const isWhiteCard = variant === 'compact-white';

    return (
      <article
        onClick={() => onExplore(service)}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={`group flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
          isWhiteCard
            ? 'border-slate-200/70 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_rgba(30,58,138,0.1)]'
            : 'border-blue-100/80 bg-[#F4F8FE] shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:bg-white hover:shadow-[0_14px_30px_rgba(30,58,138,0.09)]'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100/80 text-blue-900 transition-colors duration-300 group-hover:bg-blue-900 group-hover:text-white">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 transition-colors group-hover:text-blue-900">
                {service.name}
              </h3>
            </div>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
            {service.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-3.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
            <Clock className="h-3 w-3" />
            {service.status}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExplore(service);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-800 transition-colors hover:text-emerald-600"
          >
            Explore Service
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </article>
    );
  }

  // Checklist Card Variant (BBPS, Micro ATM & mPOS, Education)
  return (
    <article
      onClick={() => onExplore(service)}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_18px_40px_rgba(30,58,138,0.1)] focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
    >
      <div>
        {/* Top Row: Circular Deep Navy Icon + Coming Soon Status */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-white shadow-md shadow-blue-900/20 transition-transform duration-300 group-hover:scale-105 group-hover:bg-emerald-600">
            <Icon className="h-5.5 w-5.5" />
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
            <Clock className="h-3 w-3" />
            {service.status}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="mt-5 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-900">
          {service.name}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {service.shortDescription}
        </p>

        {/* Feature Checkmark List */}
        {service.features && service.features.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-xs font-medium text-slate-600 sm:text-[13px]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer Explore Action */}
      <div className="mt-6 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onExplore(service);
          }}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#F4F8FE] px-4 py-2.5 text-xs font-semibold text-blue-900 transition-all group-hover:bg-[#1E3A8A] group-hover:text-white"
        >
          Explore Service
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
