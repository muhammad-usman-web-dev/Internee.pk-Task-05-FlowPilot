import SectionHeading from '../components/SectionHeading';

const steps = [
  {
    number: '01',
    title: 'Create your workspace',
    description: 'Set up your team and projects in a few minutes — no lengthy onboarding required.',
  },
  {
    number: '02',
    title: 'Build your workflow',
    description: 'Organize tasks into boards and automate the repetitive steps that slow your team down.',
  },
  {
    number: '03',
    title: 'Get work done',
    description: 'Collaborate, track progress, and improve continuously with visibility across every project.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-28 bg-slate-50">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          heading="Get started in minutes."
          align="center"
          className="mb-16"
        />

        <div className="relative grid sm:grid-cols-3 gap-10 sm:gap-6">
          <div
            className="hidden sm:block absolute top-6 left-[16.6%] right-[16.6%] h-px bg-slate-200"
            aria-hidden="true"
          />
          {steps.map((step) => (
            <div key={step.number} className="relative text-center sm:text-left">
              <div className="relative z-10 w-12 h-12 rounded-full bg-white border-2 border-brand-500 text-brand-600 font-bold text-sm flex items-center justify-center mx-auto sm:mx-0 mb-5">
                {step.number}
              </div>
              <h3 className="font-semibold text-lg text-ink mb-2">{step.title}</h3>
              <p className="text-ink2 text-sm leading-relaxed max-w-xs mx-auto sm:mx-0">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
