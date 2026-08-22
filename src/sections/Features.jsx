import SectionHeading from '../components/SectionHeading';

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-28 bg-slate-50">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Product"
          heading="One workspace. Endless possibilities."
          subtext="Everything your team needs to plan, execute, and improve work."
          align="center"
          className="mb-16"
        />

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Large featured block */}
          <div className="lg:col-span-2 lg:row-span-2 rounded-2xl bg-white border border-slate-200 p-8 flex flex-col">
            <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center mb-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="2" stroke="#4F46E5" strokeWidth="1.8" />
                <path d="M3 9h18M8 4v5" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="font-semibold text-xl text-ink mb-2">Project Management</h3>
            <p className="text-ink2 text-sm leading-relaxed max-w-sm mb-6">
              Plan projects, assign tasks, and track progress from a single board your whole team can see.
            </p>
            <div className="mt-auto rounded-xl border border-slate-100 bg-slate-50 p-4 space-y-2.5">
              {['Onboarding revamp', 'Launch checklist', 'Q3 retrospective'].map((t, i) => (
                <div key={t} className="flex items-center gap-3 bg-white rounded-lg px-3 py-2 border border-slate-100">
                  <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-amber-400' : i === 1 ? 'bg-brand-500' : 'bg-emerald-400'}`} />
                  <span className="text-xs text-ink2">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Automation */}
          <div className="rounded-2xl bg-white border border-slate-200 p-7">
            <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center mb-5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg text-ink mb-2">Workflow Automation</h3>
            <p className="text-ink2 text-sm leading-relaxed">
              Automate repetitive processes without complicated setup — no code required.
            </p>
          </div>

          {/* Collaboration */}
          <div className="rounded-2xl bg-ink text-white p-7">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center mb-5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M8 12h8M8 16h5M21 12c0 4.4-4 8-9 8a9.7 9.7 0 01-4-.8L3 20l1-3.5A7.9 7.9 0 013 12c0-4.4 4-8 9-8s9 3.6 9 8z" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Team Collaboration</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Keep conversations, updates, and decisions connected to the work itself.
            </p>
          </div>

          {/* Analytics */}
          <div className="lg:col-span-1 rounded-2xl bg-white border border-slate-200 p-7">
            <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center mb-5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 20V10M12 20V4M20 20v-7" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg text-ink mb-2">Analytics</h3>
            <p className="text-ink2 text-sm leading-relaxed">
              Understand team performance with clear dashboards and reports.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
