import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Landmark,
  Zap,
  GraduationCap,
  Shield,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Activity,
} from 'lucide-react';

/**
 * Hero Section featuring the core BE.OKPAY value proposition, CTAs,
 * and an original interactive-style fintech portal illustration.
 */
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-blue-50/80 via-white to-white pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
      {/* Subtle decorative background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline, Subtitle & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-semibold text-blue-800 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              India’s Modern Digital Payment &amp; Fintech Portal
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
              Your Business.{' '}
              <span className="bg-linear-to-r from-blue-700 via-blue-600 to-emerald-600 bg-clip-text text-transparent">
                Payments Made Simpler.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              One Platform for Banking, Recharge, Bill Payments and Digital Financial Services.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-700 to-emerald-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-xl hover:shadow-blue-700/25"
              >
                Get Started
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700"
              >
                Explore Services
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-3">
              {[
                'Role-Based Portals',
                'Transparent Workflows',
                'Multi-Utility Ecosystem',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Original Fintech Illustration */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Portal Card */}
              <div className="relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xl shadow-blue-950/10 sm:p-7">
                {/* Top Mock Portal Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-blue-700 to-blue-600 text-white shadow-sm">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">BE.OKPAY Unified Portal</p>
                      <p className="text-xs text-slate-500">beokpay.com • Demo Preview</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Ready
                  </span>
                </div>

                {/* Highlight Banner Card */}
                <div className="mt-5 rounded-2xl bg-linear-to-br from-blue-900 via-blue-800 to-emerald-700 p-5 text-white shadow-inner">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-blue-200">
                        Digital Service Suite
                      </p>
                      <p className="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">
                        All Services. One Login.
                      </p>
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                      <CreditCard className="h-5 w-5 text-emerald-300" />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2.5">
                    {[
                      { label: 'Customers', value: 'Direct Pay' },
                      { label: 'Agents', value: 'Retail Hub' },
                      { label: 'Distributors', value: 'Network' },
                    ].map((tile) => (
                      <div
                        key={tile.label}
                        className="rounded-xl bg-white/10 px-3 py-2.5 backdrop-blur-sm"
                      >
                        <p className="text-[11px] font-medium text-blue-100">{tile.label}</p>
                        <p className="mt-0.5 text-xs font-bold text-white">{tile.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Service Category Grid */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    {
                      icon: Landmark,
                      name: 'Banking Services',
                      tag: 'Cards & Payouts',
                      color: 'bg-blue-50 text-blue-700',
                    },
                    {
                      icon: Zap,
                      name: 'Utility & Recharge',
                      tag: 'Electricity, DTH, FASTag',
                      color: 'bg-emerald-50 text-emerald-700',
                    },
                    {
                      icon: Shield,
                      name: 'Insurance',
                      tag: 'Policy Premiums',
                      color: 'bg-blue-50 text-blue-700',
                    },
                    {
                      icon: GraduationCap,
                      name: 'Education Fees',
                      tag: 'Schools & Colleges',
                      color: 'bg-emerald-50 text-emerald-700',
                    },
                  ].map((service) => {
                    const Icon = service.icon;
                    return (
                      <div
                        key={service.name}
                        className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${service.color}`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {service.name}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">{service.tag}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Status Strip */}
                <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Smartphone className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">Mobile, Tablet &amp; Desktop Responsive</span>
                  </div>
                  <span className="font-semibold text-emerald-600">UI Preview</span>
                </div>
              </div>

              {/* Floating Security Badge */}
              <div className="animate-float-slow absolute -left-3 -top-5 hidden items-center gap-2.5 rounded-2xl border border-emerald-200 bg-white px-4 py-2.5 shadow-lg shadow-slate-900/10 sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <ShieldCheck className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Privacy-First Design</p>
                  <p className="text-[11px] text-slate-500">Zero sensitive data stored</p>
                </div>
              </div>

              {/* Floating Partner Badge */}
              <div className="animate-float-delayed absolute -bottom-5 -right-2 hidden items-center gap-2.5 rounded-2xl border border-blue-200 bg-white px-4 py-2.5 shadow-lg shadow-slate-900/10 sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                  <Zap className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Agent &amp; Distributor Ready</p>
                  <p className="text-[11px] text-slate-500">Unified partner network</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
