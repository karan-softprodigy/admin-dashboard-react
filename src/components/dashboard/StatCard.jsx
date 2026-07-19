import { Card } from '../ui/Card.jsx';

export function StatCard({ label, value, changePercent, format = (v) => v }) {
  const isPositive = changePercent >= 0;

  return (
    <Card>
      <p className="text-sm text-ink-soft dark:text-white/50">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold">{format(value)}</p>
      <p className={`mt-2 text-xs font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
        {isPositive ? '↑' : '↓'} {Math.abs(changePercent)}% vs last month
      </p>
    </Card>
  );
}
