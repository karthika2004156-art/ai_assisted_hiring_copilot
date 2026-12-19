import { useEffect, useState } from 'react';
import { RefreshCw, HelpCircle } from 'lucide-react';
import { interviewAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const InterviewQuestionPacksPage = () => {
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

  const handleRegenerate = async (id) => {
    try {
      await interviewAPI.regenerateQuestions(id);
      showToast('AI interview question pack refreshed!');
      load();
    } catch {
      showToast('Failed to regenerate questions', 'error');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader title="Interview Question Packs" subtitle="Role-tailored technical and behavioral questions generated for each scheduled interview." />
      {interviews.length === 0 ? (
        <EmptyState title="No interview question packs yet" />
      ) : (
        <div className="space-y-5">
          {interviews.map((iv) => (
            <div key={iv._id} className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E4] pb-4">
                <div>
                  <h3 className="text-base font-bold text-[#171717]">
                    {iv.applicationId?.candidateName} â€” {iv.applicationId?.vacancyId?.title}
                  </h3>
                  <p className="text-xs text-[#747474]">
                    {iv.stage} â€¢ Mode: {iv.isMock ? 'Development Mock' : 'OpenAI Live'}
                  </p>
                </div>
                <button onClick={() => handleRegenerate(iv._id)} className="btn-secondary">
                  <RefreshCw className="h-4 w-4" /> Refresh Pack
                </button>
              </div>
              <ul className="mt-4 space-y-2.5">
                {(iv.generatedQuestions || []).map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 rounded-lg bg-[#FAFAFA] p-3 text-sm text-[#171717]">
                    <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E91D27]" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InterviewQuestionPacksPage;
