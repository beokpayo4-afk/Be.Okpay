import { Link } from 'react-router-dom';
import {
  Megaphone,
  TrendingUp,
  BarChart3,
  Users,
  Wallet,
  ShieldCheck,
  Headphones,
  Store,
  Landmark,
  Zap,
  Smartphone,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Network,
  PieChart,
  Layers,
} from 'lucide-react';

const DISTRIBUTOR_BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Earn From Your Sub-Partners',
    description:
      'Receive structured commissions on every eligible transaction made across your onboarded retailer network.',
  },
  {
    icon: BarChart3,
    title: 'Monthly Commission Reports',
    description:
      'Transparent earnings with real-time visibility and organized monthly summaries for every transaction.',
  },
  {
    icon: Users,
    title: 'Unlimited Partner Onboarding',
    description:
      'Expand your regional distribution network with no cap on the number of retailers and agents you onboard.',
  },
  {
    icon: Wallet,
    title: 'Multiple Revenue Streams',
    description:
      'Earn across Banking, AEPS, money transfer, BBPS bill payments, recharges, and education services.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Reliable Platform',
    description:
      'Privacy-first fintech architecture engineered for dependable, high-frequency daily retail operations.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support Team',
    description:
      'Priority partner assistance and guided onboarding support to help you grow and manage your business.',
  },
];

const WHY_PARTNER_POINTS = [
  'Higher payout potential than standard retail accounts',
  'Full control over sub-partner onboarding and activation',
  'Transparent commission mapping and margin visibility',
  'Real-time transaction analytics and settlement tracking',
  'Scalable nationwide expansion across urban & rural markets',
];

/**
 * Dedicated BE.OKPAY Distributor Page (/distributor)
 * Structured with centered hero, two-column intro, alternating partner value section,
 * 6-card benefits grid, and bottom CTA banner using original BE.OKPAY visuals.
 */
export default function DistributorPage() {
  return (
    <div className="bg-white">
      {/* Top Centered Hero Header */}
      <section className="bg-white pb-10 pt-12 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-emerald-600 sm:text-4xl lg:text-[2.75rem]">
            Become a BE.OKPAY Distributor
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Build your own network of retailers and agents, earn competitive commissions, and grow
            with India&apos;s modern digital fintech infrastructure.
          </p>
        </div>
      </section>

      {/* Section 1: Two-Column Intro + Original Distributor Ecosystem Visual */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A]">
                <Megaphone className="h-5.5 w-5.5" />
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Become a BE.OKPAY Distributor Today
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                As a Distributor, you gain authority to onboard multiple retailers and agents under
                your network, monitor their performance, and earn recurring income from their daily
                transactions.
              </p>

              <p className="mt-4 text-xs leading-relaxed text-slate-500 sm:text-sm">
                You are not just providing payment services — you are creating your own fintech
                distribution ecosystem with BE.OKPAY as your technology backbone.
              </p>

              <div className="mt-7">
                <Link
                  to="/register/distributor"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:bg-sky-600"
                >
                  Apply as Distributor
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Original Fintech Network Illustration Card */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-linear-to-br from-sky-50 via-blue-50/70 to-emerald-50 p-6 shadow-xl shadow-blue-950/5 sm:p-8">
                {/* Top Network Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 p-4 shadow-sm ring-1 ring-slate-200/70">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E3A8A] text-white">
                      <Network className="h-5.5 w-5.5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        BE.OKPAY Distributor Network Hub
                      </p>
                      <p className="text-xs text-slate-500">
                        Multi-Retailer Management &amp; Commission Engine (Demo UI)
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Partner Ready
                  </span>
                </div>

                {/* Connected Retailer Nodes */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    {
                      icon: Store,
                      title: 'Retailer Outlets',
                      subtitle: 'Onboard & activate local agents',
                      badge: 'Unlimited',
                    },
                    {
                      icon: PieChart,
                      title: 'Commission Engine',
                      subtitle: 'Automated margin tracking',
                      badge: 'Transparent',
                    },
                    {
                      icon: Layers,
                      title: 'Unified Services',
                      subtitle: 'Banking, BBPS & Recharges',
                      badge: '29+ Services',
                    },
                  ].map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.title}
                        className="rounded-2xl bg-white/95 p-4 shadow-xs ring-1 ring-slate-200/60"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-[#1E3A8A]">
                            {node.badge}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-bold text-slate-900">{node.title}</p>
                        <p className="mt-1 text-xs text-slate-500">{node.subtitle}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Service Ecosystem Strip */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-linear-to-r from-[#1E3A8A] to-emerald-600 px-5 py-3.5 text-white shadow-sm">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                    Ecosystem Services
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <Landmark className="h-3.5 w-3.5 text-emerald-300" /> Banking
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Zap className="h-3.5 w-3.5 text-emerald-300" /> BBPS
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Smartphone className="h-3.5 w-3.5 text-emerald-300" /> Recharge
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GraduationCap className="h-3.5 w-3.5 text-emerald-300" /> Education
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Alternating Two-Column — Why Partner With BE.OKPAY? */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Original Partner Control Preview Card */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="rounded-3xl border border-slate-200/80 bg-[#F4F8FE] p-6 shadow-md shadow-blue-950/5 sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                      Distributor Control Panel
                    </p>
                    <p className="mt-0.5 text-base font-extrabold text-slate-900">
                      Partner &amp; Margin Overview (Demo)
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    Real-Time
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    {
                      title: 'Retailer Onboarding Workflow',
                      desc: 'Approve & activate new retail agents in your territory',
                      tag: 'Control',
                    },
                    {
                      title: 'Commission & Margin Mapping',
                      desc: 'Structured slabs across Banking, BBPS & Recharge categories',
                      tag: 'Transparent',
                    },
                    {
                      title: 'Network Performance Analytics',
                      desc: 'Monitor active outlets, volume trends & monthly reports',
                      tag: 'Insights',
                    },
                  ].map((row) => (
                    <div
                      key={row.title}
                      className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-slate-200/60"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                        <div>
                          <p className="text-sm font-bold text-slate-900">{row.title}</p>
                          <p className="mt-0.5 text-xs text-slate-500">{row.desc}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#1E3A8A]">
                        {row.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Copy Column */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-emerald-600 sm:text-3xl">
                Why Partner With BE.OKPAY?
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                BE.OKPAY empowers distributors with high-performance tools and infrastructure:
                multi-layer partner control, margin visibility, commission mapping, real-time
                analytics, and nationwide expansion capabilities.
              </p>

              <ul className="mt-6 space-y-3">
                {WHY_PARTNER_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-800" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 6-Card Distributor Benefits Grid */}
      <section className="bg-[#FAFBFD] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E3A8A]">
              BE.OKPAY Distributor Benefits
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Turn your fintech network into a profitable business engine
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DISTRIBUTOR_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="group rounded-2xl border border-slate-200/70 bg-white p-7 text-center shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_16px_36px_rgba(14,165,233,0.1)]"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 text-white shadow-md shadow-sky-500/25 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5.5 w-5.5" />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-slate-900">{benefit.title}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Centered Elevated CTA Card */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white px-6 py-12 text-center shadow-[0_12px_40px_rgba(15,23,42,0.06)] sm:px-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Build Your Fintech Business Empire
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Become a Distributor, recruit retailers, build a network, and grow your recurring
              income with BE.OKPAY&apos;s trusted fintech platform.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to="/register/distributor"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:bg-sky-600"
              >
                Become Distributor
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#1E3A8A]/40 bg-white px-7 py-3 text-sm font-semibold text-[#1E3A8A] transition-all hover:-translate-y-0.5 hover:border-[#1E3A8A] hover:bg-blue-50"
              >
                Talk to Business Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
