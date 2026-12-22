import { useState } from 'react';
import {
  Headphones,
  Mail,
  Phone,
  ChevronDown,
  Info,
  AlertCircle,
  Send,
  UserCircle,
  Store,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { AGENT_FAQS, DEMO_AGENT_PROFILE } from '../../data/agentDashboardData';

/**
 * Agent Support Section: Help & Support, FAQ Accordion, Contact Support,
 * and Raise a Ticket UI (frontend preview only — never claims real submission).
 */
export function AgentSupportSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Wallet & Settlement');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [demoNotice, setDemoNotice] = useState('');

  const handleTicketPreview = (e) => {
    e.preventDefault();
    setDemoNotice('');

    if (!subject.trim() || subject.trim().length < 5) {
      setError('Please enter a ticket subject (minimum 5 characters).');
      return;
    }
    if (!message.trim() || message.trim().length < 15) {
      setError('Please describe your issue in at least 15 characters.');
      return;
    }

    setError('');
    setDemoNotice(
      'Frontend UI Preview Only: Ticket form validation passed, but no real support ticket has been submitted because the helpdesk backend is not connected yet.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Contact Support Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Headphones className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-bold text-slate-900">Agent Partner Helpdesk</h3>
          <p className="mt-1 text-xs text-slate-600">
            Dedicated assistance for onboarding, KYC, and service inquiries.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Mail className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-bold text-slate-900">Email Support</h3>
          <p className="mt-1 text-xs font-semibold text-blue-700">support@beokpay.com</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Phone className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-bold text-slate-900">Helpline (Demo)</h3>
          <p className="mt-1 text-xs font-semibold text-slate-700">+91 1800-000-0000</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* FAQ Accordion */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-6">
          <h2 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {AGENT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-3 text-left text-xs font-bold text-slate-900 sm:text-sm"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Raise a Ticket UI */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">Raise a Support Ticket</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              UI Preview
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Preview the partner ticket form. Live ticket submission will be enabled in the backend phase.
          </p>

          <form onSubmit={handleTicketPreview} noValidate className="mt-4 space-y-4">
            <div>
              <label htmlFor="ticket-cat" className="mb-1 block text-xs font-semibold text-slate-700">
                Category
              </label>
              <select
                id="ticket-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="Wallet & Settlement">Wallet &amp; Settlement</option>
                <option value="Recharge & BBPS">Recharge &amp; BBPS</option>
                <option value="KYC & Onboarding">KYC &amp; Onboarding</option>
                <option value="Commission Inquiry">Commission Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="ticket-subject" className="mb-1 block text-xs font-semibold text-slate-700">
                Subject *
              </label>
              <input
                id="ticket-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Brief summary of your query"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="ticket-msg" className="mb-1 block text-xs font-semibold text-slate-700">
                Message *
              </label>
              <textarea
                id="ticket-msg"
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Provide details (never include passwords, PINs, CVV, or OTP)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            {error && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </p>
            )}

            {demoNotice && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{demoNotice}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              <Send className="h-4 w-4" />
              Preview Ticket (Demo)
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/**
 * Agent Profile Section displaying sample retail agent metadata.
 */
export function AgentProfileSection() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#1E3A8A] to-emerald-600 text-lg font-extrabold text-white shadow-md">
            {DEMO_AGENT_PROFILE.initials}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">{DEMO_AGENT_PROFILE.name}</h2>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
                DEMO DATA
              </span>
            </div>
            <p className="text-xs text-slate-500">{DEMO_AGENT_PROFILE.shopName}</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
          <ShieldCheck className="h-4 w-4" />
          {DEMO_AGENT_PROFILE.kycStatus}
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { icon: UserCircle, label: 'Agent ID (Demo)', value: DEMO_AGENT_PROFILE.agentId },
          { icon: Store, label: 'Retail Outlet', value: DEMO_AGENT_PROFILE.shopName },
          { icon: Mail, label: 'Email Address', value: DEMO_AGENT_PROFILE.email },
          { icon: Phone, label: 'Mobile (Masked)', value: DEMO_AGENT_PROFILE.mobile },
          { icon: MapPin, label: 'Location', value: `${DEMO_AGENT_PROFILE.city} - ${DEMO_AGENT_PROFILE.pincode}` },
          { icon: ShieldCheck, label: 'Onboarded On', value: DEMO_AGENT_PROFILE.joinedDate },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl bg-slate-50/80 p-4">
              <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Icon className="h-3.5 w-3.5 text-blue-700" />
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">{item.value}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
