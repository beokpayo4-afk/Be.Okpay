import { Link } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';

/**
 * Clean placeholder view for routes scheduled for upcoming development phases
 * so all navigation links remain functional without dead ends.
 */
export default function ComingSoonPage({ title, description }) {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-linear-to-b from-blue-50/60 to-white px-4 py-20">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg shadow-blue-950/5 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-200">
          <Clock className="h-7 w-7" />
        </div>

        <span className="mt-5 inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
          Scheduled Next Phase
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">{title}</h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {description ||
            'This BE.OKPAY module is ready to be built in the next stage of frontend development once the homepage is approved.'}
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition-all hover:bg-blue-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
