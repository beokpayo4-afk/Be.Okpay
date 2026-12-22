import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  Check,
  ShieldCheck,
  Lightbulb,
  Award,
  Users,
  TrendingUp,
  Scale,
  UserPlus,
  Wallet,
  Activity,
  MonitorSmartphone,
  LayoutGrid,
  Headphones,
  MapPin,
  Smile,
  ArrowRight,
  Zap,
  Wifi,
  Droplets,
  Flame,
  Smartphone,
  Tv,
} from 'lucide-react';

const MISSION_POINTS = [
  'Deliver intuitive payment tools designed for neighborhood shop owners',
  'Expand accessible digital financial services across urban and rural regions',
  'Maintain clear fee structures with zero hidden operational surprises',
  'Nurture a dependable network of retail agents and regional distributors',
  'Streamline daily utility collections and partner settlement workflows',
  'Stand as a reliable technology backbone for local commerce nationwide',
];

const VISION_POINTS = [
  'Earn lasting confidence as a dependable Indian fintech portal',
  'Bridge local retailers with modern bill payment and banking rails',
  'Bring modern financial access to emerging towns and semi-urban hubs',
  'Encourage cashless convenience across everyday household payments',
  'Open sustainable commission streams for independent entrepreneurs',
  'Raise the bar for speed, clarity, and partner support in digital payments',
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Integrity & Clarity',
    desc: 'Every policy, commission slab, and workflow is communicated openly so partners always know where they stand.',
  },
  {
    icon: Lightbulb,
    title: 'Practical Innovation',
    desc: 'We build purposeful software improvements that solve real counter-level challenges rather than adding complexity.',
  },
  {
    icon: Award,
    title: 'Service Reliability',
    desc: 'From interface responsiveness to structured support, we focus on consistent quality across every touchpoint.',
  },
  {
    icon: Users,
    title: 'Partner-Centric Focus',
    desc: 'When our retailers and distributors grow their neighborhood footfall, our entire ecosystem moves forward together.',
  },
  {
    icon: TrendingUp,
    title: 'Continuous Progress',
    desc: 'We listen to partner feedback, refine our tools regularly, and expand service coverage step by step.',
  },
  {
    icon: Scale,
    title: 'Responsible Governance',
    desc: 'Privacy-first design, transparent demo disclosures, and disciplined compliance guide every platform decision.',
  },
];

const ADVANTAGES = [
  {
    icon: UserPlus,
    title: 'Fast Digital Onboarding',
    desc: 'Guided registration flows help agents and distributors submit details and get started without paperwork delays.',
  },
  {
    icon: Wallet,
    title: 'Low-Barrier Entry',
    desc: 'Launch a multi-service digital counter using your existing shop setup with minimal upfront overhead.',
  },
  {
    icon: Activity,
    title: 'Dependable Architecture',
    desc: 'Engineered for responsive page loads, structured transaction tracking, and clear reconciliation views.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Clean Multi-Device Workspace',
    desc: 'Operate comfortably from desktop browsers, tablets, or smartphones with a consistent navy-and-white layout.',
  },
  {
    icon: LayoutGrid,
    title: 'Unified Payment Suite',
    desc: 'Manage mobile recharges, DTH, electricity, broadband, water, gas, FASTag, and upcoming banking modules in one place.',
  },
  {
    icon: Headphones,
    title: 'Responsive Partner Desk',
    desc: 'Dedicated onboarding guidance, structured FAQs, and ticket tracking designed to keep your counter moving.',
  },
];

const PLATFORM_HIGHLIGHTS = [
  { icon: Users, value: '10,000+', label: 'Partner Network Capacity' },
  { icon: Activity, value: '5,00,000+', label: 'Monthly Txn Readiness' },
  { icon: MapPin, value: '500+', label: 'Target Cities & Districts' },
  { icon: Smile, value: '99%', label: 'Uptime Architecture Goal' },
];

/**
 * Dedicated BE.OKPAY About Us Page (/about).
 * 100% original copy & BE.OKPAY design system.
 */
export default function AboutPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. Top Heading + Who We Are Split */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-emerald-600 sm:text-4xl lg:text-5xl">
            About BE.OKPAY
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Powering everyday digital payments and neighborhood fintech counters across India.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Original BE.OKPAY Ecosystem Visual Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#0B1F4B] via-[#1E3A8A] to-emerald-700 p-7 text-white shadow-xl sm:p-9">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-200">
                  <ShieldCheck className="h-4 w-4" />
                  BE.OKPAY Ecosystem
                </span>
                <span className="rounded-lg bg-white/15 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                  BBPS · UPI · RETAIL
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-extrabold leading-snug sm:text-3xl">
                One Unified Portal for Retailers, Distributors &amp; Customers
              </h2>
              <p className="mt-2.5 text-sm text-blue-100">
                Built to turn local retail shops into trusted neighborhood digital service points.
              </p>

              {/* Service Icon Chips */}
              <div className="mt-7 grid grid-cols-3 gap-3 sm:grid-cols-6">
                {[
                  { icon: Zap, label: 'Electricity' },
                  { icon: Droplets, label: 'Water' },
                  { icon: Flame, label: 'Gas' },
                  { icon: Smartphone, label: 'Mobile' },
                  { icon: Tv, label: 'DTH' },
                  { icon: Wifi, label: 'Broadband' },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <div
                      key={chip.label}
                      className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/12 p-3 text-center backdrop-blur-xs"
                    >
                      <Icon className="h-5 w-5 text-emerald-300" />
                      <span className="text-[10px] font-semibold text-white">{chip.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Who We Are Copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Who We Are</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-3xl">
              GROW YOUR DIGITAL BUSINESS WITH BE.OKPAY
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
              <p>
                BE.OKPAY is a modern digital payment portal built to simplify everyday financial
                transactions for customers, local retailers, and regional distributors. Our platform
                brings utility bill payments, mobile and DTH recharges, FASTag top-ups, and upcoming
                assisted banking modules together inside one structured workspace.
              </p>
              <p>
                We focus on helping independent store owners and emerging entrepreneurs expand their
                service offerings without complex technical hurdles. With clean dashboards, role-based
                workflows, and transparent reporting, partners can serve their local communities with
                confidence.
              </p>
              <p>
                Whether you are an individual managing household bills or a distributor building a
                regional retail network, BE.OKPAY is designed to deliver clarity, reliability, and
                scalable growth at every step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Purpose — Mission & Vision */}
      <section className="bg-[#F4F8FE] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Our Purpose</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              Mission &amp; Vision
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Mission Card */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-[#0B1F4B]">Our Mission</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                To equip local merchants and everyday users with dependable, easy-to-navigate
                digital payment tools. We aim to reduce friction in routine bill settlements,
                support partner profitability, and widen financial access across communities.
              </p>
              <ul className="mt-5 space-y-2.5">
                {MISSION_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision Card */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-[#0B1F4B]">Our Vision</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                To become a widely trusted digital financial gateway that connects neighborhoods
                with modern payment infrastructure—making fast, transparent, and secure transactions
                effortless for households and businesses alike.
              </p>
              <ul className="mt-5 space-y-2.5">
                {VISION_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What Drives Us — Core Values */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              What Drives Us
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              Our Core Values
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              The principles that shape our product design, partner relationships, and daily
              platform standards.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F4B]">{val.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{val.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Partner With Us — The BE.OKPAY Advantage */}
      <section className="bg-[#F4F8FE] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Why Partner With Us
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              The BE.OKPAY Advantage
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Practical tools built to help your retail or distribution business operate smoothly.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div key={adv.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100/80 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B1F4B]">{adv.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{adv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Platform Highlights & Bottom CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Platform Benchmarks
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              Built for Nationwide Scale
            </h2>
            <p className="mt-1.5 text-xs font-medium text-amber-700">
              Illustrative architecture &amp; growth targets (DEMO)
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {PLATFORM_HIGHLIGHTS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-3xl font-extrabold text-emerald-600">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Card */}
          <div className="mt-16 rounded-3xl border border-slate-200/80 bg-white px-6 py-12 text-center shadow-lg sm:px-12">
            <h2 className="text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">
              Ready to Grow with BE.OKPAY?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600">
              Start your journey as a BE.OKPAY retail agent or regional distributor with guided
              onboarding, clear commission views, and dedicated support.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/register/agent"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
              >
                Become a Partner
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B1F4B] px-6 py-3 text-sm font-bold text-[#0B1F4B] hover:bg-slate-50"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
