import Logo from '../components/Logo';

const columns = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact', 'Partners'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Help Center', 'Blog', 'Community'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-content mx-auto px-5 sm:px-8 py-16 grid sm:grid-cols-2 lg:grid-cols-6 gap-10">
        <div className="lg:col-span-2">
          <Logo />
          <p className="text-ink2 text-sm mt-4 max-w-xs leading-relaxed">
            The workspace where startups and remote teams plan projects, automate busywork, and get more done together.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink2 mb-4">{col.title}</p>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-ink2 hover:text-ink transition-colors focus-ring rounded">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100">
        <div className="max-w-content mx-auto px-5 sm:px-8 py-6 text-sm text-ink2">
          © 2026 FlowPilot. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
