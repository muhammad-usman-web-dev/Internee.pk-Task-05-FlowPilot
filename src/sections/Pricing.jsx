import SectionHeading from '../components/SectionHeading';
import PricingCard from '../components/PricingCard';

const plans = [
  {
    plan: 'Starter',
    description: 'For individuals and small teams.',
    price: '9',
    unit: '/ user / month',
    features: ['Up to 10 projects', 'Basic automation', 'Task boards & timelines', 'Email support'],
    cta: 'Start Free Trial',
  },
  {
    plan: 'Team',
    description: 'For growing teams.',
    price: '19',
    unit: '/ user / month',
    features: [
      'Unlimited projects',
      'Advanced automation',
      'Team analytics dashboard',
      'Priority support',
      'Integrations included',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    plan: 'Business',
    description: 'For larger organizations.',
    price: 'Custom pricing',
    custom: true,
    features: [
      'Everything in Team',
      'Dedicated onboarding',
      'Advanced security & SSO',
      'Custom reporting',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-28 bg-slate-50">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Pricing"
          heading="Simple pricing that scales with you."
          align="center"
          className="mb-16"
        />

        <div className="grid sm:grid-cols-3 gap-6 sm:gap-6 sm:items-stretch pt-3">
          {plans.map((p) => (
            <PricingCard key={p.plan} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
