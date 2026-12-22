import { Link } from 'react-router-dom';
import { Store, Building, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { PARTNER_PROGRAMS } from '../../data/homeData';

/**
 * Agent and Distributor partner program cards with role-specific highlights and CTAs.
 */
export default function PartnerSection() {
  const { agent, distributor } = PARTNER_PROGRAMS;

  return (
    <section className="bg-slate-50/80 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Partner With BE.OKPAY"
          title="Grow Your Fintech Business as an Agent or Distributor"
          subtitle="Join our structured partner network to offer digital payment services, track transactions, and build recurring business value."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Agent Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-blue-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5 sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
                  {agent.badge}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-md shadow-blue-700/20">
                  <Store className="h-6 w-6" />
                </div>
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-slate-900">{agent.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{agent.subtitle}</p>

              <ul className="mt-6 space-y-3.5 border-t border-slate-100 pt-6">
                {agent.features.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-800">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={agent.ctaTo}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition-all hover:bg-blue-800"
              >
                {agent.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={agent.secondaryTo}
                className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                Register Now
              </Link>
            </div>
          </div>

          {/* Distributor Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-emerald-200/80 bg-linear-to-br from-blue-950 via-blue-900 to-emerald-950 p-8 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                  {distributor.badge}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-md shadow-emerald-500/25">
                  <Building className="h-6 w-6" />
                </div>
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-white">{distributor.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-blue-100/90">
                {distributor.subtitle}
              </p>

              <ul className="mt-6 space-y-3.5 border-t border-white/15 pt-6">
                {distributor.features.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-white">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={distributor.ctaTo}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-500/25 transition-all hover:bg-emerald-400"
              >
                {distributor.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={distributor.secondaryTo}
                className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
