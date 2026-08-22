import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';

const testimonials = [
  {
    quote: 'We replaced four separate tools with FlowPilot in a single week. Our whole team actually knows what everyone else is working on now.',
    name: 'Jordan Lee',
    title: 'Head of Operations',
    company: 'Northwind',
    initials: 'JL',
  },
  {
    quote: 'The automation builder is the first one I\u2019ve used that a non-engineer can actually set up without help.',
    name: 'Maya Kessler',
    title: 'Founder',
    company: 'Brightpath Studio',
    initials: 'MK',
  },
  {
    quote: 'As an agency running a dozen client projects at once, the reporting dashboards alone paid for the switch.',
    name: 'Adrian Solis',
    title: 'Project Manager',
    company: 'Halcyon Digital',
    initials: 'AS',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 sm:py-28 bg-white">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Customers"
          heading="Loved by teams that move fast."
          align="center"
          className="mb-16"
        />

        <div className="grid sm:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
