export default function SectionHeading({
  eyebrow,
  heading,
  subtext,
  align = 'left',
  onDark = false,
  className = '',
}) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignClass} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
            onDark ? 'text-brand-300' : 'text-brand-600'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-sans font-bold text-3xl sm:text-4xl leading-tight tracking-tight ${
          onDark ? 'text-white' : 'text-ink'
        }`}
      >
        {heading}
      </h2>
      {subtext && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${onDark ? 'text-slate-300' : 'text-ink2'}`}>
          {subtext}
        </p>
      )}
    </div>
  );
}
