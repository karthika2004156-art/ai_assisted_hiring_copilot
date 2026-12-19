import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { interviewAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import RevealOnScroll from '../../components/common/RevealOnScroll';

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
          {interviews.map((iv, idx) => (
            <RevealOnScroll key={iv._id} delay={(idx % 4) * 70}>
              <Tilt3DCard maxTilt={4} className="h-full">
                <div className="card card-3d-hover flex h-full flex-col justify-between space-y-3 p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-[#171717]">{iv.applicationId?.candidateName}</h3>
                      <StatusBadge status={iv.status} />
                    </div>
                    <p className="mt-1 text-xs text-[#747474]">{iv.applicationId?.vacancyId?.title} â€¢ {iv.stage}</p>
                    <div className="mt-3 rounded-xl bg-[#FAFAFA] p-3.5 text-xs text-[#171717] shadow-inner">
                      <p><span className="font-semibold">CV Match Score:</span> {iv.applicationId?.aiScore ?? 0}%</p>
                      <p className="mt-1"><span className="font-semibold">Interview Score:</span> {iv.score ?? 0}/100 (Pass: {iv.passThreshold})</p>
                      {iv.aiSummary && <p className="mt-2 text-[#747474]">{iv.aiSummary}</p>}
                    </div>
                  </div>
                  <Link to="/interviewer/feedback" state={{ interviewId: iv._id }} className="btn-primary w-full">
                    Open Evaluation Form
                  </Link>
                </div>
              </Tilt3DCard>
            </RevealOnScroll>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateEvaluationPage;
