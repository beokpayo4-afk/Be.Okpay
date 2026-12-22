import { UserPlus, LayoutGrid, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { HOW_IT_WORKS_STEPS } from '../../data/homeData';

const STEP_ICONS = [UserPlus, LayoutGrid, CheckCircle2];

/**
 * Three-step visual workflow explaining how customers and partners use BE.OKPAY.
 */
export default function HowItWorksSection() {
  return (
    <section className="bg-slate-50/80 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Get Started in Three Simple Steps"
          subtitle="A streamlined journey from account setup to everyday digital payment management."
        />

        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-0.5 bg-linear-to-r from-blue-300 via-emerald-400 to-blue-300 md:block"
          />

          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] || CheckCircle2;
            const isMiddle = idx === 1;

            return (
              <div
                key={item.step}
                className="relative flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-blue-700 to-emerald-600 text-white shadow-md shadow-blue-700/20">
                  <Icon className="h-7 w-7" />
                  <span
                    className={`absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ring-2 ring-white ${
                      isMiddle ? 'bg-emerald-500 text-white' : 'bg-blue-900 text-white'
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
