import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckSquare, Users, Briefcase } from 'lucide-react';
import { dashboardAPI, interviewAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import KpiCard from '../../components/dashboard/KpiCard';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const HiringManagerDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([dashboardAPI.getStats(), interviewAPI.list()])
      .then(([sRes, iRes]) => {
        setStats(sRes.data?.data);
        setInterviews(iRes.data?.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const pendingDecisions = interviews.filter((i) => i.finalDecision === 'Pending');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hiring Manager Dashboard"
        subtitle="Approve requisitions, compare finalists, and issue final hiring decisions."
        actions={<Link to="/hiring-manager/decisions" className="btn-primary">Review Final Decisions</Link>}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Pending Approvals" value={stats?.vacancies?.pending ?? 0} icon={Briefcase} accent="amber" />
        <KpiCard title="Shortlisted Pool" value={stats?.applications?.shortlisted ?? 0} icon={Users} accent="blue" />
        <KpiCard title="Completed Interviews" value={stats?.interviews?.completed ?? 0} icon={CheckSquare} accent="navy" />
        <KpiCard title="Hired Candidates" value={stats?.applications?.hired ?? 0} icon={Award} accent="green" />
      </div>

      <div className="card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#171717]">Candidates Awaiting Final Decision</h2>
          <Link to="/hiring-manager/comparison" className="text-xs font-semibold text-[#E91D27] hover:underline">
            Compare Finalists â†’
          </Link>
        </div>
        {pendingDecisions.length === 0 ? (
          <p className="text-sm text-[#747474]">No pending hiring decisions right now.</p>
        ) : (
          <div className="space-y-3">
            {pendingDecisions.map((iv) => (
              <div key={iv._id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#FAFAFA] p-4">
                <div>
                  <p className="text-sm font-bold text-[#171717]">{iv.applicationId?.candidateName}</p>
                  <p className="text-xs text-[#747474]">
                    {iv.applicationId?.vacancyId?.title} â€¢ Interview Score: {iv.score}/100 ({iv.passed ? 'Passed' : 'Below Threshold'})
                  </p>
                </div>
                <StatusBadge status={iv.finalDecision} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HiringManagerDashboardPage;
