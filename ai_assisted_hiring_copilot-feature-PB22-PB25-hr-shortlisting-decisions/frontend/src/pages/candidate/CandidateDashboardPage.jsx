import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileText, Calendar, Bell, ArrowRight } from 'lucide-react';
import { applicationAPI, dashboardAPI, interviewAPI } from '../../services/api';
import KpiCard from '../../components/dashboard/KpiCard';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import { formatDate, formatDateTime } from '../../utils/formatters';

const CandidateDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [apps, setApps] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([dashboardAPI.getStats(), applicationAPI.listMine(), interviewAPI.list()])
      .then(([sRes, aRes, iRes]) => {
        setStats(sRes.data?.data);
        setApps(aRes.data?.data || []);
        setInterviews(iRes.data?.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load candidate dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading your career dashboard..." />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Candidate Dashboard"
        subtitle="Track your job applications, upcoming interviews, and notifications."
        actions={
          <Link to="/careers" className="btn-primary">
            Browse Open Roles <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <ErrorAlert message={error} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="My Applications" value={stats?.applications?.total ?? apps.length} icon={FileText} accent="orange" />
        <KpiCard title="Shortlisted" value={stats?.applications?.shortlisted ?? 0} icon={Briefcase} accent="amber" />
        <KpiCard title="Upcoming Interviews" value={stats?.interviews?.upcoming ?? 0} icon={Calendar} accent="navy" />
        <KpiCard title="Unread Alerts" value={stats?.unreadNotifications ?? 0} icon={Bell} accent="green" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-[#000000]">Recent Applications</h2>
            <Link to="/candidate/applications" className="text-xs font-semibold text-[#E91D27] transition hover:text-[#000000]">
              View All
            </Link>
          </div>
          {apps.length === 0 ? (
            <p className="text-sm text-[#747474]">You have not submitted any applications yet.</p>
          ) : (
            <div className="space-y-3">
              {apps.slice(0, 5).map((a) => (
                <div key={a._id} className="flex items-center justify-between rounded-xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 transition hover:border-[#E91D27]/35">
                  <div>
                    <p className="text-sm font-semibold text-[#000000]">{a.vacancyId?.title || 'Role'}</p>
                    <p className="text-xs text-[#747474]">Applied {formatDate(a.createdAt)}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-6">
          <h2 className="mb-4 text-base font-bold text-[#000000]">Scheduled Interviews</h2>
          {interviews.length === 0 ? (
            <p className="text-sm text-[#747474]">No interviews scheduled yet.</p>
          ) : (
            <div className="space-y-3">
              {interviews.map((iv) => (
                <div key={iv._id} className="rounded-xl border border-[#E4E4E4] bg-[#FAFAFA] p-4 transition hover:border-[#E91D27]/35">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-[#000000]">{iv.applicationId?.vacancyId?.title || iv.stage}</p>
                    <StatusBadge status={iv.status} />
                  </div>
                  <p className="mt-1 text-xs text-[#171717]">{iv.stage} • {formatDateTime(iv.scheduledDate)}</p>
                  <p className="mt-1 text-xs text-[#747474]">Location/Link: {iv.meetingLink || iv.location}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboardPage;
