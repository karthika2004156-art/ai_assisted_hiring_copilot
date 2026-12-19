import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, ClipboardList, MessageSquare } from 'lucide-react';
import { dashboardAPI, interviewAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import KpiCard from '../../components/dashboard/KpiCard';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDateTime } from '../../utils/formatters';

const InterviewerDashboardPage = () => {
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

  return (
    <div className="space-y-6">
      <PageHeader
        title="Interviewer Dashboard"
        subtitle="Review assigned candidates, AI-generated interview question packs, and submit structured evaluations."
        actions={<Link to="/interviewer/feedback" className="btn-primary">Submit Feedback</Link>}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Assigned Interviews" value={stats?.interviews?.total ?? 0} icon={Calendar} accent="navy" />
        <KpiCard title="Scheduled" value={stats?.interviews?.scheduled ?? 0} icon={ClipboardList} accent="blue" />
        <KpiCard title="Completed" value={stats?.interviews?.completed ?? 0} icon={CheckCircle2} accent="green" />
        <KpiCard title="Feedbacks Submitted" value={stats?.feedbackSubmitted ?? 0} icon={MessageSquare} accent="amber" />
      </div>

      <div className="card p-6">
        <h2 className="mb-4 text-base font-bold text-[#102B46]">Upcoming & Assigned Sessions</h2>
        {interviews.length === 0 ? (
          <p className="text-sm text-slate-500">No interviews assigned to you yet.</p>
        ) : (
          <div className="space-y-3">
            {interviews.map((iv) => (
              <div key={iv._id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-100 bg-[#F4F6F9] p-4">
                <div>
                  <p className="text-sm font-bold text-[#102B46]">{iv.applicationId?.candidateName} — {iv.stage}</p>
                  <p className="text-xs text-slate-600">{iv.applicationId?.vacancyId?.title} • {formatDateTime(iv.scheduledDate)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={iv.status} />
                  <Link to="/interviewer/feedback" state={{ interviewId: iv._id }} className="text-xs font-semibold text-[#2563EB] hover:underline">
                    Evaluate →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewerDashboardPage;
