import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Phone,
  Mail,
  Store,
  CreditCard,
  MapPin,
  Lock,
  ShieldAlert,
  AlertCircle,
  UserPlus,
  Loader2,
} from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import BrandLogo from '../../components/common/BrandLogo';
import {
  InputField,
  PasswordField,
  SelectField,
  TextareaField,
} from '../../components/auth/FormField';
import {
  INDIAN_STATES,
  validateEmail,
  validateIndianMobile,
  validatePassword,
  validateConfirmPassword,
  validatePincode,
  validatePAN,
  validateRequired,
} from '../../utils/authValidation';
import { useAuth } from '../../context/AuthContext';

/**
 * Dedicated Agent / Retailer Registration Page (/register/agent)
 * connected to BE.OKPAY FastAPI + PostgreSQL.
 */
export default function AgentRegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    shopName: '',
    businessAddress: '',
    state: '',
    district: '',
    city: '',
    pincode: '',
    panNumber: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    let nextValue = type === 'checkbox' ? checked : value;

    if (name === 'mobile' || name === 'pincode') {
      nextValue = value.replace(/\D/g, '');
    } else if (name === 'panNumber') {
      nextValue = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    }

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (serverError) setServerError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    const nextErrors = {
      fullName: validateRequired(formData.fullName, 'Full Name'),
      mobile: validateIndianMobile(formData.mobile),
      email: validateEmail(formData.email),
      shopName: validateRequired(formData.shopName, 'Shop / Business Name'),
      businessAddress: validateRequired(formData.businessAddress, 'Business Address'),
      state: validateRequired(formData.state, 'State'),
      district: validateRequired(formData.district, 'District'),
      city: validateRequired(formData.city, 'City'),
      pincode: validatePincode(formData.pincode),
      panNumber: validatePAN(formData.panNumber),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.password, formData.confirmPassword),
      acceptTerms: formData.acceptTerms
        ? ''
        : 'You must accept the Terms & Conditions and Privacy Policy.',
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, msg]) => Boolean(msg))
    );

    if (Object.keys(filteredErrors).length > 0) {
      setErrors(filteredErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      await register({
        full_name: formData.fullName.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        password: formData.password,
        role: 'agent',
        business_name: formData.shopName.trim(),
        pan_number: formData.panNumber.trim(),
        state: formData.state,
        district: formData.district.trim(),
        city: formData.city.trim(),
        address: formData.businessAddress.trim(),
        pincode: formData.pincode.trim(),
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Agent registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      badge="Agent / Retailer Onboarding"
      sideTitle="Become a BE.OKPAY Retail Agent"
      sideSubtitle="Turn your retail store into a trusted digital banking, bill payment, and recharge center for your local community."
      highlights={[
        'Offer Banking, BBPS Bill Payments, Recharges & Education fees',
        'Dedicated Retailer Dashboard with organized transaction tracking',
        'Structured KYC & business verification prior to live activation',
      ]}
      maxWidth="max-w-7xl"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <BrandLogo />
        <Link
          to="/register/distributor"
          className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
        >
          Looking for Distributor Registration?
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Agent / Retailer Registration
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Submit your personal and retail outlet details to register as a BE.OKPAY Agent.
        </p>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-xs leading-relaxed text-blue-950">
        <ShieldAlert className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1E3A8A]" />
        <div>
          <p className="font-bold">KYC &amp; Business Verification Notice</p>
          <p className="mt-0.5 text-blue-900/90">
            KYC documentation and business address verification may be required before agent
            services and live payment APIs are activated on your account.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="agent-fullName"
            name="fullName"
            label="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Authorized proprietor full name"
            icon={User}
            error={errors.fullName}
            required
          />

          <InputField
            id="agent-shopName"
            name="shopName"
            label="Shop / Business Name"
            value={formData.shopName}
            onChange={handleChange}
            placeholder="e.g., Sharma Digital Seva Kendra"
            icon={Store}
            error={errors.shopName}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="agent-mobile"
            name="mobile"
            type="tel"
            label="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="10-digit Indian mobile number"
            icon={Phone}
            maxLength={10}
            error={errors.mobile}
            required
          />

          <InputField
            id="agent-email"
            name="email"
            type="email"
            label="Email Address"
            value={formData.email}
            onChange={handleChange}
            placeholder="agent@business.com"
            icon={Mail}
            error={errors.email}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="agent-panNumber"
            name="panNumber"
            label="PAN Number"
            value={formData.panNumber}
            onChange={handleChange}
            placeholder="e.g., ABCDE1234F"
            icon={CreditCard}
            maxLength={10}
            error={errors.panNumber}
            required
          />

          <SelectField
            id="agent-state"
            name="state"
            label="State"
            value={formData.state}
            onChange={handleChange}
            options={INDIAN_STATES}
            placeholder="Select state / UT"
            error={errors.state}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <InputField
            id="agent-district"
            name="district"
            label="District"
            value={formData.district}
            onChange={handleChange}
            placeholder="Enter district"
            icon={MapPin}
            error={errors.district}
            required
          />

          <InputField
            id="agent-city"
            name="city"
            label="City"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city"
            icon={MapPin}
            error={errors.city}
            required
          />

          <InputField
            id="agent-pincode"
            name="pincode"
            label="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            placeholder="6-digit pincode"
            maxLength={6}
            error={errors.pincode}
            required
          />
        </div>

        <TextareaField
          id="agent-businessAddress"
          name="businessAddress"
          label="Business Address"
          value={formData.businessAddress}
          onChange={handleChange}
          placeholder="Shop No., Market / Road, Landmark, Area"
          rows={2}
          error={errors.businessAddress}
          required
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <PasswordField
            id="agent-password"
            name="password"
            label="Password"
            value={formData.password}
            onChange={handleChange}
            icon={Lock}
            autoComplete="new-password"
            error={errors.password}
            required
          />

          <PasswordField
            id="agent-confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
            icon={Lock}
            autoComplete="new-password"
            error={errors.confirmPassword}
            required
          />
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            <span>
              I agree to BE.OKPAY&apos;s{' '}
              <Link
                to="/terms-and-conditions"
                className="font-semibold text-[#1E3A8A] hover:underline"
              >
                Terms &amp; Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy-policy" className="font-semibold text-[#1E3A8A] hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.acceptTerms}</span>
            </p>
          )}
        </div>

        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs leading-relaxed text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{serverError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#1E3A8A] to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Registration...
            </>
          ) : (
            <>
              <UserPlus className="h-4 w-4" />
              Submit Agent Registration
            </>
          )}
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
        Already registered as an Agent?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#1E3A8A] transition-colors hover:text-emerald-600"
        >
          Login
        </Link>
      </div>
    </AuthLayout>
  );
}
