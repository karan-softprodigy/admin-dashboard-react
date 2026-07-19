import { Card } from '../ui/Card.jsx';

function formatRelativeTime(isoString) {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.round(diffHours / 24)}d ago`;
}

export function ActivityFeed({ items }) {
  return (
    <Card>
      <h3 className="mb-4 font-semibold">Recent activity</h3>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex gap-3 text-sm">
            <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo" />
            <div>
              <p>
                <span className="font-medium">{item.actor}</span>{' '}
                <span className="text-ink-soft dark:text-white/60">{item.action}</span>
              </p>
              <p className="mt-0.5 text-xs text-ink-soft/70 dark:text-white/40">
                {formatRelativeTime(item.timestamp)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
