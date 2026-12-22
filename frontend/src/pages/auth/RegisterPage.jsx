import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { User, Phone, Mail, Lock, MapPin, UserPlus, AlertCircle, Loader2 } from 'lucide-react';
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
  validateRequired,
} from '../../utils/authValidation';
import { useAuth } from '../../context/AuthContext';

const USER_TYPE_OPTIONS = [
  { value: 'customer', label: 'Customer' },
  { value: 'agent', label: 'Agent / Retailer' },
  { value: 'distributor', label: 'Distributor' },
];

/**
 * General Account Registration Page (/register) connected to BE.OKPAY FastAPI + PostgreSQL.
 */
export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role');
  const defaultUserType = ['customer', 'agent', 'distributor'].includes(initialRole)
    ? initialRole
    : 'customer';

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
    state: '',
    district: '',
    city: '',
    address: '',
    pincode: '',
    userType: defaultUserType,
    acceptTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue =
      type === 'checkbox'
        ? checked
        : name === 'mobile' || name === 'pincode'
          ? value.replace(/\D/g, '')
          : value;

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
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.password, formData.confirmPassword),
      state: validateRequired(formData.state, 'State'),
      district: validateRequired(formData.district, 'District'),
      city: validateRequired(formData.city, 'City'),
      address: validateRequired(formData.address, 'Complete Address'),
      pincode: validatePincode(formData.pincode),
      userType: validateRequired(formData.userType, 'User Type'),
      acceptTerms: formData.acceptTerms
        ? ''
        : 'You must accept the Terms & Conditions and Privacy Policy to continue.',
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
        role: formData.userType,
        state: formData.state,
        district: formData.district.trim(),
        city: formData.city.trim(),
        address: formData.address.trim(),
        pincode: formData.pincode.trim(),
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      badge="Account Registration"
      sideTitle="Create Your BE.OKPAY Account"
      sideSubtitle="Join India’s modern digital payments portal for Banking, BBPS Bill Payments, Recharges, and Education services."
      maxWidth="max-w-7xl"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <BrandLogo />
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <Link
            to="/register/agent"
            className="rounded-lg bg-blue-50 px-3 py-1.5 text-[#1E3A8A] transition-colors hover:bg-blue-100"
          >
            Dedicated Agent Form
          </Link>
          <Link
            to="/register/distributor"
            className="rounded-lg bg-emerald-50 px-3 py-1.5 text-emerald-700 transition-colors hover:bg-emerald-100"
          >
            Dedicated Distributor Form
          </Link>
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Create Your Account
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Fill in your personal and address details below to register on BE.OKPAY.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="reg-fullName"
            name="fullName"
            label="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            icon={User}
            error={errors.fullName}
            required
          />

          <SelectField
            id="reg-userType"
            name="userType"
            label="User Type"
            value={formData.userType}
            onChange={handleChange}
            options={USER_TYPE_OPTIONS}
            placeholder="Select user type"
            error={errors.userType}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="reg-mobile"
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
            id="reg-email"
            name="email"
            type="email"
            label="Email Address"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            icon={Mail}
            error={errors.email}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <PasswordField
            id="reg-password"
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
            id="reg-confirmPassword"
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            id="reg-state"
            name="state"
            label="State"
            value={formData.state}
            onChange={handleChange}
            options={INDIAN_STATES}
            placeholder="Select state / UT"
            error={errors.state}
            required
          />

          <InputField
            id="reg-district"
            name="district"
            label="District"
            value={formData.district}
            onChange={handleChange}
            placeholder="Enter district"
            icon={MapPin}
            error={errors.district}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            id="reg-city"
            name="city"
            label="City"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city / town"
            icon={MapPin}
            error={errors.city}
            required
          />

          <InputField
            id="reg-pincode"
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
          id="reg-address"
          name="address"
          label="Complete Address"
          value={formData.address}
          onChange={handleChange}
          placeholder="House / Shop No., Street, Landmark, Area"
          rows={2}
          error={errors.address}
          required
        />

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
              Creating Account...
            </>
          ) : (
            <>
              <UserPlus className="h-4 w-4" />
              Register Account
            </>
          )}
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
        Already have an account?{' '}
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
