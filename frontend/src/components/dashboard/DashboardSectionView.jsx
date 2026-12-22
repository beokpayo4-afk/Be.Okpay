import {
  UserCircle,
  PlusCircle,
  ReceiptText,
  Bell,
  Headphones,
  KeyRound,
  AlertTriangle,
  ShieldCheck,
  CheckCheck,
  Download,
  Eye,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
} from 'lucide-react';
import {
  DEMO_CUSTOMER_PROFILE,
  BANKING_SERVICES,
} from '../../data/dashboardData';
import DashboardServiceSection from './DashboardServiceSection';

/**
 * Clean secondary views when the user navigates to non-overview sidebar items
 * (My Profile, Add Money, Card Payments, My Receipts, Notifications, Support, Change Password).
 * All views are strictly frontend-only with clear DEMO / Coming Soon labels.
 */
export default function DashboardSectionView({
  activeSection,
  onBackToDashboard,
  transactions,
  notifications,
  onMarkAllRead,
  onViewTransaction,
  onDownloadReceipt,
  onOpenService,
}) {
  const BackButton = () => (
    <button
      type="button"
      onClick={onBackToDashboard}
      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Back to Dashboard Overview
    </button>
  );

  if (activeSection === 'profile') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">My Profile</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Sample customer profile details (DEMO preview — read-only)
            </p>
          </div>
          <BackButton />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-[#0B1F4B] to-blue-700 text-xl font-extrabold text-white shadow-md">
                {DEMO_CUSTOMER_PROFILE.initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {DEMO_CUSTOMER_PROFILE.name}
                  </h3>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                    DEMO PROFILE
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-500">
                  {DEMO_CUSTOMER_PROFILE.accountType} · {DEMO_CUSTOMER_PROFILE.customerId}
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
              <UserCircle className="h-3.5 w-3.5" />
              {DEMO_CUSTOMER_PROFILE.kycStatus}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Mail className="h-3.5 w-3.5 text-blue-700" /> Email Address
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {DEMO_CUSTOMER_PROFILE.email}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Phone className="h-3.5 w-3.5 text-blue-700" /> Mobile Number
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {DEMO_CUSTOMER_PROFILE.mobile}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-blue-700" /> Location
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {DEMO_CUSTOMER_PROFILE.city}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-blue-700" /> Member Since
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {DEMO_CUSTOMER_PROFILE.joinedDate}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'add-money') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Add Money</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Wallet funding interface preview — Coming Soon
            </p>
          </div>
          <BackButton />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div className="text-xs leading-relaxed sm:text-sm">
              <p className="font-bold text-amber-950">
                Wallet Top-Up Not Active Yet (Frontend Demo)
              </p>
              <p className="mt-1 text-amber-800">
                BE.OKPAY does not accept real deposits or store bank/card details during this
                frontend-only development phase. Live wallet funding via UPI and Net Banking will
                launch once PSP integration is complete.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {['UPI Transfer (Coming Soon)', 'Net Banking (Coming Soon)', 'IMPS / NEFT (Coming Soon)'].map(
              (method) => (
                <div
                  key={method}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center gap-2 text-blue-700">
                    <PlusCircle className="h-4.5 w-4.5" />
                    <span className="text-sm font-bold text-slate-900">{method}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Disabled in preview mode. No real funds are processed.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'card-payments') {
    const cardServices = BANKING_SERVICES.filter((s) =>
      ['card-payment-in', 'card-payment-out', 'credit-card-bill'].includes(s.id)
    );
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Card Payments</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Dedicated card settlement and credit card bill payment services
            </p>
          </div>
          <BackButton />
        </div>
        <DashboardServiceSection
          id="card-payments-section"
          title="Card Payment Services"
          subtitle="All card workflows are displayed in Coming Soon preview mode."
          services={cardServices}
          accentColor="blue"
          onOpenService={onOpenService}
        />
      </div>
    );
  }

  if (activeSection === 'receipts') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">My Receipts (DEMO)</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Preview and download sample DEMO transaction receipts
            </p>
          </div>
          <BackButton />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {transactions.map((txn) => (
            <div
              key={txn.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <ReceiptText className="h-4.5 w-4.5" />
                  </span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                    DEMO RECEIPT
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900">{txn.service}</h3>
                <p className="text-xs text-slate-500">{txn.provider}</p>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="font-mono font-semibold text-slate-600">{txn.id}</span>
                  <span className="text-sm font-extrabold text-slate-900">{txn.amount}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onViewTransaction(txn)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-700 hover:text-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => onDownloadReceipt(txn)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeSection === 'notifications') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Notifications</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Important account notices and demo portal alerts
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark All Read
            </button>
            <BackButton />
          </div>
        </div>

        <div className="space-y-3">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 shadow-xs ${
                item.unread
                  ? 'border-blue-200 bg-blue-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 ring-1 ring-slate-200">
                    <Bell className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                      {item.unread && (
                        <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white">
                          New
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.message}</p>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-slate-400">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeSection === 'support') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Customer Support</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Help channels and support hours for BE.OKPAY customers
            </p>
          </div>
          <BackButton />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Headphones className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">Direct Support Channels</h3>
                <p className="text-xs text-slate-500">Available Monday to Saturday</p>
              </div>
            </div>
            <div className="mt-4 space-y-2.5 text-sm text-slate-700">
              <p>
                <strong>Email:</strong> support@beokpay.com
              </p>
              <p>
                <strong>Helpline (Demo):</strong> +91 1800-XXX-XXXX
              </p>
              <p>
                <strong>Hours:</strong> 9:00 AM – 8:00 PM IST
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
            <h3 className="text-base font-bold text-amber-950">Support Ticket Desk (Coming Soon)</h3>
            <p className="mt-2 text-xs leading-relaxed text-amber-900 sm:text-sm">
              In-dashboard support ticket tracking and automated dispute resolution will be enabled
              when backend services go live.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'change-password') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Change Password</h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Account security settings (Frontend preview only)
            </p>
          </div>
          <BackButton />
        </div>

        <div className="max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-xs text-blue-900">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
            <div>
              <p className="font-bold">Security Preview Mode</p>
              <p className="mt-1">
                Password updates require live backend authentication. No passwords or credentials
                are collected or stored in this frontend-only phase.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {['Current Password', 'New Password', 'Confirm New Password'].map((label) => (
              <div key={label}>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  {label}
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    disabled
                    readOnly
                    placeholder="Available after backend auth integration"
                    className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-400"
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-xl bg-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-500"
            >
              Update Password (Coming Soon)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
