import { Link } from 'react-router-dom';
import {
  Landmark,
  Zap,
  Shield,
  GraduationCap,
  ArrowRight,
  Check,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { MAIN_SERVICES } from '../../data/homeData';

const SERVICE_ICONS = {
  banking: Landmark,
  utility: Zap,
  insurance: Shield,
  education: GraduationCap,
};

/**
 * Four core BE.OKPAY service pillar cards: Banking, Utility, Insurance, Education.
 */
export default function ServicesSection() {
  return (
    <section id="services" className="bg-slate-50/70 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Core Services"
          title="Financial & Utility Services Built for Everyday Needs"
          subtitle="Explore our four primary service pillars designed for individual customers, retail agents, and business distributors."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MAIN_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Landmark;
            const isEmerald = service.accent === 'emerald';

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/5"
              >
                <div>
                  <div
                    className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                      isEmerald
                        ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70'
                        : 'bg-blue-50 text-blue-700 ring-1 ring-blue-200/70'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">{service.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <Check
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isEmerald ? 'text-emerald-600' : 'text-blue-600'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to={service.to}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                      isEmerald
                        ? 'text-emerald-700 hover:text-emerald-800'
                        : 'text-blue-700 hover:text-blue-800'
                    }`}
                  >
                    Know More
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
