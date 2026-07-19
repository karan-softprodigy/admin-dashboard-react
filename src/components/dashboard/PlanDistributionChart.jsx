import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card } from '../ui/Card.jsx';

export function PlanDistributionChart({ data }) {
  return (
    <Card>
      <h3 className="mb-4 font-semibold">Accounts by plan</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4E6EF" vertical={false} />
          <XAxis dataKey="plan" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip contentStyle={{ borderRadius: 8, borderColor: '#E4E6EF', fontSize: 13 }} />
          <Bar dataKey="accounts" fill="#4C5FD5" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
