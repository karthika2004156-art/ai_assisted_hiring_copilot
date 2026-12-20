// PB06: Review submitted vacancies awaiting approval
// PB07: Approve submitted vacancy
// PB08: Reject submitted vacancy
// PB09: Publish approved vacancy
import { useEffect, useState } from 'react';
import { Award, XCircle, Download } from 'lucide-react';
import { interviewAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const FinalHiringDecisionPage = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const load = () => {
    setLoading(true);
    interviewAPI.list().then((res) => setInterviews(res.data?.data || [])).finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDecision = async (id, finalDecision) => {
    try {
      await interviewAPI.makeDecision(id, { finalDecision });
      showToast(`Final decision recorded: ${finalDecision}`);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to record decision', 'error');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Final Hiring Decision"
        subtitle="FR08: Issue final Hire / Reject decisions and automatically draft official employment offer letters."
      />

      {interviews.length === 0 ? (
        <EmptyState title="No interviews ready for decision" />
      ) : (
        <div className="space-y-5">
          {interviews.map((iv) => (
            <div key={iv._id} className="card card-3d-hover p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-[#171717]">{iv.applicationId?.candidateName}</h3>
                    <StatusBadge status={iv.finalDecision} />
                  </div>
                  <p className="mt-1 text-xs text-[#747474]">
                    {iv.applicationId?.vacancyId?.title} â€¢ {iv.stage} â€¢ Interview Score: {iv.score}/100 ({iv.passed ? 'Passed' : 'Below Threshold'})
                  </p>
                  <p className="mt-3 text-sm text-[#171717]">{iv.aiSummary || 'No feedback summary yet.'}</p>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => handleDecision(iv._id, 'Hired')} className="btn-success">
                    <Award className="h-4 w-4" /> Hire & Draft Offer
                  </button>
                  <button
                    onClick={() => handleDecision(iv._id, 'Rejected')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
                  >
                    <XCircle className="h-4 w-4" /> Reject
                  </button>
                </div>
              </div>

              {iv.offerLetterText && (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#059669]">Generated Offer Letter</h4>
                    <button
                      onClick={() => {
                        const blob = new Blob([iv.offerLetterText], { type: 'text/plain;charset=utf-8' });
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.setAttribute('download', `Offer-${(iv.applicationId?.candidateName || 'Candidate').replace(/\s+/g, '_')}.txt`);
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" /> Download Offer Letter
                    </button>
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs text-slate-800">{iv.offerLetterText}</pre>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FinalHiringDecisionPage;
