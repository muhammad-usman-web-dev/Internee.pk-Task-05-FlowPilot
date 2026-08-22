import SectionHeading from '../components/SectionHeading';

const benefits = [
  {
    title: 'Organize',
    description: 'Keep projects and tasks in one place, instead of scattered across five different tools.',
    icon: (
      <path d="M4 6h16M4 12h16M4 18h10" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" />
    ),
  },
  {
    title: 'Automate',
    description: 'Remove repetitive work with simple, no-code workflows your team sets up in minutes.',
    icon: (
      <path
        d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
        stroke="#4F46E5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: 'Collaborate',
    description: 'Keep everyone aligned with real-time visibility into who is doing what, and when.',
    icon: (
      <path
        d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
        stroke="#4F46E5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

export default function ValueProp() {
  return (
    <section className="py-24 sm:py-28 bg-white">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why FlowPilot"
          heading="Everything your team needs. Nothing it doesn't."
          subtext="Most teams stitch together separate tools for projects, communication, and automation. FlowPilot replaces the stitching with one connected workspace."
          align="center"
          className="mb-16"
        />

        <div className="grid sm:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="text-center px-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {b.icon}
                </svg>
              </div>
              <h3 className="font-semibold text-lg text-ink mb-2">{b.title}</h3>
              <p className="text-ink2 text-sm leading-relaxed max-w-xs mx-auto">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
