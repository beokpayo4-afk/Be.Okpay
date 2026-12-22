import { Link } from 'react-router-dom';

/**
 * Original BE.OKPAY brand emblem and wordmark.
 * Supports light (for white headers) and dark (for navy footers) variants.
 */
export default function BrandLogo({ variant = 'light', className = '' }) {
  const isDark = variant === 'dark';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group focus:outline-none ${className}`}
      aria-label="BE.OKPAY Home"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-blue-800 via-blue-700 to-blue-600 shadow-md shadow-blue-700/20 ring-1 ring-blue-500/30 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M8 8H18.5C22.4 8 25 10.1 25 13.3C25 15.3 23.8 16.9 21.9 17.6C24.4 18.4 26 20.3 26 22.9C26 26.5 23 28.8 18.8 28.8H8V8ZM13.3 16.2H17.8C19.4 16.2 20.4 15.4 20.4 14.1C20.4 12.8 19.4 12 17.8 12H13.3V16.2ZM13.3 24.8H18.2C20 24.8 21.1 23.9 21.1 22.5C21.1 21.1 20 20.2 18.2 20.2H13.3V24.8Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white shadow-sm">
          <svg
            viewBox="0 0 12 12"
            fill="none"
            className="h-2.5 w-2.5"
            aria-hidden="true"
          >
            <path
              d="M2.5 6.2L4.9 8.5L9.5 3.7"
              stroke="#FFFFFF"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>

      <div className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight">
          <span className={isDark ? 'text-white' : 'text-blue-950'}>BE.</span>
          <span className={isDark ? 'text-emerald-400' : 'text-emerald-600'}>OK</span>
          <span className={isDark ? 'text-blue-300' : 'text-blue-700'}>PAY</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Digital Fintech Portal
        </span>
      </div>
    </Link>
  );
}
