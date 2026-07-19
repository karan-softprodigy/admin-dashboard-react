export const revenueByMonth = [
  { month: 'Jan', revenue: 82400, churn: 3.2 },
  { month: 'Feb', revenue: 86100, churn: 2.9 },
  { month: 'Mar', revenue: 91300, churn: 3.4 },
  { month: 'Apr', revenue: 89750, churn: 3.1 },
  { month: 'May', revenue: 97600, churn: 2.6 },
  { month: 'Jun', revenue: 104200, churn: 2.4 },
  { month: 'Jul', revenue: 112900, churn: 2.2 }
];

export const planDistribution = [
  { plan: 'Starter', accounts: 412 },
  { plan: 'Growth', accounts: 268 },
  { plan: 'Enterprise', accounts: 74 }
];

export const summaryStats = {
  monthlyRecurringRevenue: 112900,
  mrrChangePercent: 8.4,
  activeAccounts: 754,
  accountsChangePercent: 4.1,
  churnRate: 2.2,
  churnChangePercent: -0.2,
  openTickets: 18,
  ticketsChangePercent: -12.5
};

export const recentActivity = [
  { id: 'a-1', actor: 'Sara Lindqvist', action: 'upgraded plan to Enterprise', timestamp: '2026-07-16T07:20:00Z' },
  { id: 'a-2', actor: 'System', action: 'flagged 3 failed payments for retry', timestamp: '2026-07-16T05:10:00Z' },
  { id: 'a-3', actor: 'Hannah Becker', action: 'invited 2 new team members', timestamp: '2026-07-16T02:41:00Z' },
  { id: 'a-4', actor: 'Daniel Cho', action: 'exported the Q2 usage report', timestamp: '2026-07-15T18:44:00Z' },
  { id: 'a-5', actor: 'System', action: 'completed nightly billing sync', timestamp: '2026-07-15T03:00:00Z' }
];
