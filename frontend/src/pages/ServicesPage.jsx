import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, X, SlidersHorizontal, ShieldAlert } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES_LIST,
  HASH_TO_CATEGORY,
} from '../data/servicesData';
import ServiceCard, { SERVICE_ICON_MAP } from '../components/services/ServiceCard';
import ServiceDetailModal from '../components/services/ServiceDetailModal';

const BAND_BACKGROUNDS = {
  white: 'bg-white',
  tinted: 'bg-[#F3F7FD]',
  'tinted-deep': 'bg-[#EDF2FA]',
};

/**
 * Dedicated BE.OKPAY Services Page (/services) featuring full-width alternating
 * service bands (Banking, BBPS Bill Payments, Recharge, Micro ATM & mPOS, Education),
 * search & category filters, and an interactive preview modal.
 */
export default function ServicesPage() {
  const { hash } = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(() => HASH_TO_CATEGORY[hash] || 'all');
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (hash && HASH_TO_CATEGORY[hash]) {
      setActiveCategory(HASH_TO_CATEGORY[hash]);
    }
  }, [hash]);

  const categoryCounts = useMemo(() => {
    const counts = { all: SERVICES_LIST.length };
    for (const service of SERVICES_LIST) {
      counts[service.category] = (counts[service.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return SERVICES_LIST.filter((service) => {
      const matchesCategory =
        activeCategory === 'all' || service.category === activeCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        service.name.toLowerCase().includes(normalizedQuery) ||
        service.shortDescription.toLowerCase().includes(normalizedQuery) ||
        service.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        (service.features &&
          service.features.some((f) => f.toLowerCase().includes(normalizedQuery)))
      );
    });
  }, [searchQuery, activeCategory]);

  const groupedSections = useMemo(() => {
    const categoryMeta = SERVICE_CATEGORIES.filter((cat) => cat.id !== 'all');

    return categoryMeta
      .map((cat) => ({
        ...cat,
        items: filteredServices.filter((service) => service.category === cat.id),
      }))
      .filter((section) => section.items.length > 0);
  }, [filteredServices]);

  const hasActiveFilters = searchQuery.trim() !== '' || activeCategory !== 'all';

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  return (
    <div className="bg-white">
      {/* Top Centered Hero Header */}
      <section className="bg-white pb-10 pt-12 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E3A8A]">
            Our Services
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-emerald-600 sm:text-4xl lg:text-[2.75rem]">
            One Platform, Multiple Solutions
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            BE.OKPAY provides a comprehensive suite of fintech services designed to empower
            retailers, distributors, and entrepreneurs. From banking services to utility payments,
            we bring every essential payment solution onto one platform.
          </p>

          {/* Subtle Demo Notice Pill */}
          <div className="mx-auto mt-6 inline-flex max-w-2xl items-center gap-2 rounded-full border border-amber-200/90 bg-amber-50/90 px-4 py-1.5 text-xs font-medium text-amber-900">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span>
              All services are marked <strong>Coming Soon</strong> pending approved payment service
              provider (PSP) API integration.
            </span>
          </div>
        </div>

        {/* Clean Search & Category Filter Bar */}
        <div className="mx-auto mt-9 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFD] p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
              {/* Search Box */}
              <div className="relative flex-1 lg:max-w-sm">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services (AEPS, Electricity, Micro ATM, Fees)..."
                  aria-label="Search payment services"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Category Filter Pills */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Service categories"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-[#1E3A8A] text-white shadow-sm'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50/60 hover:text-[#1E3A8A]'
                      }`}
                    >
                      <span>{category.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {categoryCounts[category.id] || 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Results Counter & Clear Button */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#1E3A8A]" />
                <span>
                  Showing <strong className="text-slate-900">{filteredServices.length}</strong> of{' '}
                  <strong className="text-slate-900">{SERVICES_LIST.length}</strong> digital
                  services
                </span>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold text-[#1E3A8A] transition-colors hover:bg-blue-50"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Full-Width Service Category Bands */}
      {groupedSections.length === 0 ? (
        <section className="bg-[#F3F7FD] py-20">
          <div className="mx-auto max-w-lg px-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1E3A8A] text-white shadow-md">
              <Search className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">No matching services found</h2>
            <p className="mt-2 text-sm text-slate-600">
              We couldn&apos;t find any services matching &ldquo;{searchQuery}&rdquo;. Try a
              different keyword or reset filters to view all BE.OKPAY services.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-950"
            >
              Clear Filters
            </button>
          </div>
        </section>
      ) : (
        <div>
          {groupedSections.map((section) => {
            const SectionIcon = SERVICE_ICON_MAP[section.sectionIcon];
            const bandBgClass = BAND_BACKGROUNDS[section.bandBg] || 'bg-white';

            return (
              <section
                key={section.id}
                id={section.id}
                className={`${bandBgClass} scroll-mt-20 py-16 sm:py-20`}
              >
                <div className={`mx-auto ${section.containerWidth} px-4 sm:px-6 lg:px-8`}>
                  {/* Centered Section Badge + Heading + Description */}
                  <div className="mx-auto max-w-2xl text-center">
                    {SectionIcon && (
                      <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-full bg-[#1E3A8A] text-white shadow-md shadow-blue-900/20">
                        <SectionIcon className="h-6 w-6" />
                      </div>
                    )}

                    <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                      {section.sectionTitle}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {section.sectionDescription}
                    </p>
                  </div>

                  {/* Section Cards Grid */}
                  <div className={`mt-11 grid grid-cols-1 gap-6 ${section.gridCols}`}>
                    {section.items.map((service) => (
                      <ServiceCard
                        key={service.id}
                        service={service}
                        variant={section.cardVariant}
                        onExplore={setSelectedService}
                      />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Interactive Service Information & Demo Preview Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
