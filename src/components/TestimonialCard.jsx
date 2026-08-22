export default function TestimonialCard({ quote, name, title, company, initials }) {
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col h-full hover:shadow-card transition-shadow duration-200">
      <svg width="28" height="20" viewBox="0 0 28 20" fill="none" aria-hidden="true" className="text-brand-200 mb-4">
        <path
          d="M0 20V11.6C0 4.8 4 0.4 10.8 0L11.6 3.2C7.6 4 5.6 6.4 5.2 9.6H10.8V20H0ZM16 20V11.6C16 4.8 20 0.4 26.8 0L27.6 3.2C23.6 4 21.6 6.4 21.2 9.6H26.8V20H16Z"
          fill="currentColor"
        />
      </svg>
      <blockquote className="text-ink text-[0.95rem] leading-relaxed flex-1">{quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-semibold shrink-0">
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{name}</p>
          <p className="text-xs text-ink2">
            {title} · {company}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
