import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Clock,
  Send,
  ChevronDown,
  AlertCircle,
  Info,
  ArrowRight,
  Headphones,
} from 'lucide-react';

const CONTACT_CARDS = [
  {
    icon: Mail,
    title: 'Email Support',
    value: 'support@beokpay.com',
    sub: 'Responses within 1 business day (Demo)',
  },
  {
    icon: Phone,
    title: 'Partner Helpline (Demo)',
    value: '+91 1800-000-0000',
    sub: 'Mon – Sat · 9:00 AM to 7:00 PM IST',
  },
  {
    icon: MapPin,
    title: 'Corporate Office (Demo)',
    value: 'Mumbai, Maharashtra',
    sub: 'BE.OKPAY FinTech Operations Desk',
  },
  {
    icon: Globe,
    title: 'Official Portal',
    value: 'beokpay.com',
    sub: '24×7 self-service web portal access',
  },
];

const CONTACT_FAQS = [
  {
    q: 'How do I register as a BE.OKPAY Agent or Distributor?',
    a: 'Use the Registration menu in the top navigation bar to choose Customer, Agent / Retailer, or Distributor onboarding. Fill out your profile details to create your portal account.',
  },
  {
    q: 'Where can I check my transaction status or receipts?',
    a: 'Once signed in, open your Customer, Agent, or Distributor Dashboard and navigate to Transaction History to inspect records and download demo receipts.',
  },
  {
    q: 'Should I share my password, OTP, PIN, or card details with support?',
    a: 'Never. BE.OKPAY support will never ask for your password, OTP, ATM/UPI PIN, or full card/CVV details.',
  },
];

const EMPTY_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  inquiryType: 'Customer Support',
  subject: '',
  message: '',
};

/**
 * Dedicated BE.OKPAY Contact Us Page (/contact).
 * Includes contact cards, validated inquiry form (UI preview), support hours, and FAQs.
 */
export default function ContactPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [demoNotice, setDemoNotice] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDemoNotice('');

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, ''))) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!form.subject.trim() || form.subject.trim().length < 4) {
      setError('Please enter a brief subject (minimum 4 characters).');
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      setError('Please enter your message (minimum 15 characters).');
      return;
    }

    setError('');
    setForm(EMPTY_FORM);
    setDemoNotice(
      'Frontend UI Preview Only: Your inquiry form passed validation, but no live email or support ticket was sent because the contact backend is not connected yet.'
    );
  };

  return (
    <div className="bg-white text-slate-900">
      {/* Hero Banner */}
      <section className="bg-linear-to-br from-[#0B1F4B] via-[#1E3A8A] to-blue-800 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <Headphones className="h-3.5 w-3.5" />
            Help &amp; Partner Desk
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Contact BE.OKPAY
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100 sm:text-base">
            Have a question about digital payments, agent onboarding, or distributor partnerships?
            Reach out to our team using the channels or inquiry form below.
          </p>
        </div>
      </section>

      {/* 4 Contact Info Cards */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  {card.title}
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#0B1F4B]">{card.value}</p>
                <p className="mt-0.5 text-xs text-slate-500">{card.sub}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content: Inquiry Form + Support Details & FAQs */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Inquiry Form */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#0B1F4B]">Send Us a Message</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Fill in the details below and our team will review your request.
                </p>
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
                UI Preview
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    if (error) setError('');
                  }}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="c-email" className="mb-1 block text-xs font-semibold text-slate-700">
                  Email Address *
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="c-mobile" className="mb-1 block text-xs font-semibold text-slate-700">
                  Mobile Number *
                </label>
                <input
                  id="c-mobile"
                  type="tel"
                  maxLength={10}
                  value={form.mobile}
                  onChange={(e) => {
                    setForm({ ...form, mobile: e.target.value });
                    if (error) setError('');
                  }}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="c-type" className="mb-1 block text-xs font-semibold text-slate-700">
                  Inquiry Type
                </label>
                <select
                  id="c-type"
                  value={form.inquiryType}
                  onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                >
                  <option value="Customer Support">Customer Support</option>
                  <option value="Agent / Retailer Onboarding">Agent / Retailer Onboarding</option>
                  <option value="Distributor Partnership">Distributor Partnership</option>
                  <option value="Technical / General Query">Technical / General Query</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="c-subject" className="mb-1 block text-xs font-semibold text-slate-700">
                  Subject *
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (error) setError('');
                  }}
                  placeholder="How can we help you?"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="c-message" className="mb-1 block text-xs font-semibold text-slate-700">
                  Message *
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (error) setError('');
                  }}
                  placeholder="Write your query here (never include passwords, OTP, PIN, or card details)..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600 sm:col-span-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </p>
              )}

              {demoNotice && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 sm:col-span-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{demoNotice}</span>
                </div>
              )}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-800"
                >
                  <Send className="h-4 w-4" />
                  Submit Inquiry (Demo Preview)
                </button>
              </div>
            </form>
          </div>

          {/* Right: Support Hours, Partner Links & FAQ */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-[#F4F8FE] p-6">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-blue-700" />
                <h3 className="text-base font-bold text-[#0B1F4B]">Support Hours</h3>
              </div>
              <dl className="mt-4 space-y-2 text-xs text-slate-700">
                <div className="flex justify-between">
                  <dt className="font-semibold">Monday – Friday</dt>
                  <dd>9:00 AM – 7:00 PM IST</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="font-semibold">Saturday</dt>
                  <dd>10:00 AM – 5:00 PM IST</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="font-semibold">Sunday &amp; Public Holidays</dt>
                  <dd className="text-slate-500">Email / Portal Self-Service</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-blue-200/60 pt-4">
                <Link
                  to="/register/agent"
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Become an Agent <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/register/distributor"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#0B1F4B] bg-white px-3.5 py-2 text-xs font-bold text-[#0B1F4B] hover:bg-slate-50"
                >
                  Become a Distributor
                </Link>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h3 className="text-base font-bold text-[#0B1F4B]">Quick Answers</h3>
              <div className="mt-3 divide-y divide-slate-100">
                {CONTACT_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-2 text-left text-xs font-bold text-slate-900"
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
          </div>
        </div>
      </section>
    </div>
  );
}
