import { useNavigate, useParams } from 'react-router-dom';
import { fetchUserById } from '../api/mockApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { DashboardLayout } from '../components/layout/DashboardLayout.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Spinner, ErrorState, EmptyState } from '../components/ui/States.jsx';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user, status, error, refetch } = useFetch(() => fetchUserById(id), [id]);

  return (
    <DashboardLayout title="User detail">
      <Button variant="ghost" onClick={() => navigate('/users')} className="mb-4 px-0">
        ← Back to users
      </Button>

      {status === 'loading' || status === 'idle' ? (
        <Spinner label="Loading user" />
      ) : status === 'error' ? (
        <ErrorState message={error?.message} onRetry={refetch} />
      ) : !user ? (
        <EmptyState title="User not found" description="This account may have been removed." />
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo text-xl font-medium text-white">
                {user.name[0]}
              </div>
              <div>
                <h2 className="text-lg font-semibold">{user.name}</h2>
                <p className="text-sm text-ink-soft dark:text-white/50">{user.email}</p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-ink-soft dark:text-white/40">Role</dt>
                <dd className="mt-1 font-medium">{user.role}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-soft dark:text-white/40">Status</dt>
                <dd className="mt-1">
                  <Badge>{user.status}</Badge>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-soft dark:text-white/40">Plan</dt>
                <dd className="mt-1">
                  <Badge>{user.plan}</Badge>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-soft dark:text-white/40">Joined</dt>
                <dd className="mt-1 font-mono">{user.joined}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-soft dark:text-white/40">Last active</dt>
                <dd className="mt-1 font-mono">
                  {user.lastActive ? new Date(user.lastActive).toLocaleString() : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-soft dark:text-white/40">User ID</dt>
                <dd className="mt-1 font-mono">{user.id}</dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h3 className="font-semibold">Notes</h3>
            <p className="mt-2 text-sm text-ink-soft dark:text-white/50">
              This panel is a placeholder for account notes, billing history, or audit logs in a
              real implementation.
            </p>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}
