import { Target, Eye, HeartHandshake, CheckCircle2, Building2 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { ABOUT_CONTENT } from '../../data/homeData';

/**
 * About Us section covering Who We Are, Company Introduction,
 * Our Mission, Our Vision, Core Values, and Why Choose BE.OKPAY.
 */
export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About BE.OKPAY"
          title="Building Reliable Digital Payment Infrastructure for India"
          subtitle="A modern fintech platform uniting everyday payments, business settlements, and assisted retail financial services."
        />

        {/* Top Row: Who We Are & Company Introduction + Why Choose BE.OKPAY */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200/80 bg-linear-to-br from-blue-50/70 via-white to-emerald-50/40 p-7 shadow-sm sm:p-9 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white">
              <Building2 className="h-4 w-4" />
              Who We Are
            </div>

            <h3 className="mt-5 text-2xl font-bold text-slate-900">
              Empowering Digital Commerce at Every Counter
            </h3>

            <p className="mt-4 text-base leading-relaxed text-slate-700">
              {ABOUT_CONTENT.whoWeAre}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {ABOUT_CONTENT.companyIntro}
            </p>

            {/* Mission & Vision Cards */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2.5 text-blue-700">
                  <Target className="h-5 w-5" />
                  <h4 className="text-base font-bold text-slate-900">Our Mission</h4>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2.5 text-emerald-600">
                  <Eye className="h-5 w-5" />
                  <h4 className="text-base font-bold text-slate-900">Our Vision</h4>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel: Core Values & Why Choose BE.OKPAY */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* Core Values */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Core Values</h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_CONTENT.coreValues.map((value) => (
                  <div
                    key={value.title}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                  >
                    <h4 className="text-sm font-bold text-slate-900">{value.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose BE.OKPAY */}
            <div className="rounded-3xl bg-linear-to-br from-blue-950 via-blue-900 to-slate-900 p-7 text-white shadow-lg">
              <h3 className="text-lg font-bold text-white">Why Choose BE.OKPAY</h3>
              <ul className="mt-4 space-y-3">
                {ABOUT_CONTENT.whyChooseHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-blue-100">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
