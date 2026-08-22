const companies = ['Northwind', 'Vertex Labs', 'Halcyon', 'Brightpath', 'Ledger & Co', 'Solace'];
const metrics = [
  { value: '10,000+', label: 'teams onboarded' },
  { value: '98%', label: 'customer satisfaction' },
  { value: '2M+', label: 'tasks completed' },
];

export default function TrustSection() {
  return (
    <section className="py-14 border-y border-slate-100">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-ink2 mb-8">
          Trusted by modern teams worldwide
        </p>

        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 mb-12">
          {companies.map((c) => (
            <span key={c} className="text-ink2/60 font-semibold text-lg tracking-tight select-none">
              {c}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 max-w-lg mx-auto gap-6 text-center">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="font-bold text-2xl sm:text-3xl text-ink">{m.value}</p>
              <p className="text-xs sm:text-sm text-ink2 mt-1">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
