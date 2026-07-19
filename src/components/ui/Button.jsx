const VARIANTS = {
  primary: 'bg-indigo text-white hover:bg-indigo-dark',
  secondary:
    'border border-border bg-surface text-ink hover:bg-canvas dark:border-dark-border dark:bg-dark-surface dark:text-white dark:hover:bg-white/5',
  danger: 'bg-danger text-white hover:bg-danger/90',
  ghost: 'text-ink-soft hover:bg-ink/5 dark:text-white/70 dark:hover:bg-white/10'
};

export function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
