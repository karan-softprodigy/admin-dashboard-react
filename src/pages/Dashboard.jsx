import { fetchDashboardMetrics } from '../api/mockApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { DashboardLayout } from '../components/layout/DashboardLayout.jsx';
import { StatCard } from '../components/dashboard/StatCard.jsx';
import { RevenueChart } from '../components/dashboard/RevenueChart.jsx';
import { PlanDistributionChart } from '../components/dashboard/PlanDistributionChart.jsx';
import { ActivityFeed } from '../components/dashboard/ActivityFeed.jsx';
import { Spinner, ErrorState } from '../components/ui/States.jsx';

export default function Dashboard() {
  const { data, status, error, refetch } = useFetch(fetchDashboardMetrics, []);

  return (
    <DashboardLayout title="Overview">
      {status === 'loading' || status === 'idle' ? (
        <Spinner label="Loading dashboard" />
      ) : status === 'error' ? (
        <ErrorState message={error?.message} onRetry={refetch} />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Monthly recurring revenue"
              value={data.summaryStats.monthlyRecurringRevenue}
              changePercent={data.summaryStats.mrrChangePercent}
              format={(v) => `$${v.toLocaleString()}`}
            />
            <StatCard
              label="Active accounts"
              value={data.summaryStats.activeAccounts}
              changePercent={data.summaryStats.accountsChangePercent}
            />
            <StatCard
              label="Churn rate"
              value={data.summaryStats.churnRate}
              changePercent={data.summaryStats.churnChangePercent}
              format={(v) => `${v}%`}
            />
            <StatCard
              label="Open support tickets"
              value={data.summaryStats.openTickets}
              changePercent={data.summaryStats.ticketsChangePercent}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <RevenueChart data={data.revenueByMonth} />
            <PlanDistributionChart data={data.planDistribution} />
          </div>

          <ActivityFeed items={data.recentActivity} />
        </div>
      )}
    </DashboardLayout>
  );
}
