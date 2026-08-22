import Button from '../components/Button';
import DashboardPreview from '../components/DashboardPreview';

export default function Hero({ onBookDemo }) {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-[560px] -z-10"
        style={{ background: 'radial-gradient(60% 60% at 50% 0%, #EEF2FF 0%, rgba(255,255,255,0) 70%)' }}
        aria-hidden="true"
      />

      <div className="max-w-content mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-50 text-brand-700 text-xs font-semibold px-3.5 py-1.5">
            The smarter way to work
          </span>

          <h1 className="mt-6 font-sans font-extrabold text-[2.6rem] leading-[1.08] sm:text-[3.4rem] sm:leading-[1.06] tracking-tight text-ink">
            Work smarter.
            <br />
            Move faster.
          </h1>

          <p className="mt-6 text-lg text-ink2 leading-relaxed max-w-lg">
            FlowPilot brings your projects, tasks, automation, and team collaboration into one
            powerful workspace.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button variant="primary" size="lg">Start Free Trial</Button>
            <Button variant="secondary" size="lg" onClick={onBookDemo}>Book a Demo</Button>
          </div>

          <p className="mt-5 text-sm text-ink2">No credit card required · Free 14-day trial</p>
        </div>

        <div className="relative">
          <div
            className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-brand-100 to-transparent opacity-60"
            aria-hidden="true"
          />
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
