/**
 * Pure frontend validation utilities for BE.OKPAY Authentication & Registration UI.
 * Never persists passwords, OTPs, or sensitive user fields to browser storage.
 */

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const PINCODE_REGEX = /^\d{6}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

export function validateEmail(email) {
  const value = (email || '').trim();
  if (!value) return 'Email address is required.';
  if (!EMAIL_REGEX.test(value)) return 'Please enter a valid email address.';
  return '';
}

export function validateIndianMobile(mobile) {
  const value = (mobile || '').trim();
  if (!value) return 'Mobile number is required.';
  if (!INDIAN_MOBILE_REGEX.test(value)) {
    return 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  return '';
}

export function validateEmailOrMobile(identifier) {
  const value = (identifier || '').trim();
  if (!value) return 'Email address or 10-digit mobile number is required.';
  if (value.includes('@')) {
    return EMAIL_REGEX.test(value) ? '' : 'Please enter a valid email address.';
  }
  if (/^\d+$/.test(value)) {
    return INDIAN_MOBILE_REGEX.test(value)
      ? ''
      : 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  return 'Enter a valid email address or 10-digit Indian mobile number.';
}

export function validatePassword(password) {
  const value = password || '';
  if (!value) return 'Password is required.';
  if (value.length < 8) return 'Password must be at least 8 characters long.';
  return '';
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return 'Please confirm your password.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return '';
}

export function validatePincode(pincode) {
  const value = (pincode || '').trim();
  if (!value) return 'Pincode is required.';
  if (!PINCODE_REGEX.test(value)) return 'Enter a valid 6-digit Indian pincode.';
  return '';
}

export function validatePAN(pan) {
  const value = (pan || '').trim().toUpperCase();
  if (!value) return 'PAN number is required.';
  if (!PAN_REGEX.test(value)) return 'Enter a valid 10-character PAN (e.g., ABCDE1234F).';
  return '';
}

export function validateRequired(value, label) {
  if (!(value || '').trim()) return `${label} is required.`;
  return '';
}
