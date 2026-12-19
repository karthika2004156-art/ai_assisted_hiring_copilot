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

const COLORS = ['#FF5A00', '#FF7A1A', '#FFB347', '#F97316', '#EA580C', '#FB923C'];

export const PipelineBarChart = ({ data = [], title = 'Recruitment Pipeline Stages' }) => (
  <div className="card relative overflow-hidden p-6">
    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FF5A00] via-[#FF7A1A] to-[#FFB347]" />
    <h3 className="mb-4 text-base font-bold text-white">{title}</h3>
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2E2E2E" />
          <XAxis dataKey="stage" tick={{ fontSize: 12, fill: '#A3A3A3' }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#A3A3A3' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1B1B1B',
              borderRadius: '12px',
              border: '1px solid rgba(255,90,0,0.4)',
              color: '#FFFFFF',
              boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.8)'
            }}
          />
          <Bar dataKey="count" fill="#FF5A00" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const DepartmentPieChart = ({ data = [], title = 'Applications by Department' }) => {
  const chartData = data.map((d) => ({ name: d.department, value: d.applications || d.vacancies || 0 })).filter((d) => d.value > 0);
  return (
    <div className="card relative overflow-hidden p-6">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FFB347] via-[#FF7A1A] to-[#FF5A00]" />
      <h3 className="mb-4 text-base font-bold text-white">{title}</h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
              {chartData.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1B1B1B',
                borderRadius: '12px',
                border: '1px solid rgba(255,90,0,0.4)',
                color: '#FFFFFF',
                boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.8)'
              }}
            />
            <Legend wrapperStyle={{ color: '#D4D4D4', fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
