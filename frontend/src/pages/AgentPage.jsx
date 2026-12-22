import { Link } from 'react-router-dom';
import {
  Store,
  Receipt,
  Smartphone,
  Tv,
  Car,
  ClipboardCheck,
  BadgeCheck,
  Rocket,
  PackageX,
  Coins,
  Route,
  Handshake,
  Footprints,
  FileSpreadsheet,
  Building2,
  Stethoscope,
  Plane,
  Users,
  ArrowRight,
  Info,
} from 'lucide-react';

const STEPS = [
  {
    icon: Store,
    title: 'Share Your Shop Details',
    desc: 'Tell us about your outlet, its location, and the services you would like to offer from your counter.',
  },
  {
    icon: ClipboardCheck,
    title: 'Complete Document Review',
    desc: 'Upload identity and address proofs through the registration form. Our desk checks each file carefully.',
  },
  {
    icon: Rocket,
    title: 'Open Your Counter Dashboard',
    desc: 'Once approved, sign in to your agent workspace and start processing bills, recharges, and reloads.',
  },
];

const BENEFITS = [
  {
    icon: PackageX,
    title: 'No Stock Commitment',
    desc: 'Serve customers without buying inventory or locking capital. Your counter runs on digital services alone.',
  },
  {
    icon: Coins,
    title: 'Commission on Completed Bills',
    desc: 'Every successfully processed utility bill or recharge adds to your earnings, shown clearly in your ledger.',
  },
  {
    icon: Route,
    title: 'Simple Counter Workflow',
    desc: 'Pick a service, enter the customer reference, review the summary, and confirm. Most jobs take under a minute.',
  },
  {
    icon: Handshake,
    title: 'Regional Distributor Backing',
    desc: 'Your nearest distributor helps with fund allocation, escalations, and day-to-day questions.',
  },
  {
    icon: Footprints,
    title: 'Repeat Footfall for Your Shop',
    desc: 'Customers who pay bills at your store often return for recharges, FASTag reloads, and other services.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Readable Commission Statements',
    desc: 'Daily and monthly reports show volumes, commissions, and service-wise splits without spreadsheet work.',
  },
];

const ELIGIBLE_BUSINESSES = [
  { icon: Store, label: 'Kirana & general stores' },
  { icon: Smartphone, label: 'Mobile & electronics shops' },
  { icon: Building2, label: 'Stationery & cyber cafés' },
  { icon: Stethoscope, label: 'Medical & pharmacy outlets' },
  { icon: Plane, label: 'Travel & ticketing desks' },
  { icon: Users, label: 'Community service centres' },
];

/**
 * Dedicated BE.OKPAY Agent Program Page (/agent).
 * Original copy tailored for retail counter partners. Stats are clearly labelled DEMO.
 */
export default function AgentPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. Hero */}
      <section className="bg-[#F4F8FE]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
              <Store className="h-3.5 w-3.5" />
              Retail Agent Program
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl lg:text-5xl">
              Turn Your Counter Into a BE.OKPAY Service Point
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Offer bill payments, mobile top-ups, and FASTag reloads to the neighbours who visit
              your shop every day. Our agent workspace is built for busy counters that need speed,
              clarity, and dependable settlements.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/register/agent"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-800"
              >
                Start Your Application
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0B1F4B] bg-white px-6 py-3 text-sm font-bold text-[#0B1F4B] hover:bg-slate-50"
              >
                Browse Available Services
              </Link>
            </div>
          </div>

          {/* Demo Counter Snapshot Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-linear-to-br from-[#0B1F4B] via-[#1E3A8A] to-emerald-700 p-7 text-white shadow-xl sm:p-9">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                  Sample Counter Snapshot
                </p>
                <span className="rounded-md bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-200 ring-1 ring-amber-300/30">
                  DEMO
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { label: 'Bill Collections Today', value: '₹ 18,240' },
                  { label: 'Recharges Completed', value: '42' },
                  { label: 'Commission Earned', value: '₹ 386' },
                  { label: 'FASTag Reloads', value: '9' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur-xs">
                    <p className="text-[11px] font-semibold text-blue-100">{item.label}</p>
                    <p className="mt-1 text-xl font-extrabold text-white">{item.value}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 flex items-start gap-2 text-[11px] text-blue-100">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                Illustrative figures only. Your actual numbers depend on your location and volume.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How to Start */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Getting Started</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              Three Steps to Open Your Counter
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs"
                >
                  <span className="absolute right-6 top-6 text-3xl font-extrabold text-slate-100">
                    0{idx + 1}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[#0B1F4B]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Benefits */}
      <section className="bg-[#F4F8FE] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Why Retailers Join</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              Earn More From the Counter You Already Run
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#0B1F4B]">{b.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Who Can Apply */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Who Can Apply</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              Built for Neighbourhood Businesses
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              If your shop already sees daily walk-in customers, you are a strong fit. We welcome
              established retailers, service outlets, and community operators who want a reliable
              digital counter without changing how they run their business.
            </p>
            <Link
              to="/register/agent"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              Check Eligibility &amp; Apply
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ELIGIBLE_BUSINESSES.map((biz) => {
              const Icon = biz.icon;
              return (
                <div
                  key={biz.label}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{biz.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Program Snapshot (DEMO) */}
      <section className="bg-[#0B1F4B] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <h2 className="text-2xl font-extrabold">Program Snapshot</h2>
            <span className="rounded-md bg-amber-400/20 px-2.5 py-1 text-[10px] font-bold uppercase text-amber-200 ring-1 ring-amber-300/30">
              Illustrative targets (DEMO)
            </span>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              { icon: Users, value: '2,500+', label: 'Retail counters targeted' },
              { icon: Car, value: '18', label: 'States in rollout plan' },
              { icon: BadgeCheck, value: '24 hrs', label: 'Document review goal' },
              { icon: Receipt, value: '4.8 / 5', label: 'Sample counter rating' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-emerald-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-3xl font-extrabold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold text-blue-200">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Closing CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white px-6 py-12 text-center shadow-lg sm:px-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <Tv className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">
              Open the Counter Your Neighbourhood Already Trusts
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600">
              Submit your agent application and our onboarding desk will walk you through the
              remaining steps, from verification to your first completed service.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/register/agent"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-800"
              >
                Apply as an Agent
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0B1F4B] px-6 py-3 text-sm font-bold text-[#0B1F4B] hover:bg-slate-50"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
