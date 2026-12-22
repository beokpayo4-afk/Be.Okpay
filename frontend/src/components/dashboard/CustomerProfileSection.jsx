import { useState } from 'react';
import {
  ArrowLeft,
  Wallet,
  Building2,
  FileText,
  CreditCard,
  Award,
  Video,
  X,
  Info,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const INITIAL_CUSTOMER_DEMO_PROFILE = {
  balance: '₹ 12,450.00',
  customerCode: 'BEOK-CUST-DEMO-204',
  accountName: 'ROHIT SHARMA',
  fullName: 'Rohit Kumar Sharma',
  branch: 'BR-MUM-002',
  dateCreated: '14 Mar 2026',
  email: 'rohit.customer@beokpay-demo.com',
  mobile: '+91 98•••••410',
  mobileAlt: '—',
  landline: '—',
  address: 'Flat 304, Shanti Residency, Link Road, Andheri West',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400053',
  bankName: 'HDFC Bank (Demo)',
  beneficiaryName: 'ROHIT KUMAR SHARMA',
  beneficiaryNickName: 'Primary Savings',
  accountNumberMasked: 'XXXX-XXXX-4865',
  ifscCode: 'HDFC0000240',
  accountType: 'Savings',
  validationStatus: 'Demo Verified',
  kyc: {
    aadhaarMasked: 'XXXX-XXXX-0746',
    aadhaarAddress: 'Flat 304, Shanti Residency, Link Road, Andheri West, Mumbai, Maharashtra 400053',
    country: 'India',
    verifiedDateTime: 'Mon 14-Mar-2026 05:44 PM',
    district: 'Mumbai',
    dob: '15-08-1996',
    gender: 'Male',
    house: 'Flat 304, Shanti Residency',
    locality: 'Link Road, Andheri West',
    vtc: 'Andheri West',
    panMasked: 'ABCPK****F',
  },
};

/**
 * Rich BE.OKPAY Customer Account & Profile Details View
 * Modeled after enterprise fintech account profile portals with:
 * - My Account Details (Balance card)
 * - My Profile Details (4-column grid + Update Bank Details modal)
 * - KYC & Identity Details (masked Aadhaar & PAN + View PDF demo previews)
 * - Identity Card, Certificate, Document Copies & Video KYC Script (Hindi + English)
 * All sample data is clearly labelled DEMO DATA with masked sensitive fields.
 */
export default function CustomerProfileSection({ onBackToDashboard }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState(INITIAL_CUSTOMER_DEMO_PROFILE);
  const [bankModalOpen, setBankModalOpen] = useState(false);
  const [bankForm, setBankForm] = useState({
    bankName: profile.bankName,
    beneficiaryName: profile.beneficiaryName,
    ifscCode: profile.ifscCode,
    accountType: profile.accountType,
  });
  const [bankError, setBankError] = useState('');
  const [bankNotice, setBankNotice] = useState('');
  const [docPreview, setDocPreview] = useState(null); // { title, subtitle, type }

  const displayName = user?.full_name || profile.fullName;
  const displayEmail = user?.email || profile.email;

  const handleBankUpdatePreview = (e) => {
    e.preventDefault();
    setBankNotice('');
    if (!bankForm.bankName.trim() || !bankForm.beneficiaryName.trim()) {
      setBankError('Bank name and beneficiary name are required.');
      return;
    }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/i.test(bankForm.ifscCode.trim())) {
      setBankError('Enter a valid 11-character IFSC format (e.g. HDFC0000240).');
      return;
    }
    setBankError('');
    setProfile((prev) => ({
      ...prev,
      bankName: bankForm.bankName.trim(),
      beneficiaryName: bankForm.beneficiaryName.trim().toUpperCase(),
      ifscCode: bankForm.ifscCode.trim().toUpperCase(),
      accountType: bankForm.accountType,
    }));
    setBankNotice(
      'Local Demo Preview Updated: Bank display details updated in browser state only. No live bank account was linked or verified.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          DEMO PROFILE DATA · MASKED IDENTIFIERS
        </span>
      </div>

      {/* 1. My Account Details */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div className="bg-[#0B1F4B] px-5 py-3 text-sm font-bold text-white">
          My Account Details
        </div>
        <div className="p-5">
          <div className="inline-flex min-w-52.5 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold text-slate-900">{profile.balance}</p>
              <p className="text-xs font-semibold text-slate-500">My Balance (Demo)</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. My Profile Details (4-Column Grid) */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div className="bg-[#0B1F4B] px-5 py-3 text-sm font-bold text-white">
          My Profile Details
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 text-xs md:grid-cols-2 xl:grid-cols-4">
          {/* Col 1: Account & Customer Info */}
          <div className="space-y-2">
            <p>
              <span className="font-bold text-slate-800">Customer Code:</span>{' '}
              <span className="font-mono font-semibold text-blue-800">{profile.customerCode}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Account Name:</span>{' '}
              <span className="text-slate-600">{displayName.toUpperCase()}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Customer Name:</span>{' '}
              <span className="text-slate-600">{displayName}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Branch:</span>{' '}
              <span className="text-slate-600">{profile.branch}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Date Created:</span>{' '}
              <span className="text-slate-600">{profile.dateCreated}</span>
            </p>
          </div>

          {/* Col 2: Contact Info */}
          <div className="space-y-2">
            <p>
              <span className="font-bold text-slate-800">Email:</span>{' '}
              <span className="break-all text-slate-600">{displayEmail}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Mobile (Masked):</span>{' '}
              <span className="font-mono text-slate-600">{profile.mobile}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Mobile-2:</span>{' '}
              <span className="text-slate-500">{profile.mobileAlt}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Landline:</span>{' '}
              <span className="text-slate-500">{profile.landline}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">KYC Status:</span>{' '}
              <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                {profile.validationStatus}
              </span>
            </p>
          </div>

          {/* Col 3: Address */}
          <div className="space-y-2">
            <p>
              <span className="font-bold text-slate-800">Address:</span>{' '}
              <span className="text-slate-600">{profile.address}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">City:</span>{' '}
              <span className="text-slate-600">{profile.city}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">State:</span>{' '}
              <span className="text-slate-600">{profile.state}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Pincode:</span>{' '}
              <span className="font-mono text-slate-600">{profile.pincode}</span>
            </p>
          </div>

          {/* Col 4: Bank Details + Update Button */}
          <div className="space-y-2">
            <p>
              <span className="font-bold text-slate-800">Bank Name:</span>{' '}
              <span className="text-slate-600">{profile.bankName}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Beneficiary:</span>{' '}
              <span className="text-slate-600">{profile.beneficiaryName}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Account Number:</span>{' '}
              <span className="font-mono text-slate-600">{profile.accountNumberMasked}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">IFSC:</span>{' '}
              <span className="font-mono text-slate-600">{profile.ifscCode}</span>
            </p>
            <p>
              <span className="font-bold text-slate-800">Account Type:</span>{' '}
              <span className="text-slate-600">{profile.accountType}</span>
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setBankNotice('');
                  setBankError('');
                  setBankModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-800"
              >
                <Building2 className="h-3.5 w-3.5" />
                Update Bank Details
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Aadhaar & PAN KYC Details Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
          <h3 className="text-sm font-bold text-slate-900">
            Aadhaar &amp; PAN KYC Details (Masked Demo)
          </h3>
          <span className="font-mono text-xs font-semibold text-slate-600">
            Aadhaar No: {profile.kyc.aadhaarMasked} · PAN: {profile.kyc.panMasked}
          </span>
        </div>

        <div className="divide-y divide-slate-100 px-5 text-xs">
          {[
            { label: 'Aadhaar Address', value: profile.kyc.aadhaarAddress },
            {
              label: 'Aadhaar Filename',
              action: { label: 'View PDF', type: 'Aadhaar PDF (Demo)' },
            },
            { label: 'Aadhaar No (Masked)', value: profile.kyc.aadhaarMasked, mono: true },
            {
              label: 'Aadhaar XML',
              action: { label: 'Open File', type: 'Aadhaar XML Preview (Demo)', muted: true },
            },
            { label: 'Country', value: profile.kyc.country },
            { label: 'Verified Date Time', value: profile.kyc.verifiedDateTime },
            { label: 'District', value: profile.kyc.district },
            { label: 'DOB', value: profile.kyc.dob },
            { label: 'Gender', value: profile.kyc.gender },
            { label: 'House', value: profile.kyc.house },
            { label: 'Locality', value: profile.kyc.locality },
            { label: 'Name', value: displayName },
            {
              label: 'PAN Image Path',
              action: { label: 'View PDF', type: 'PAN Copy PDF (Demo)' },
            },
            { label: 'PAN Number (Masked)', value: profile.kyc.panMasked, mono: true },
            { label: 'Pincode', value: profile.pincode, mono: true },
            { label: 'State', value: profile.state },
            { label: 'VTC', value: profile.kyc.vtc },
          ].map((row) => (
            <div key={row.label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-center">
              <div className="font-bold text-slate-700 sm:col-span-3">{row.label}</div>
              <div className="sm:col-span-9">
                {row.action ? (
                  <button
                    type="button"
                    onClick={() =>
                      setDocPreview({
                        title: row.action.type,
                        subtitle: `Masked demo document preview for ${profile.customerCode}`,
                      })
                    }
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      row.action.muted
                        ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        : 'bg-cyan-600 text-white hover:bg-cyan-700'
                    }`}
                  >
                    {row.action.label}
                  </button>
                ) : (
                  <span className={`text-slate-600 ${row.mono ? 'font-mono font-semibold' : ''}`}>
                    {row.value}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Identity Card, Certificate, Proofs & Video KYC Script */}
      <section className="space-y-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-bold text-slate-800">Identity Card</p>
            <button
              type="button"
              onClick={() =>
                setDocPreview({
                  title: 'BE.OKPAY Customer Identity Card (Demo)',
                  subtitle: `${displayName} · ${profile.customerCode}`,
                })
              }
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <CreditCard className="h-3.5 w-3.5" />
              View ID Card
            </button>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-800">Authorization Certificate</p>
            <button
              type="button"
              onClick={() =>
                setDocPreview({
                  title: 'BE.OKPAY Verified Account Certificate (Demo)',
                  subtitle: `Issued to ${displayName} (${profile.customerCode})`,
                })
              }
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <Award className="h-3.5 w-3.5" />
              View Certificate
            </button>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-800">Video KYC</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <Video className="h-4 w-4 text-slate-400" />
              File not available (Demo)
            </p>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-800">Other Documents</p>
            <p className="mt-2 text-xs text-slate-500">File not available (Demo)</p>
          </div>
        </div>

        {/* Document Copies Row */}
        <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
          {['PAN Card Copy', 'Residence Proof', 'Office Address Proof'].map((doc) => (
            <div key={doc} className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4">
              <p className="text-xs font-bold text-slate-800">{doc}</p>
              <button
                type="button"
                onClick={() =>
                  setDocPreview({
                    title: `${doc} (Demo Preview)`,
                    subtitle: `Sample placeholder — no real uploaded KYC file stored`,
                  })
                }
                className="mt-2 inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-700"
              >
                <FileText className="h-3.5 w-3.5" />
                View
              </button>
            </div>
          ))}
        </div>

        {/* Video KYC Script (Hindi & English) */}
        <div className="space-y-4 border-t border-slate-100 pt-5 text-xs leading-relaxed text-slate-700">
          <div>
            <h4 className="font-bold text-slate-900">वीडियो KYC लिपि हिंदी में (Sample Script):</h4>
            <p className="mt-1.5 rounded-xl bg-slate-50 p-3.5 text-slate-600">
              मेरा कस्टमर कोड <strong className="font-mono text-blue-800">{profile.customerCode}</strong> है, मेरा नाम{' '}
              <strong>{displayName}</strong> है, मेरा आधार नंबर <strong>{profile.kyc.aadhaarMasked}</strong> है, मेरा पैनकार्ड नंबर{' '}
              <strong>{profile.kyc.panMasked}</strong> है, मेरा मोबाइल नंबर <strong>{profile.mobile}</strong> है, मेरा ईमेल{' '}
              <strong>{displayEmail}</strong> है, मेरा पूरा पता {profile.address}, {profile.city}, {profile.state} - {profile.pincode} है। मैंने BE.OKPAY डिजिटल पेमेंट सेवाओं के लिए अप्लाई किया है।
            </p>
            <p className="mt-1.5 font-semibold text-rose-600">
              नोट: कृपया वीडियो बनाते समय अपना मूल आधार कार्ड और पैनकार्ड स्पष्ट रूप से दिखाएं (लाइव KYC सत्यापन के समय)।
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900">Video KYC Script English (Sample Script):</h4>
            <p className="mt-1.5 rounded-xl bg-slate-50 p-3.5 text-slate-600">
              My BE.OKPAY Customer Code is <strong className="font-mono text-blue-800">{profile.customerCode}</strong>. My name is{' '}
              <strong>{displayName}</strong>. My masked Aadhaar number is <strong>{profile.kyc.aadhaarMasked}</strong>, my PAN number is{' '}
              <strong>{profile.kyc.panMasked}</strong>, my registered mobile is <strong>{profile.mobile}</strong>, and my email ID is{' '}
              <strong>{displayEmail}</strong>. My address is {profile.address}, {profile.city}, {profile.state} - {profile.pincode}. I have applied for BE.OKPAY digital payment services.
            </p>
          </div>
        </div>
      </section>

      {/* Update Bank Details Modal (UI-Only Demo) */}
      {bankModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setBankModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBankModalOpen(false)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
              aria-label="Close bank modal"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO UI ONLY
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">Update Bank Details</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Do not enter real sensitive banking credentials. Updates local preview state only.
            </p>

            <form onSubmit={handleBankUpdatePreview} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Bank Name</label>
                <input
                  type="text"
                  value={bankForm.bankName}
                  onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Beneficiary Name</label>
                <input
                  type="text"
                  value={bankForm.beneficiaryName}
                  onChange={(e) => setBankForm({ ...bankForm, beneficiaryName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">IFSC Code</label>
                  <input
                    type="text"
                    maxLength={11}
                    value={bankForm.ifscCode}
                    onChange={(e) => setBankForm({ ...bankForm, ifscCode: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm uppercase focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Account Type</label>
                  <select
                    value={bankForm.accountType}
                    onChange={(e) => setBankForm({ ...bankForm, accountType: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    <option value="Savings">Savings</option>
                    <option value="Current">Current</option>
                  </select>
                </div>
              </div>

              {bankError && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{bankError}</span>
                </p>
              )}

              {bankNotice && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{bankNotice}</span>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setBankModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Save Demo Preview
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Document / ID Card / Certificate Preview Modal */}
      {docPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setDocPreview(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDocPreview(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100"
              aria-label="Close document preview"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
              DEMO PREVIEW ONLY
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">{docPreview.title}</h3>
            <p className="mt-1 text-xs text-slate-600">{docPreview.subtitle}</p>

            <div className="mt-4 rounded-2xl border border-dashed border-blue-200 bg-blue-50/40 p-6 text-center">
              <p className="text-sm font-extrabold text-[#0B1F4B]">BE.OKPAY</p>
              <p className="mt-1 text-xs font-semibold text-slate-700">{displayName}</p>
              <p className="mt-0.5 font-mono text-[11px] text-blue-700">{profile.customerCode}</p>
              <p className="mt-3 text-[11px] text-slate-500">
                Placeholder preview — real KYC PDFs and certificates will load from secure storage after backend KYC integration.
              </p>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setDocPreview(null)}
                className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
