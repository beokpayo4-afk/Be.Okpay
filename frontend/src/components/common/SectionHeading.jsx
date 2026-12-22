/**
 * Consistent section heading with eyebrow pill, title, and optional subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : 'text-left'}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            isDark
              ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30'
              : 'bg-blue-50 text-blue-700 ring-1 ring-blue-200/80'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? 'bg-emerald-400' : 'bg-emerald-500'
            }`}
          />
          {eyebrow}
        </span>
      )}

      <h2
        className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
