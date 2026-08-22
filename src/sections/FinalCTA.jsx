import Button from '../components/Button';

export default function FinalCTA({ onBookDemo }) {
  return (
    <section className="py-24 sm:py-28 bg-ink relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{ background: 'radial-gradient(50% 60% at 50% 0%, #4338CA 0%, rgba(15,23,42,0) 70%)' }}
        aria-hidden="true"
      />
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <h2 className="font-sans font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-white">
          Ready to simplify the way your team works?
        </h2>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
          Start your free trial today and see how much more your team can accomplish with FlowPilot.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button variant="onDark" size="lg">Start Free Trial</Button>
          <button
            type="button"
            onClick={onBookDemo}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 whitespace-nowrap px-6 py-3.5 text-[0.95rem] text-white border border-white/25 hover:border-white/50 hover:bg-white/5"
          >
            Book a Demo
          </button>
        </div>
      </div>
    </section>
  );
}
