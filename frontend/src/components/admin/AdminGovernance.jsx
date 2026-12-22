import { useState } from 'react';
import {
  Headphones,
  Bell,
  ShieldAlert,
  Settings,
  UserCircle,
  Eye,
  Send,
  X,
  Info,
  CheckCircle2,
} from 'lucide-react';
import {
  INITIAL_ADMIN_TICKETS,
  INITIAL_ADMIN_NOTIFICATIONS,
  ADMIN_AUDIT_LOGS,
  INITIAL_WEBSITE_SETTINGS,
  DEMO_ADMIN_PROFILE,
} from '../../data/adminDashboardData';

/**
 * 1. Support Ticket Management (/admin/support) — View, Reply & Close UI (demo state only).
 */
export function AdminSupportView({ onNotify }) {
  const [tickets, setTickets] = useState(INITIAL_ADMIN_TICKETS);
  const [activeTicket, setActiveTicket] = useState(null);
  const [replyText, setReplyText] = useState('');

  const handleReply = (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activeTicket) return;
    const updated = {
      ...activeTicket,
      status: 'In Progress',
      replies: [
        ...activeTicket.replies,
        { sender: 'Admin Support (Demo)', text: replyText.trim(), time: 'Just now' },
      ],
    };
    setTickets((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setActiveTicket(updated);
    setReplyText('');
    if (onNotify) onNotify(`Demo reply added to ${updated.id} (local UI state only).`);
  };

  const handleCloseTicket = (id) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'Closed' } : t)));
    if (activeTicket?.id === id) setActiveTicket((prev) => ({ ...prev, status: 'Closed' }));
    if (onNotify) onNotify(`Demo state: Ticket ${id} marked Closed.`);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Headphones className="h-5 w-5 text-blue-700" />
          <h2 className="text-lg font-bold text-slate-900">Support Ticket Management</h2>
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
            DEMO DATA
          </span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-190 text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
              <th className="py-3 pr-4">Ticket ID</th>
              <th className="py-3 pr-4">User</th>
              <th className="py-3 pr-4">Subject &amp; Category</th>
              <th className="py-3 pr-4">Priority</th>
              <th className="py-3 pr-4">Created</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 font-mono font-semibold text-blue-800">{t.id}</td>
                <td className="py-3.5 pr-4">
                  <p className="font-bold text-slate-900">{t.user}</p>
                  <p className="text-[11px] text-slate-500">{t.userType}</p>
                </td>
                <td className="py-3.5 pr-4">
                  <p className="font-semibold text-slate-900">{t.subject}</p>
                  <p className="text-[11px] text-slate-500">{t.category}</p>
                </td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      t.priority === 'High'
                        ? 'bg-rose-50 text-rose-700'
                        : t.priority === 'Medium'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {t.priority}
                  </span>
                </td>
                <td className="py-3.5 pr-4 text-slate-600">{t.createdDate}</td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      t.status === 'Closed'
                        ? 'bg-emerald-50 text-emerald-700'
                        : t.status === 'In Progress'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveTicket(t)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <Eye className="h-3.5 w-3.5" /> View / Reply
                    </button>
                    {t.status !== 'Closed' && (
                      <button
                        type="button"
                        onClick={() => handleCloseTicket(t.id)}
                        className="rounded-lg bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        Close
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {activeTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs" onClick={() => setActiveTicket(null)}>
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setActiveTicket(null)} className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500">
              <X className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO TICKET THREAD · {activeTicket.id}
            </span>
            <h3 className="mt-2 text-base font-extrabold text-slate-900">{activeTicket.subject}</h3>

            <div className="mt-4 max-h-56 space-y-2.5 overflow-y-auto rounded-2xl bg-slate-50 p-4">
              {activeTicket.replies.map((r, i) => (
                <div key={i} className="rounded-xl bg-white p-3 text-xs shadow-2xs">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>{r.sender}</span>
                    <span className="font-normal text-slate-400">{r.time}</span>
                  </div>
                  <p className="mt-1 text-slate-600">{r.text}</p>
                </div>
              ))}
            </div>

            {activeTicket.status !== 'Closed' && (
              <form onSubmit={handleReply} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a demo reply..."
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-600 focus:outline-none"
                />
                <button type="submit" className="inline-flex items-center gap-1 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800">
                  <Send className="h-3.5 w-3.5" /> Reply
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 2. Admin Notifications (/admin/notifications) — Create announcement UI + history (never claims live delivery).
 */
export function AdminNotificationsView({ onNotify }) {
  const [history, setHistory] = useState(INITIAL_ADMIN_NOTIFICATIONS);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [audience, setAudience] = useState('Customer');
  const [notice, setNotice] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    const entry = {
      id: `anot-${Date.now()}`,
      title: title.trim(),
      message: message.trim(),
      audience,
      date: '2026-12-21',
      status: 'Demo Draft (Not Delivered)',
    };
    setHistory((prev) => [entry, ...prev]);
    setTitle('');
    setMessage('');
    setNotice(
      'Demo Preview Only: Announcement added to local history list. No real push, SMS, or email notifications were delivered.'
    );
    if (onNotify) onNotify('Demo announcement added to local preview history.');
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
          <Bell className="h-5 w-5 text-blue-700" />
          <h2 className="text-lg font-bold text-slate-900">Create Announcement (UI)</h2>
        </div>

        <form onSubmit={handleCreate} className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Notification Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Scheduled Maintenance Window"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Target Audience</label>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
            >
              <option value="Customer">Customer</option>
              <option value="Agent">Agent</option>
              <option value="Distributor">Distributor</option>
              <option value="All Users">All Users</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Message *</label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Announcement body..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          {notice && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{notice}</span>
            </div>
          )}

          <button type="submit" className="w-full rounded-xl bg-blue-700 py-2.5 text-xs font-bold text-white hover:bg-blue-800">
            Save Demo Announcement
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-7">
        <h3 className="text-base font-bold text-slate-900">Notification History (Demo)</h3>
        <div className="mt-4 space-y-3">
          {history.map((n) => (
            <div key={n.id} className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">{n.title}</p>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                  {n.audience}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{n.message}</p>
              <p className="mt-2 text-[10px] font-semibold text-amber-700">
                {n.date} · {n.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 3. Audit Logs (/admin/audit-logs)
 */
export function AdminAuditLogsView() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-blue-700" />
          <h2 className="text-lg font-bold text-slate-900">Audit Logs</h2>
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
            SAMPLE AUDIT DATA
          </span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-190 text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 font-bold uppercase text-slate-500">
              <th className="py-3 pr-4">Admin User</th>
              <th className="py-3 pr-4">Action</th>
              <th className="py-3 pr-4">Module</th>
              <th className="py-3 pr-4">Date &amp; Time</th>
              <th className="py-3 pr-4">IP (Masked Demo)</th>
              <th className="py-3">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ADMIN_AUDIT_LOGS.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 pr-4 font-bold text-slate-900">{log.adminUser}</td>
                <td className="py-3.5 pr-4 font-semibold text-blue-800">{log.action}</td>
                <td className="py-3.5 pr-4 text-slate-700">{log.module}</td>
                <td className="py-3.5 pr-4 text-slate-600">{log.dateTime}</td>
                <td className="py-3.5 pr-4 font-mono text-slate-600">{log.ipMasked}</td>
                <td className="py-3.5 text-slate-600">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * 4. Website Settings (/admin/settings)
 */
export function AdminSettingsView({ onNotify }) {
  const [settings, setSettings] = useState(INITIAL_WEBSITE_SETTINGS);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotice(true);
    if (onNotify) onNotify('Website settings saved to local frontend demo state only.');
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-blue-700" />
          <h2 className="text-lg font-bold text-slate-900">Website Settings</h2>
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 ring-1 ring-amber-200">
            DEMO STATE ONLY
          </span>
        </div>
      </div>

      <form onSubmit={handleSave} className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Website Name</label>
          <input
            type="text"
            value={settings.siteName}
            onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Company Name</label>
          <input
            type="text"
            value={settings.companyName}
            onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Support Email</label>
          <input
            type="email"
            value={settings.supportEmail}
            onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Support Phone</label>
          <input
            type="text"
            value={settings.supportPhone}
            onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Twitter / X URL</label>
          <input
            type="url"
            value={settings.twitterUrl}
            onChange={(e) => setSettings({ ...settings, twitterUrl: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">LinkedIn URL</label>
          <input
            type="url"
            value={settings.linkedinUrl}
            onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Terms &amp; Conditions Link</label>
          <input
            type="text"
            value={settings.termsUrl}
            onChange={(e) => setSettings({ ...settings, termsUrl: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Privacy Policy Link</label>
          <input
            type="text"
            value={settings.privacyUrl}
            onChange={(e) => setSettings({ ...settings, privacyUrl: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Refund Policy Link</label>
          <input
            type="text"
            value={settings.refundUrl}
            onChange={(e) => setSettings({ ...settings, refundUrl: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <input
            id="maint-toggle"
            type="checkbox"
            checked={settings.maintenanceMode}
            onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
            className="h-4 w-4 accent-blue-700"
          />
          <label htmlFor="maint-toggle" className="text-xs font-bold text-slate-800">
            Website Maintenance Mode (Demo Toggle)
          </label>
        </div>

        {savedNotice && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 md:col-span-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Demo state updated locally (not persisted to production database).</span>
          </div>
        )}

        <div className="md:col-span-2">
          <button type="submit" className="rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-800">
            Save Demo Settings
          </button>
        </div>
      </form>
    </div>
  );
}

/**
 * 5. Admin Profile Settings (/admin/profile)
 */
export function AdminProfileView() {
  return (
    <div className="max-w-2xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1F4B] text-base font-extrabold text-white">
          {DEMO_ADMIN_PROFILE.initials}
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">{DEMO_ADMIN_PROFILE.name}</h2>
          <p className="text-xs text-slate-500">{DEMO_ADMIN_PROFILE.role}</p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-3.5"><dt className="text-slate-500">Admin ID</dt><dd className="mt-1 font-mono font-bold text-slate-900">{DEMO_ADMIN_PROFILE.adminId}</dd></div>
        <div className="rounded-xl bg-slate-50 p-3.5"><dt className="text-slate-500">Department</dt><dd className="mt-1 font-bold text-slate-900">{DEMO_ADMIN_PROFILE.department}</dd></div>
        <div className="rounded-xl bg-slate-50 p-3.5"><dt className="text-slate-500">Email</dt><dd className="mt-1 font-bold text-slate-900">{DEMO_ADMIN_PROFILE.email}</dd></div>
        <div className="rounded-xl bg-slate-50 p-3.5"><dt className="text-slate-500">Mobile (Masked)</dt><dd className="mt-1 font-mono font-bold text-slate-900">{DEMO_ADMIN_PROFILE.mobile}</dd></div>
      </dl>
    </div>
  );
}
