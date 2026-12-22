import { Info } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { DEMO_STATISTICS } from '../../data/homeData';

/**
 * Statistics counter banner using clearly labeled demo placeholder figures.
 */
export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-blue-950 via-blue-900 to-emerald-900 py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Platform Snapshot (Demo Data)"
          title="Designed to Scale Nationwide"
          subtitle="Illustrative platform benchmarks shown below are placeholder demo targets for frontend preview purposes."
          theme="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_STATISTICS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="inline-block rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                {stat.note}
              </span>
              <p className="mt-3 text-4xl font-extrabold tracking-tight text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-blue-100">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-blue-200/90">
          <Info className="h-4 w-4 shrink-0 text-emerald-300" />
          <span>
            Disclaimer: All figures shown above are placeholder demo values and do not represent
            live company volume or historical transaction achievements.
          </span>
        </div>
      </div>
    </section>
  );
}
