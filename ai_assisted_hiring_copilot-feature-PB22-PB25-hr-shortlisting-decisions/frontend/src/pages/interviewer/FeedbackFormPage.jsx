import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { feedbackAPI, interviewAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import ErrorAlert from '../../components/common/ErrorAlert';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const FeedbackFormPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    interviewId: state?.interviewId || '',
    technicalScore: 80,
    communicationScore: 80,
    cultureFitScore: 80,
    recommendation: 'Hire',
    strengths: '',
    concerns: '',
    notes: ''
  });

  useEffect(() => {
    interviewAPI
      .list()
      .then((res) => {
        const list = res.data?.data || [];
        setInterviews(list);
        if (!form.interviewId && list.length > 0) {
          setForm((prev) => ({ ...prev, interviewId: list[0]._id }));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await feedbackAPI.submit({
        ...form,
        interviewerName: user?.name || 'Interviewer',
        technicalScore: Number(form.technicalScore),
        communicationScore: Number(form.communicationScore),
        cultureFitScore: Number(form.cultureFitScore)
      });
      showToast('Interview feedback submitted & AI summary generated!');
      navigate('/interviewer/history');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit feedback.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="Submit Interview Feedback" subtitle="FR07: Score core competencies and generate an executive AI summary." />
      <ErrorAlert message={error} />

      <form onSubmit={handleSubmit} className="card space-y-5 p-6">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Select Interview Session *</label>
          <select
            required
            className="input-field"
            value={form.interviewId}
            onChange={(e) => setForm({ ...form, interviewId: e.target.value })}
          >
            <option value="">Choose interview</option>
            {interviews.map((iv) => (
              <option key={iv._id} value={iv._id}>
                {iv.applicationId?.candidateName} â€” {iv.applicationId?.vacancyId?.title} ({iv.stage})
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Technical Score (0-100)</label>
            <input
              type="number"
              min="0"
              max="100"
              required
              className="input-field"
              value={form.technicalScore}
              onChange={(e) => setForm({ ...form, technicalScore: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Communication (0-100)</label>
            <input
              type="number"
              min="0"
              max="100"
              required
              className="input-field"
              value={form.communicationScore}
              onChange={(e) => setForm({ ...form, communicationScore: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Culture Fit (0-100)</label>
            <input
              type="number"
              min="0"
              max="100"
              required
              className="input-field"
              value={form.cultureFitScore}
              onChange={(e) => setForm({ ...form, cultureFitScore: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#171717]">Panel Recommendation</label>
          <select
            className="input-field"
            value={form.recommendation}
            onChange={(e) => setForm({ ...form, recommendation: e.target.value })}
          >
            <option value="Strong Hire">Strong Hire</option>
            <option value="Hire">Hire</option>
            <option value="Hold">Hold</option>
            <option value="No Hire">No Hire</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Key Strengths</label>
            <textarea rows={3} className="input-field" value={form.strengths} onChange={(e) => setForm({ ...form, strengths: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#171717]">Areas of Concern</label>
            <textarea rows={3} className="input-field" value={form.concerns} onChange={(e) => setForm({ ...form, concerns: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#171717]">Detailed Interview Notes</label>
          <textarea rows={4} className="input-field" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackFormPage;
