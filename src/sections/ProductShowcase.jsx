import SectionHeading from '../components/SectionHeading';

const columns = [
  {
    title: 'To do',
    tint: 'bg-slate-100 text-ink2',
    cards: [
      { name: 'Migrate billing to new API', tag: 'Engineering', tagColor: 'bg-brand-50 text-brand-700' },
      { name: 'Write Q3 investor update', tag: 'Leadership', tagColor: 'bg-slate-100 text-ink2' },
    ],
  },
  {
    title: 'In progress',
    tint: 'bg-amber-50 text-amber-700',
    cards: [
      { name: 'Design new onboarding flow', tag: 'Design', tagColor: 'bg-rose-50 text-rose-600' },
      { name: 'Automate weekly report emails', tag: 'Ops', tagColor: 'bg-emerald-50 text-emerald-700' },
      { name: 'Client feedback review', tag: 'Success', tagColor: 'bg-amber-50 text-amber-700' },
    ],
  },
  {
    title: 'Done',
    tint: 'bg-emerald-50 text-emerald-700',
    cards: [
      { name: 'Launch pricing page v2', tag: 'Marketing', tagColor: 'bg-brand-50 text-brand-700' },
      { name: 'Set up staging environment', tag: 'Engineering', tagColor: 'bg-brand-50 text-brand-700' },
    ],
  },
];

const team = [
  { initials: 'JL', color: 'bg-brand-500' },
  { initials: 'MK', color: 'bg-emerald-500' },
  { initials: 'AS', color: 'bg-amber-500' },
  { initials: 'RT', color: 'bg-rose-500' },
];

export default function ProductShowcase() {
  return (
    <section className="py-24 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Inside FlowPilot"
          heading="See your work clearly."
          subtext="A single board that shows exactly what's moving, what's stuck, and who's on it."
          align="center"
          className="mb-16"
        />

        <div className="rounded-2xl border border-slate-200 bg-white shadow-card overflow-hidden">
          {/* top bar */}
          <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-100 bg-slate-50">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
              <span className="ml-3 text-sm font-medium text-ink hidden sm:inline">Product Launch workspace</span>
            </div>
            <div className="flex items-center -space-x-2">
              {team.map((m) => (
                <div
                  key={m.initials}
                  className={`w-7 h-7 rounded-full ${m.color} text-white text-[11px] font-semibold flex items-center justify-center ring-2 ring-white`}
                >
                  {m.initials}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* sidebar */}
            <div className="hidden lg:flex flex-col gap-1 w-48 shrink-0 border-r border-slate-100 p-4">
              {[
                { label: 'Overview', active: false },
                { label: 'Task board', active: true },
                { label: 'Automations', active: false },
                { label: 'Team', active: false },
                { label: 'Reports', active: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`text-sm px-3 py-2 rounded-lg ${
                    item.active ? 'bg-brand-50 text-brand-700 font-medium' : 'text-ink2'
                  }`}
                >
                  {item.label}
                </div>
              ))}

              <div className="mt-6 rounded-xl bg-slate-50 p-4">
                <p className="text-[10px] uppercase tracking-wide text-ink2 mb-2">Sprint progress</p>
                <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full w-[64%] rounded-full bg-brand-500" />
                </div>
                <p className="text-xs text-ink2 mt-2">64% complete</p>
              </div>
            </div>

            {/* board */}
            <div className="flex-1 p-5 sm:p-7">
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-[11px] uppercase tracking-wide text-ink2">Active tasks</p>
                  <p className="text-xl font-bold text-ink mt-1">128</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-[11px] uppercase tracking-wide text-ink2">Completed this week</p>
                  <p className="text-xl font-bold text-ink mt-1">47</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-[11px] uppercase tracking-wide text-ink2">Active automations</p>
                  <p className="text-xl font-bold text-ink mt-1">12</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {columns.map((col) => (
                  <div key={col.title}>
                    <div className={`inline-flex items-center rounded-full text-xs font-semibold px-2.5 py-1 mb-3 ${col.tint}`}>
                      {col.title}
                    </div>
                    <div className="space-y-2.5">
                      {col.cards.map((c) => (
                        <div key={c.name} className="rounded-xl border border-slate-100 bg-white p-3 shadow-soft">
                          <p className="text-xs font-medium text-ink leading-snug">{c.name}</p>
                          <span className={`inline-flex mt-2.5 text-[10px] font-medium px-2 py-0.5 rounded-full ${c.tagColor}`}>
                            {c.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
