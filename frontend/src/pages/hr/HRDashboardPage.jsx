import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Sparkles, ShieldAlert, Calendar, PlusCircle } from 'lucide-react';
import { dashboardAPI, reportAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import KpiCard from '../../components/dashboard/KpiCard';
import { PipelineBarChart, DepartmentPieChart } from '../../components/charts/PipelineChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

const HRDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([dashboardAPI.getStats(), reportAPI.getHiring()])
      .then(([sRes, rRes]) => {
        setStats(sRes.data?.data);
        setReport(rRes.data?.data);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load HR dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading HR Recruitment Copilot..." />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="HR & Recruiter Dashboard"
        subtitle={`Active AI Mode: ${stats?.aiMode === 'openai' ? 'OpenAI Live API' : 'Development Mock / Rule-Based Mode'}`}
        actions={
          <>
            <Link to="/hr/vacancies/new" className="btn-primary">
              <PlusCircle className="h-4 w-4" /> Create Vacancy
            </Link>
            <Link to="/hr/screening" className="btn-secondary">
              <Sparkles className="h-4 w-4" /> AI Screening
            </Link>
          </>
        }
      />

      <ErrorAlert message={error} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Published Vacancies"
          value={stats?.vacancies?.published ?? 0}
          subtitle={`${stats?.vacancies?.pending ?? 0} pending approval`}
          icon={Briefcase}
          accent="navy"
        />
        <KpiCard
          title="Total Applications"
          value={stats?.applications?.total ?? 0}
          subtitle={`Avg AI Score: ${stats?.applications?.averageAiScore ?? 0}%`}
          icon={Users}
          accent="blue"
        />
        <KpiCard
          title="Shortlisted"
          value={stats?.applications?.shortlisted ?? 0}
          subtitle={`${stats?.applications?.hired ?? 0} hired`}
          icon={Calendar}
          accent="green"
        />
        <KpiCard
          title="Security / Bias Flags"
          value={stats?.applications?.flagged ?? 0}
          subtitle="Requires human verification"
          icon={ShieldAlert}
          accent="rose"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PipelineBarChart data={report?.pipelineBreakdown || []} />
        <DepartmentPieChart data={report?.departmentBreakdown || []} />
      </div>
    </div>
  );
};

export default HRDashboardPage;
