import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Phone,
  Mail,
  Building2,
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
 * Dedicated Distributor Registration Page (/register/distributor)
 * connected to BE.OKPAY FastAPI + PostgreSQL.
 */
export default function DistributorRegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    companyName: '',
    businessAddress: '',
    panNumber: '',
    state: '',
    district: '',
    city: '',
    pincode: '',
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
      companyName: validateRequired(formData.companyName, 'Company / Business Name'),
      businessAddress: validateRequired(formData.businessAddress, 'Business Address'),
      panNumber: validatePAN(formData.panNumber),
      state: validateRequired(formData.state, 'State'),
      district: validateRequired(formData.district, 'District'),
      city: validateRequired(formData.city, 'City'),
      pincode: validatePincode(formData.pincode),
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
        role: 'distributor',
        business_name: formData.companyName.trim(),
        pan_number: formData.panNumber.trim(),
        state: formData.state,
        district: formData.district.trim(),
        city: formData.city.trim(),
        address: formData.businessAddress.trim(),
        pincode: formData.pincode.trim(),
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Distributor registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      badge="Distributor Partner Program"
      sideTitle="Apply as a BE.OKPAY Distributor"
      sideSubtitle="Build and manage a regional network of retail agents with transparent commission visibility and business reporting."
      highlights={[
        'Onboard and manage unlimited retail agents across your region',
        'Access monthly commission reports and network analytics',
        'Dedicated onboarding review and partner support team',
      ]}
      maxWidth="max-w-7xl"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <BrandLogo />
        <Link
          to="/register/agent"
          className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-blue-100"
        >
          Looking for Agent Registration?
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Distributor Registration
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Provide your company and territory information to register as a BE.OKPAY Distributor.
        </p>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs leading-relaxed text-emerald-950">
        <ShieldAlert className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-700" />
        <div>
          <p className="font-bold">Distributor Approval &amp; Verification Notice</p>
          <p className="mt-0.5 text-emerald-900/90">
            Distributor approval is subject to business verification, PAN/KYC compliance review,
            and partner onboarding confirmation by the BE.OKPAY operations team.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="dist-fullName"
            name="fullName"
            label="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Authorized representative full name"
            icon={User}
            error={errors.fullName}
            required
          />

          <InputField
            id="dist-companyName"
            name="companyName"
            label="Company / Business Name"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="e.g., Horizon FinServe Pvt. Ltd."
            icon={Building2}
            error={errors.companyName}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="dist-mobile"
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
            id="dist-email"
            name="email"
            type="email"
            label="Email Address"
            value={formData.email}
            onChange={handleChange}
            placeholder="partner@company.com"
            icon={Mail}
            error={errors.email}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="dist-panNumber"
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
            id="dist-state"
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
            id="dist-district"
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
            id="dist-city"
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
            id="dist-pincode"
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
          id="dist-businessAddress"
          name="businessAddress"
          label="Business Address"
          value={formData.businessAddress}
          onChange={handleChange}
          placeholder="Office / Commercial Complex, Street, Area"
          rows={2}
          error={errors.businessAddress}
          required
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <PasswordField
            id="dist-password"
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
            id="dist-confirmPassword"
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
              Submit Distributor Registration
            </>
          )}
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
        Already an approved Distributor?{' '}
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
