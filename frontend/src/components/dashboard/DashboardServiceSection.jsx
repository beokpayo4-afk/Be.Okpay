import {
  CreditCard,
  ArrowUpRight,
  WalletCards,
  Send,
  Building2,
  Zap,
  Smartphone,
  Tv,
  Wifi,
  Droplets,
  Flame,
  Car,
  PhoneCall,
  School,
  BookOpen,
  GraduationCap,
  FileCheck2,
  Award,
  Clock,
  ChevronRight,
} from 'lucide-react';

export const DASHBOARD_SERVICE_ICONS = {
  CreditCard,
  ArrowUpRight,
  WalletCards,
  Send,
  Building2,
  Zap,
  Smartphone,
  Tv,
  Wifi,
  Droplets,
  Flame,
  Car,
  PhoneCall,
  School,
  BookOpen,
  GraduationCap,
  FileCheck2,
  Award,
};

/**
 * Reusable dashboard service category section.
 * Displays 4 columns on desktop where space permits, 2 on tablet, and 1 on mobile.
 */
export default function DashboardServiceSection({
  id,
  title,
  subtitle,
  services,
  accentColor = 'blue',
  onOpenService,
}) {
  const iconToneMap = {
    blue: 'bg-blue-50 text-blue-700 ring-1 ring-blue-100 group-hover:bg-blue-700 group-hover:text-white',
    emerald:
      'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    navy: 'bg-slate-100 text-[#0B1F4B] ring-1 ring-slate-200 group-hover:bg-[#0B1F4B] group-hover:text-white',
  };

  const iconClasses = iconToneMap[accentColor] || iconToneMap.blue;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id={`${id}-heading`}
            className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{subtitle}</p>
          )}
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {services.length} {services.length === 1 ? 'Service' : 'Services'}
        </span>
      </div>

      {services.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          No services match your current search filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = DASHBOARD_SERVICE_ICONS[service.icon] || CreditCard;

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-200 ${iconClasses}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
                      <Clock className="h-3 w-3" />
                      {service.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-blue-800">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenService(service)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-50 px-3.5 py-2.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-700 hover:text-white"
                  >
                    Open Service
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
