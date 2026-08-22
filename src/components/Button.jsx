const variants = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 shadow-soft',
  secondary:
    'bg-white text-ink border border-slate-200 hover:border-slate-300 hover:bg-slate-50',
  ghost:
    'text-ink2 hover:text-ink',
  onDark:
    'bg-white text-brand-700 hover:bg-slate-50',
};

const sizes = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-[0.95rem]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  className = '',
  ...props
}) {
  const Component = as;
  return (
    <Component
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
