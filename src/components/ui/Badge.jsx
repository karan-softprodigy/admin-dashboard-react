const VARIANTS = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger',
  neutral: 'bg-ink/5 text-ink-soft dark:bg-white/10 dark:text-white/70',
  indigo: 'bg-indigo-soft text-indigo dark:bg-indigo/20 dark:text-indigo'
};

const STATUS_VARIANT = {
  Active: 'success',
  Invited: 'indigo',
  Suspended: 'danger',
  Enterprise: 'indigo',
  Growth: 'neutral',
  Starter: 'neutral'
};

export function Badge({ children, variant }) {
  const resolvedVariant = variant || STATUS_VARIANT[children] || 'neutral';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${VARIANTS[resolvedVariant]}`}
    >
      {children}
    </span>
  );
}
