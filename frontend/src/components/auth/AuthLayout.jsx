import { ShieldCheck, CheckCircle2, Lock, Landmark, Zap } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

/**
 * Shared split-panel fintech layout for Login, Registration, and Forgot Password pages.
 * Provides a decorative blue-emerald fintech brand sidebar and responsive form container.
 */
export default function AuthLayout({
  badge = 'BE.OKPAY Portal Access',
  sideTitle = 'One Secure Platform for Digital Financial Services',
  sideSubtitle = 'Access Banking, BBPS Bill Payments, Recharges, Micro ATM, and Education services through a role-based BE.OKPAY portal.',
  highlights = [
    'Role-based access for Customers, Agents, Distributors & Admins',
    'Privacy-first UI — passwords and OTPs are never saved in browser storage',
    'Structured KYC & verification workflows for retail and business partners',
  ],
  maxWidth = 'max-w-6xl',
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-blue-50/70 via-slate-50/70 to-white py-10 sm:py-14 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl"
      />

      <div className={`relative mx-auto ${maxWidth} px-4 sm:px-6 lg:px-8`}>
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-blue-950/5 lg:grid-cols-12">
          {/* Left Decorative Fintech Brand Panel */}
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#0B2A6B] via-[#1E3A8A] to-emerald-800 p-9 text-white lg:col-span-5 lg:flex">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-emerald-400/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-sky-400/15 blur-2xl"
            />

            <div className="relative z-10">
              <BrandLogo variant="dark" />

              <span className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-white/15">
                <Lock className="h-3.5 w-3.5" />
                {badge}
              </span>

              <h2 className="mt-5 text-2xl font-extrabold leading-snug tracking-tight text-white">
                {sideTitle}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-blue-100/90">{sideSubtitle}</p>

              <ul className="mt-7 space-y-3.5">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-blue-50">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Mini Decorative Fintech Card */}
            <div className="relative z-10 mt-10 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-blue-100">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-300" />
                  Frontend UI Preview
                </span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] text-emerald-200">
                  beokpay.com
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
                  <Landmark className="h-4 w-4 text-emerald-300" />
                  <span className="text-[11px] font-medium text-white">Banking &amp; AEPS</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
                  <Zap className="h-4 w-4 text-emerald-300" />
                  <span className="text-[11px] font-medium text-white">BBPS &amp; Utility</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Form Container */}
          <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
