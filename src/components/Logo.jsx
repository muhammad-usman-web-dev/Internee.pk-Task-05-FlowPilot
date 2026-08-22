export default function Logo({ dark = false }) {
  return (
    <a href="#top" className="flex items-center gap-2 focus-ring rounded">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <rect width="26" height="26" rx="7" fill="#4F46E5" />
        <path d="M8 13.5L11.5 17L18 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`font-bold text-lg tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
        FlowPilot
      </span>
    </a>
  );
}
