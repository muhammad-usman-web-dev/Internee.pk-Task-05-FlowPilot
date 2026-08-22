import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQItem from '../components/FAQItem';

const faqs = [
  {
    question: 'Is there a free trial?',
    answer: 'Yes. Every plan starts with a free 14-day trial and no credit card is required to sign up.',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes. You can cancel your subscription at any time from your account settings, with no cancellation fees.',
  },
  {
    question: 'Does FlowPilot support team collaboration?',
    answer: 'Yes. Comments, mentions, and activity updates are built into every task, so context never leaves the work.',
  },
  {
    question: 'Can I automate recurring tasks?',
    answer: 'Yes. The workflow builder lets you trigger recurring tasks, reminders, and status updates without writing code.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Yes. Data is encrypted in transit and at rest, and Business plans include SSO and advanced access controls.',
  },
  {
    question: 'Can I upgrade my plan later?',
    answer: 'Yes. You can move between plans at any time, and billing is prorated automatically for the change.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 sm:py-28 bg-white">
      <div className="max-w-content mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Support"
          heading="Frequently asked questions"
          align="center"
          className="mb-14"
        />

        <div className="max-w-2xl mx-auto border-t border-slate-200">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              id={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
