export function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-lg border border-border bg-surface p-6 shadow-card dark:border-dark-border dark:bg-dark-surface ${className}`}
    >
      {children}
    </div>
  );
}
