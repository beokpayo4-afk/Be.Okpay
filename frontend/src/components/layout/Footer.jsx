import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck, Globe } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICE_LINKS,
  FOOTER_POLICY_LINKS,
} from '../../data/homeData';

/**
 * Full-featured fintech footer with company information, quick links,
 * services, contact details, and policy links.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Company Information */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              BE.OKPAY is an Indian digital payment and fintech service portal built to connect
              customers, retail agents, and regional distributors with Banking, Recharge, Utility
              Bill Payments, Insurance, and Education services.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              Frontend Prototype — Live payment APIs pending approved PSP integration
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>beokpay.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href="mailto:support@beokpay.com"
                  className="transition-colors hover:text-white"
                >
                  support@beokpay.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>+91 1800-000-0000 (Demo Support Line)</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>Business Operations Desk, India (Address to be updated upon launch)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {currentYear} BE.OKPAY (beokpay.com). All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {FOOTER_POLICY_LINKS.map((policy) => (
              <Link
                key={policy.label}
                to={policy.to}
                className="transition-colors hover:text-emerald-400"
              >
                {policy.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
