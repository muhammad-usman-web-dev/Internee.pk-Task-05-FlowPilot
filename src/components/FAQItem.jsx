export default function FAQItem({ question, answer, isOpen, onToggle, id }) {
  const panelId = `faq-panel-${id}`;
  const buttonId = `faq-button-${id}`;

  return (
    <div className={`faq-item border-b border-slate-200 ${isOpen ? 'open' : ''}`}>
      <h3>
        <button
          id={buttonId}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="focus-ring w-full flex items-center justify-between gap-6 py-5 text-left rounded"
        >
          <span className="font-medium text-ink text-[0.95rem] sm:text-base">{question}</span>
          <svg
            className="faq-chevron shrink-0"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} className="faq-panel">
        <div>
          <p className="pb-5 text-ink2 text-sm leading-relaxed max-w-2xl">{answer}</p>
        </div>
      </div>
    </div>
  );
}
