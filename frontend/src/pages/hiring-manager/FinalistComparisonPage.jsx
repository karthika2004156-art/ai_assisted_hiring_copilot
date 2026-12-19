import { useEffect, useState } from 'react';
import { interviewAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import RevealOnScroll from '../../components/common/RevealOnScroll';
import { getScoreBadgeClass } from '../../utils/formatters';

const FinalistComparisonPage = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    interviewAPI.list().then((res) => setInterviews(res.data?.data || [])).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader title="Finalist Comparison" subtitle="Side-by-side comparison of CV match scores, interview scores, and AI feedback summaries." />

      {interviews.length === 0 ? (
        <EmptyState title="No interviewed finalists yet" />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {interviews.map((iv, idx) => (
            <RevealOnScroll key={iv._id} delay={(idx % 6) * 70}>
              <Tilt3DCard maxTilt={5} className="h-full">
                <div className="card card-3d-hover flex h-full flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-[#102B46]">{iv.applicationId?.candidateName}</h3>
                        <p className="text-xs text-slate-500">{iv.applicationId?.vacancyId?.title}</p>
                      </div>
                      <StatusBadge status={iv.finalDecision} />
                    </div>

                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#F4F6F9] p-3 text-center shadow-inner">
                      <div>
                        <p className="text-[11px] font-semibold uppercase text-slate-500">CV Match</p>
                        <p className="mt-1 text-lg font-bold text-[#2563EB]">{iv.applicationId?.aiScore ?? 0}%</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase text-slate-500">Interview</p>
                        <p className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-sm font-bold ${getScoreBadgeClass(iv.score)}`}>
                          {iv.score ?? 0}/100
                        </p>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600">{iv.aiSummary || 'Feedback summary pending.'}</p>
                  </div>
                </div>
              </Tilt3DCard>
            </RevealOnScroll>
          ))}
        </div>
      )}
    </div>
  );
};

export default FinalistComparisonPage;
