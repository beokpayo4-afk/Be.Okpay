import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  KeyRound,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Info,
  AlertCircle,
} from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import BrandLogo from '../../components/common/BrandLogo';
import { InputField } from '../../components/auth/FormField';
import { validateEmailOrMobile } from '../../utils/authValidation';

/**
 * Forgot Password & Frontend-Only OTP Verification Screen (/forgot-password).
 * Never sends real OTPs, never stores OTPs in browser storage, and never fakes password reset.
 */
export default function ForgotPasswordPage() {
  const [step, setStep] = useState('request'); // 'request' | 'otp'
  const [identifier, setIdentifier] = useState('');
  const [identifierError, setIdentifierError] = useState('');

  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [demoNotice, setDemoNotice] = useState('');

  const otpRefs = useRef([]);

  const handleRequestSubmit = (event) => {
    event.preventDefault();
    const error = validateEmailOrMobile(identifier);
    if (error) {
      setIdentifierError(error);
      return;
    }

    setIdentifierError('');
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setDemoNotice('');
    setStep('otp');
  };

  const handleOtpChange = (index, rawValue) => {
    const digit = rawValue.replace(/\D/g, '').slice(-1);
    const updated = [...otpDigits];
    updated[index] = digit;
    setOtpDigits(updated);
    if (otpError) setOtpError('');

    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const updated = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i += 1) {
      updated[i] = pasted[i];
    }
    setOtpDigits(updated);
    setOtpError('');
    const focusIndex = Math.min(pasted.length, 5);
    otpRefs.current[focusIndex]?.focus();
  };

  const handleOtpSubmit = (event) => {
    event.preventDefault();
    setDemoNotice('');

    const code = otpDigits.join('');
    if (code.length < 6) {
      setOtpError('Please enter all 6 digits of the demo OTP.');
      return;
    }

    setOtpError('');
    setDemoNotice(
      'Frontend OTP UI validation passed. Actual OTP delivery and password reset are not enabled yet — no OTP was stored in browser storage.'
    );
  };

  return (
    <AuthLayout
      badge="Account Recovery"
      sideTitle="Recover Access to Your BE.OKPAY Account"
      sideSubtitle="Follow our two-step verification interface to preview the password recovery and OTP verification experience."
      highlights={[
        'Works with your registered Indian mobile number or email address',
        '6-digit OTP verification interface with keyboard & paste support',
        'Zero OTP or credential persistence in localStorage or sessionStorage',
      ]}
    >
      <div className="mb-6 flex items-center justify-between">
        <BrandLogo />
        <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
          Frontend UI Demo
        </span>
      </div>

      {step === 'request' ? (
        <>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Forgot Password
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Enter your registered mobile number or email address to continue to the OTP
              verification screen.
            </p>
          </div>

          <form onSubmit={handleRequestSubmit} noValidate className="mt-6 space-y-5">
            <InputField
              id="forgot-identifier"
              name="identifier"
              label="Registered Mobile Number or Email"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (identifierError) setIdentifierError('');
              }}
              placeholder="e.g., 9876543210 or name@example.com"
              icon={Mail}
              error={identifierError}
              required
            />

            <div className="flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-[#F4F8FE] p-3.5 text-xs leading-relaxed text-slate-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
              <span>
                Frontend preview mode: Clicking Continue opens the OTP verification screen without
                sending an actual SMS or email.
              </span>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#1E3A8A] to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:brightness-105"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </>
      ) : (
        <>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
              <KeyRound className="h-3.5 w-3.5" />
              Step 2 of 2 • OTP Verification (UI Preview)
            </span>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Verify OTP
            </h1>

            <p className="mt-1.5 text-sm text-slate-600">
              Enter a 6-digit code to preview OTP validation for{' '}
              <strong className="text-slate-900">{identifier}</strong>.
            </p>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              <strong>Demo Notice:</strong> Real SMS/Email OTP delivery is not connected in this
              frontend-only phase. No OTP is generated, delivered, or stored in browser storage.
            </span>
          </div>

          <form onSubmit={handleOtpSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label className="mb-2.5 block text-xs font-semibold text-slate-700 sm:text-sm">
                Enter 6-Digit Verification Code
              </label>

              <div className="grid grid-cols-6 gap-2 sm:gap-3" onPaste={handleOtpPaste}>
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    aria-label={`OTP digit ${idx + 1}`}
                    className={`h-12 w-full rounded-xl border text-center text-lg font-bold text-slate-900 transition-colors focus:outline-none focus:ring-2 sm:h-14 ${
                      otpError
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/20'
                    }`}
                  />
                ))}
              </div>

              {otpError && (
                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{otpError}</span>
                </p>
              )}
            </div>

            {demoNotice && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-2xl border border-blue-200 bg-blue-50 p-3.5 text-xs leading-relaxed text-blue-900"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
                <span>{demoNotice}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#1E3A8A] to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:brightness-105"
            >
              Verify OTP (UI Preview)
            </button>

            <button
              type="button"
              onClick={() => {
                setStep('request');
                setOtpDigits(['', '', '', '', '', '']);
                setOtpError('');
                setDemoNotice('');
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Change Mobile Number / Email
            </button>
          </form>
        </>
      )}

      <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
        Remembered your password?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#1E3A8A] transition-colors hover:text-emerald-600"
        >
          Back to Login
        </Link>
      </div>
    </AuthLayout>
  );
}
