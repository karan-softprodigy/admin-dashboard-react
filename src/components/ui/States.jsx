export function Spinner({ label = 'Loading' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink-soft dark:text-white/50">
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-ink/10 border-t-indigo dark:border-white/10"
        role="status"
        aria-label={label}
      />
      <p className="text-xs">{label}</p>
    </div>
  );
}

export function TableSkeleton({ rows = 6 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="h-10 w-full animate-pulse rounded bg-ink/5 dark:bg-white/5" />
      ))}
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
      <h3 className="text-base font-semibold">{title}</h3>
      {description && (
        <p className="max-w-sm text-sm text-ink-soft dark:text-white/50">{description}</p>
      )}
      {action}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-danger/20 bg-danger/5 py-16 text-center">
      <h3 className="text-base font-semibold text-danger">Something went wrong</h3>
      <p className="max-w-sm text-sm text-ink-soft dark:text-white/50">
        {message || 'This data could not be loaded.'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink/80 dark:bg-white dark:text-ink"
        >
          Retry
        </button>
      )}
    </div>
  );
}
