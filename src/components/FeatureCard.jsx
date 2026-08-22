export default function FeatureCard({ icon, title, description, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-7 hover:border-brand-200 hover:shadow-card transition-all duration-200 ${className}`}
    >
      <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="font-semibold text-lg text-ink mb-2">{title}</h3>
      <p className="text-ink2 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
