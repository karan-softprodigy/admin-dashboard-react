import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { DashboardLayout } from '../components/layout/DashboardLayout.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';

export default function Settings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [savedAt, setSavedAt] = useState(null);

  function handleSave(event) {
    event.preventDefault();
    setSavedAt(new Date());
  }

  return (
    <DashboardLayout title="Settings">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-semibold">Profile</h3>
          <form onSubmit={handleSave} className="mt-4 space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-ink-soft dark:text-white/50">
                Display name
              </span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm focus:border-indigo dark:border-dark-border"
              />
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(event) => setEmailNotifications(event.target.checked)}
                className="h-4 w-4 rounded border-border text-indigo focus:ring-indigo"
              />
              Email me about account activity
            </label>

            <Button type="submit">Save changes</Button>
            {savedAt && (
              <p className="text-xs text-success">Saved at {savedAt.toLocaleTimeString()}</p>
            )}
          </form>
        </Card>

        <Card>
          <h3 className="font-semibold">Workspace</h3>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft dark:text-white/50">Plan</dt>
              <dd className="font-medium">Enterprise</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft dark:text-white/50">Seats used</dt>
              <dd className="font-medium">12 / 25</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft dark:text-white/50">Billing cycle</dt>
              <dd className="font-medium">Monthly</dd>
            </div>
          </dl>
        </Card>
      </div>
    </DashboardLayout>
  );
}
