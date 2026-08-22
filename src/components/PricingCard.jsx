import Button from './Button';

export default function PricingCard({ plan, price, unit, description, features, cta, popular, custom }) {
  return (
    <div
      className={`relative rounded-2xl p-8 flex flex-col h-full transition-shadow duration-200 ${
        popular
          ? 'bg-ink text-white shadow-card ring-1 ring-ink'
          : 'bg-white border border-slate-200 hover:shadow-card'
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 text-white text-xs font-semibold px-3 py-1">
          Most Popular
        </span>
      )}

      <h3 className={`font-semibold text-lg ${popular ? 'text-white' : 'text-ink'}`}>{plan}</h3>
      <p className={`mt-1.5 text-sm ${popular ? 'text-slate-300' : 'text-ink2'}`}>{description}</p>

      <div className="mt-6 flex items-baseline gap-1.5">
        <span className={`font-bold text-4xl tracking-tight ${popular ? 'text-white' : 'text-ink'}`}>
          {custom ? price : `$${price}`}
        </span>
        {!custom && <span className={`text-sm ${popular ? 'text-slate-300' : 'text-ink2'}`}>{unit}</span>}
      </div>

      <ul className="mt-7 space-y-3 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className={`shrink-0 mt-0.5 ${popular ? 'text-brand-300' : 'text-brand-600'}`}
              aria-hidden="true"
            >
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={popular ? 'text-slate-200' : 'text-ink2'}>{f}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={popular ? 'onDark' : 'secondary'}
        className="mt-8 w-full"
      >
        {cta}
      </Button>
    </div>
  );
}
