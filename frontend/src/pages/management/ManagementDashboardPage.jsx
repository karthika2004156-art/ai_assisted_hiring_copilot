import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Award, Clock, Download } from 'lucide-react';
import { dashboardAPI, reportAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import KpiCard from '../../components/dashboard/KpiCard';
import { PipelineBarChart, DepartmentPieChart } from '../../components/charts/PipelineChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ManagementDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([dashboardAPI.getStats(), reportAPI.getHiring()])
      .then(([sRes, rRes]) => {
        setStats(sRes.data?.data);
        setReport(rRes.data?.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Management Dashboard"
        subtitle="Organization-wide hiring velocity, approval governance, and AI fairness overview."
        actions={
          <Link to="/management/export" className="btn-primary">
            <Download className="h-4 w-4" /> Export Reports
          </Link>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Open Vacancies" value={stats?.vacancies?.published ?? 0} subtitle={`${stats?.vacancies?.pending ?? 0} pending approval`} icon={Briefcase} accent="navy" />
        <KpiCard title="Total Applicants" value={stats?.applications?.total ?? 0} subtitle={`Avg AI Score: ${stats?.applications?.averageAiScore ?? 0}%`} icon={Users} accent="blue" />
        <KpiCard title="Total Hired" value={report?.totals?.hired ?? 0} icon={Award} accent="green" />
        <KpiCard title="Avg Time to Hire" value={`${report?.timeToHire?.averageDays ?? 0}d`} icon={Clock} accent="amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PipelineBarChart data={report?.pipelineBreakdown || []} />
        <DepartmentPieChart data={report?.departmentBreakdown || []} />
      </div>
    </div>
  );
};

export default ManagementDashboardPage;
