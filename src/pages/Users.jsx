import { useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchUsers, updateUserStatus, deleteUser } from '../api/mockApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { usePagination } from '../hooks/usePagination.js';
import { useDebouncedValue } from '../hooks/useDebouncedValue.js';
import { DashboardLayout } from '../components/layout/DashboardLayout.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { TableSkeleton, EmptyState, ErrorState } from '../components/ui/States.jsx';

const ROLES = ['All', 'Admin', 'Editor', 'Viewer'];
const STATUSES = ['All', 'Active', 'Invited', 'Suspended'];

export default function Users() {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('All');
  const [status, setStatus] = useState('All');
  const [pendingDelete, setPendingDelete] = useState(null);
  const debouncedSearch = useDebouncedValue(search, 300);

  const { data: users, status: fetchStatus, error, refetch } = useFetch(
    () => fetchUsers({ search: debouncedSearch, role, status }),
    [debouncedSearch, role, status]
  );

  const { pageItems, currentPage, totalPages, nextPage, previousPage } = usePagination(
    users || [],
    6
  );

  async function handleStatusToggle(user) {
    const nextStatus = user.status === 'Suspended' ? 'Active' : 'Suspended';
    await updateUserStatus(user.id, nextStatus);
    refetch();
  }

  async function handleConfirmDelete() {
    await deleteUser(pendingDelete.id);
    setPendingDelete(null);
    refetch();
  }

  return (
    <DashboardLayout title="Users">
      <Card>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm focus:border-indigo dark:border-dark-border sm:w-64"
          />
          <div className="flex gap-2">
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="rounded-md border border-border bg-transparent px-3 py-2 text-sm dark:border-dark-border"
            >
              {ROLES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-md border border-border bg-transparent px-3 py-2 text-sm dark:border-dark-border"
            >
              {STATUSES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        {fetchStatus === 'loading' || fetchStatus === 'idle' ? (
          <TableSkeleton />
        ) : fetchStatus === 'error' ? (
          <ErrorState message={error?.message} onRetry={refetch} />
        ) : users.length === 0 ? (
          <EmptyState
            title="No users match your filters"
            description="Try adjusting your search or clearing filters."
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wide text-ink-soft dark:border-dark-border dark:text-white/40">
                    <th className="py-3 pr-4 font-medium">Name</th>
                    <th className="py-3 pr-4 font-medium">Role</th>
                    <th className="py-3 pr-4 font-medium">Plan</th>
                    <th className="py-3 pr-4 font-medium">Status</th>
                    <th className="py-3 pr-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-border/60 last:border-0 dark:border-dark-border/60"
                    >
                      <td className="py-3 pr-4">
                        <Link to={`/users/${user.id}`} className="hover:text-indigo">
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-ink-soft dark:text-white/40">{user.email}</p>
                        </Link>
                      </td>
                      <td className="py-3 pr-4">{user.role}</td>
                      <td className="py-3 pr-4">
                        <Badge>{user.plan}</Badge>
                      </td>
                      <td className="py-3 pr-4">
                        <Badge>{user.status}</Badge>
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex gap-2">
                          <Button
                            variant="secondary"
                            className="px-3 py-1.5 text-xs"
                            onClick={() => handleStatusToggle(user)}
                          >
                            {user.status === 'Suspended' ? 'Reactivate' : 'Suspend'}
                          </Button>
                          <Button
                            variant="ghost"
                            className="px-3 py-1.5 text-xs text-danger"
                            onClick={() => setPendingDelete(user)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex items-center justify-between text-sm">
              <span className="text-ink-soft dark:text-white/50">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={previousPage}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5"
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5"
                >
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>

      <Modal
        isOpen={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        title="Delete user"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPendingDelete(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink-soft dark:text-white/60">
          This removes <span className="font-medium text-ink dark:text-white">{pendingDelete?.name}</span>{' '}
          from the workspace. This cannot be undone.
        </p>
      </Modal>
    </DashboardLayout>
  );
}
