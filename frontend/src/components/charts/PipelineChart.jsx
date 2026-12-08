import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = ['#102B46', '#2563EB', '#16A078', '#F59E0B', '#6366F1', '#EF4444'];

export const PipelineBarChart = ({ data = [], title = 'Recruitment Pipeline Stages' }) => (
  <div className="card p-5">
    <h3 className="mb-4 text-base font-bold text-[#102B46]">{title}</h3>
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis dataKey="stage" tick={{ fontSize: 12, fill: '#475569' }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
          <Tooltip />
          <Bar dataKey="count" fill="#2563EB" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const DepartmentPieChart = ({ data = [], title = 'Applications by Department' }) => {
  const chartData = data.map((d) => ({ name: d.department, value: d.applications || d.vacancies || 0 })).filter((d) => d.value > 0);
  return (
    <div className="card p-5">
      <h3 className="mb-4 text-base font-bold text-[#102B46]">{title}</h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
              {chartData.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
