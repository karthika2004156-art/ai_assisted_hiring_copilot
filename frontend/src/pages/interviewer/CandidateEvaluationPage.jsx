import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { interviewAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const CandidateEvaluationPage = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    interviewAPI.list().then((res) => setInterviews(res.data?.data || [])).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader title="Candidate Evaluation" subtitle="Review candidate profiles, AI screening match context, and interview progress." />
      {interviews.length === 0 ? (
        <EmptyState title="No evaluations pending" />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {interviews.map((iv) => (
            <div key={iv._id} className="card space-y-3 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#102B46]">{iv.applicationId?.candidateName}</h3>
                <StatusBadge status={iv.status} />
              </div>
              <p className="text-xs text-slate-500">{iv.applicationId?.vacancyId?.title} • {iv.stage}</p>
              <div className="rounded-lg bg-[#F4F6F9] p-3 text-xs text-slate-700">
                <p><span className="font-semibold">CV Match Score:</span> {iv.applicationId?.aiScore ?? 0}%</p>
                <p className="mt-1"><span className="font-semibold">Interview Score:</span> {iv.score ?? 0}/100 (Pass: {iv.passThreshold})</p>
                {iv.aiSummary && <p className="mt-2 text-slate-600">{iv.aiSummary}</p>}
              </div>
              <Link to="/interviewer/feedback" state={{ interviewId: iv._id }} className="btn-primary w-full">
                Open Evaluation Form
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateEvaluationPage;
