import { useEffect, useState } from 'react';
import Logo from './Logo';
import Button from './Button';

const links = [
  { label: 'Product', href: '#features' },
  { label: 'Solutions', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-shadow duration-200 bg-white/90 backdrop-blur ${
        scrolled ? 'shadow-soft' : ''
      }`}
    >
      <nav className="max-w-content mx-auto px-5 sm:px-8 h-16 flex items-center justify-between" aria-label="Primary">
        <Logo />

        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium text-ink2">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="hover:text-ink transition-colors focus-ring rounded">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a href="#" className="text-sm font-medium text-ink2 hover:text-ink transition-colors focus-ring rounded px-2 py-2">
            Log in
          </a>
          <Button variant="primary" size="md">Start Free Trial</Button>
        </div>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden focus-ring rounded p-1.5"
          aria-controls="mobile-nav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      <div id="mobile-nav" className={`mobile-nav lg:hidden border-t border-slate-100 bg-white ${menuOpen ? 'open' : ''}`}>
        <ul className="px-5 py-4 flex flex-col gap-1 text-base">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} onClick={closeMenu} className="block py-2.5 text-ink2 focus-ring rounded">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2 flex flex-col gap-2.5">
            <a href="#" onClick={closeMenu} className="text-center py-2.5 text-ink2 font-medium focus-ring rounded">
              Log in
            </a>
            <Button variant="primary" size="lg" className="w-full" onClick={closeMenu}>
              Start Free Trial
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
