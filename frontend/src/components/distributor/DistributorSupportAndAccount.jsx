import { useState } from 'react';
import {
  Bell,
  Megaphone,
  Headphones,
  ChevronDown,
  Send,
  Info,
  AlertCircle,
  UserCircle,
  Building2,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  KeyRound,
  CheckCheck,
} from 'lucide-react';
import {
  DEMO_DISTRIBUTOR_PROFILE,
  DISTRIBUTOR_ANNOUNCEMENTS,
  DEMO_SUPPORT_TICKETS,
  DISTRIBUTOR_FAQS,
} from '../../data/distributorDashboardData';

/**
 * Notifications List & Partner Announcements Section.
 */
export function DistributorNotificationsSection({ notifications, onMarkAllRead }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-7">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Notifications</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
              DEMO DATA
            </span>
          </div>
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
          >
            <CheckCheck className="h-4 w-4" />
            Mark all read
          </button>
        </div>

        <ul className="mt-4 space-y-3">
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`rounded-2xl border p-4 ${
                n.unread
                  ? 'border-blue-200 bg-blue-50/50'
                  : 'border-slate-200/70 bg-slate-50/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">{n.title}</p>
                <span className="text-[11px] text-slate-400">{n.time}</span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{n.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
          <Megaphone className="h-5 w-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-slate-900">Announcements</h2>
        </div>

        <div className="mt-4 space-y-3">
          {DISTRIBUTOR_ANNOUNCEMENTS.map((ann) => (
            <div key={ann.id} className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold text-[#0B1F4B]">{ann.title}</h3>
                <span className="text-[10px] font-semibold text-slate-400">{ann.date}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{ann.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Support & Tickets Section: Sample Ticket List, Raise Ticket Form (non-live preview),
 * and FAQ Accordion.
 */
export function DistributorSupportSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Agent Onboarding');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [demoNotice, setDemoNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setDemoNotice('');
    if (!subject.trim() || subject.trim().length < 5) {
      setError('Enter a ticket subject (minimum 5 characters).');
      return;
    }
    if (!message.trim() || message.trim().length < 15) {
      setError('Please describe your issue in at least 15 characters.');
      return;
    }
    setError('');
    setDemoNotice(
      'UI Preview Only: Form validated, but no real support ticket has been submitted because the helpdesk API is not connected yet.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Recent Demo Tickets */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">Support Tickets (Demo)</h2>
          </div>
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
            DEMO DATA
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-135 text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
                <th className="py-2.5 pr-4">Ticket ID</th>
                <th className="py-2.5 pr-4">Subject</th>
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5 pr-4">Date</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DEMO_SUPPORT_TICKETS.map((t) => (
                <tr key={t.id}>
                  <td className="py-3 pr-4 font-mono font-semibold text-blue-800">{t.id}</td>
                  <td className="py-3 pr-4 font-semibold text-slate-900">{t.subject}</td>
                  <td className="py-3 pr-4 text-slate-600">{t.category}</td>
                  <td className="py-3 pr-4 text-slate-500">{t.date}</td>
                  <td className="py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        t.status === 'Demo Resolved'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Raise Ticket Form */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-6">
          <h3 className="text-base font-bold text-slate-900">Raise a Ticket (UI Preview)</h3>
          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              >
                <option value="Agent Onboarding">Agent Onboarding</option>
                <option value="Wallet & Settlement">Wallet &amp; Settlement</option>
                <option value="Commission & Reports">Commission &amp; Reports</option>
                <option value="Technical Support">Technical Support</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Subject *</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Brief summary"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Details *</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Describe your request (never share passwords, PIN, OTP, or card data)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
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

        {/* FAQ Accordion */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-6">
          <h3 className="text-base font-bold text-slate-900">Frequently Asked Questions</h3>
          <div className="mt-4 divide-y divide-slate-100">
            {DISTRIBUTOR_FAQS.map((faq, idx) => {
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
      </div>
    </div>
  );
}

/**
 * Distributor Profile Section.
 */
export function DistributorProfileSection() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#0B1F4B] to-emerald-600 text-lg font-extrabold text-white shadow-md">
            {DEMO_DISTRIBUTOR_PROFILE.initials}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">
                {DEMO_DISTRIBUTOR_PROFILE.name}
              </h2>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
                DEMO DATA
              </span>
            </div>
            <p className="text-xs text-slate-500">{DEMO_DISTRIBUTOR_PROFILE.firmName}</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
          <ShieldCheck className="h-4 w-4" />
          {DEMO_DISTRIBUTOR_PROFILE.kycStatus}
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { icon: UserCircle, label: 'Distributor ID (Demo)', value: DEMO_DISTRIBUTOR_PROFILE.distributorId },
          { icon: Building2, label: 'Distribution Firm', value: DEMO_DISTRIBUTOR_PROFILE.firmName },
          { icon: Mail, label: 'Email', value: DEMO_DISTRIBUTOR_PROFILE.email },
          { icon: Phone, label: 'Mobile (Masked)', value: DEMO_DISTRIBUTOR_PROFILE.mobile },
          { icon: MapPin, label: 'Assigned Zone', value: `${DEMO_DISTRIBUTOR_PROFILE.region} (${DEMO_DISTRIBUTOR_PROFILE.city})` },
          { icon: ShieldCheck, label: 'Onboarded On', value: DEMO_DISTRIBUTOR_PROFILE.joinedDate },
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

/**
 * Change Password UI Preview (does not modify real credentials).
 */
export function DistributorChangePasswordSection() {
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice('');
    if (!currentPwd || !newPwd || !confirmPwd) {
      setError('All password fields are required for UI validation preview.');
      return;
    }
    if (newPwd.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (newPwd !== confirmPwd) {
      setError('New password and confirm password do not match.');
      return;
    }
    setError('');
    setCurrentPwd('');
    setNewPwd('');
    setConfirmPwd('');
    setNotice(
      'Demo Mode Only: Password validation passed in UI preview. No real account password was changed.'
    );
  };

  return (
    <div className="max-w-xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-blue-700" />
          <h2 className="text-lg font-bold text-slate-900">Change Password</h2>
        </div>
        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
          UI Preview
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Current Password</label>
          <input
            type="password"
            value={currentPwd}
            onChange={(e) => setCurrentPwd(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">New Password</label>
          <input
            type="password"
            value={newPwd}
            onChange={(e) => setNewPwd(e.target.value)}
            placeholder="Min 8 characters"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Confirm New Password</label>
          <input
            type="password"
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
            placeholder="Re-enter new password"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        {error && (
          <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </p>
        )}

        {notice && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>{notice}</span>
          </div>
        )}

        <button
          type="submit"
          className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Preview Password Update (Demo)
        </button>
      </form>
    </div>
  );
}
