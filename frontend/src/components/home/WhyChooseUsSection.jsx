import {
  ShieldCheck,
  UserCheck,
  Zap,
  ReceiptText,
  Network,
  Headphones,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { WHY_CHOOSE_FEATURES } from '../../data/homeData';

const FEATURE_ICONS = {
  secure: ShieldCheck,
  onboarding: UserCheck,
  fast: Zap,
  transparent: ReceiptText,
  network: Network,
  support: Headphones,
};

/**
 * Six-card Why Choose Us section highlighting BE.OKPAY platform strengths.
 */
export default function WhyChooseUsSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Engineered for Speed, Clarity & Trust"
          subtitle="Every part of the BE.OKPAY portal is crafted to help individuals and partners transact with confidence."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.id] || ShieldCheck;
            const useEmerald = index % 2 === 1;

            return (
              <div
                key={feature.id}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    useEmerald
                      ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white'
                      : 'bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white'
                  }`}
                >
                  <Icon className="h-5.5 w-5.5" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
