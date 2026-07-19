import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { Card } from '../ui/Card.jsx';

export function RevenueChart({ data }) {
  return (
    <Card className="col-span-1 lg:col-span-2">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">Monthly recurring revenue</h3>
        <span className="text-xs text-ink-soft dark:text-white/50">Last 7 months</span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4C5FD5" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#4C5FD5" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4E6EF" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis
            tickLine={false}
            axisLine={false}
            fontSize={12}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip
            formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
            contentStyle={{ borderRadius: 8, borderColor: '#E4E6EF', fontSize: 13 }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#4C5FD5"
            strokeWidth={2}
            fill="url(#revenueFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
