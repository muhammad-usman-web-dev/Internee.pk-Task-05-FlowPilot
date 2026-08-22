import { useEffect, useRef, useState } from 'react';
import Button from './Button';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function DemoModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    dialogRef.current?.querySelector('input')?.focus();
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const setField = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) validate({ ...values, [field]: e.target.value });
  };

  function validate(current = values) {
    const next = {};
    if (current.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!emailPattern.test(current.email.trim())) next.email = 'Enter a valid work email.';
    if (current.message.trim().length < 10) next.message = 'Tell us a little about your team (10+ characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) {
      setStatus('idle');
      return;
    }
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  }

  function handleClose() {
    setValues({ name: '', email: '', message: '' });
    setErrors({});
    setStatus('idle');
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        className="relative w-full max-w-md rounded-2xl bg-white shadow-card p-7 sm:p-8 max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={handleClose}
          aria-label="Close dialog"
          className="focus-ring absolute top-4 right-4 rounded p-1.5 text-ink2 hover:text-ink transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 id="demo-modal-title" className="font-semibold text-xl text-ink mb-2">Request received</h2>
            <p className="text-ink2 text-sm leading-relaxed mb-7">
              A member of our team will reach out within one business day to schedule your demo.
            </p>
            <Button variant="primary" onClick={handleClose} className="w-full justify-center">Done</Button>
          </div>
        ) : (
          <>
            <h2 id="demo-modal-title" className="font-semibold text-xl text-ink mb-1.5">Book a demo</h2>
            <p className="text-ink2 text-sm mb-6">See FlowPilot working with your team's real workflow.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-4">
                <label htmlFor="demo-name" className="block text-sm font-medium text-ink mb-1.5">Name</label>
                <input
                  id="demo-name"
                  type="text"
                  value={values.name}
                  onChange={setField('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'demo-name-error' : undefined}
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors ${
                    errors.name
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-200 focus:ring-brand-200 focus:border-brand-500'
                  }`}
                />
                {errors.name && <p id="demo-name-error" className="text-xs text-rose-600 mt-1.5">{errors.name}</p>}
              </div>

              <div className="mb-4">
                <label htmlFor="demo-email" className="block text-sm font-medium text-ink mb-1.5">Work email</label>
                <input
                  id="demo-email"
                  type="email"
                  value={values.email}
                  onChange={setField('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'demo-email-error' : undefined}
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors ${
                    errors.email
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-200 focus:ring-brand-200 focus:border-brand-500'
                  }`}
                />
                {errors.email && <p id="demo-email-error" className="text-xs text-rose-600 mt-1.5">{errors.email}</p>}
              </div>

              <div className="mb-6">
                <label htmlFor="demo-message" className="block text-sm font-medium text-ink mb-1.5">What does your team need help with?</label>
                <textarea
                  id="demo-message"
                  rows="3"
                  value={values.message}
                  onChange={setField('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'demo-message-error' : undefined}
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 transition-colors ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-200 focus:ring-brand-200 focus:border-brand-500'
                  }`}
                />
                {errors.message && <p id="demo-message-error" className="text-xs text-rose-600 mt-1.5">{errors.message}</p>}
              </div>

              <Button
                type="submit"
                variant="primary"
                disabled={status === 'loading'}
                className="w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Sending…' : 'Request demo'}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
