import { useEffect, useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import { applicationAPI, authAPI, interviewAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDateTime } from '../../utils/formatters';

const InterviewSchedulingPage = () => {
  const { showToast } = useToast();
  const [interviews, setInterviews] = useState([]);
  const [applications, setApplications] = useState([]);
  const [interviewers, setInterviewers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    applicationId: '',
    stage: 'Technical Interview',
    scheduledDate: '',
    interviewerId: '',
    interviewerName: '',
    meetingLink: '',
    passThreshold: 60
  });

  const loadAll = () => {
    setLoading(true);
    Promise.all([interviewAPI.list(), applicationAPI.list(), authAPI.getUsers({ role: 'Interviewer' })])
      .then(([iRes, aRes, uRes]) => {
        setInterviews(iRes.data?.data || []);
        const apps = (aRes.data?.data || []).filter((a) => a.status !== 'Rejected');
        setApplications(apps);
        setInterviewers(uRes.data?.data || []);
        if (apps.length && !form.applicationId) {
          setForm((prev) => ({ ...prev, applicationId: apps[0]._id }));
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSchedule = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const chosenInt = interviewers.find((u) => u._id === form.interviewerId);
      await interviewAPI.schedule({
        ...form,
        interviewerName: chosenInt ? chosenInt.name : form.interviewerName
      });
      showToast('Interview scheduled with AI question pack!');
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to schedule interview', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await interviewAPI.update(id, { status });
      showToast(`Interview marked as ${status}`);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Unable to update interview', 'error');
    }
  };

  const columns = [
    {
      key: 'candidate',
      header: 'Candidate',
      render: (r) => (
        <div>
          <p className="font-semibold text-[#171717]">{r.applicationId?.candidateName || 'â€”'}</p>
          <p className="text-xs text-[#747474]">{r.applicationId?.vacancyId?.title || ''}</p>
        </div>
      )
    },
    { key: 'stage', header: 'Stage' },
    { key: 'interviewerName', header: 'Interviewer' },
    { key: 'scheduledDate', header: 'Date & Time', render: (r) => formatDateTime(r.scheduledDate) },
    { key: 'questions', header: 'AI Questions', render: (r) => `${r.generatedQuestions?.length || 0} questions` },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      header: 'Manage',
      render: (r) =>
        r.status === 'Scheduled' ? (
          <div className="flex gap-2">
            <button onClick={() => handleStatusUpdate(r._id, 'Completed')} className="text-xs font-semibold text-[#059669] hover:underline">
              Complete
            </button>
            <button onClick={() => handleStatusUpdate(r._id, 'Cancelled')} className="text-xs font-semibold text-rose-600 hover:underline">
              Cancel
            </button>
          </div>
        ) : (
          <span className="text-xs text-[#A2A2A2]">â€”</span>
        )
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Interview Scheduling" subtitle="FR06: Schedule interviews and automatically generate role-tailored question packs." />

      <form onSubmit={handleSchedule} className="card space-y-4 p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#171717]">
          <Calendar className="h-4 w-4 text-[#E91D27]" /> Schedule New Interview
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Candidate Application *</label>
            <select
              required
              className="input-field"
              value={form.applicationId}
              onChange={(e) => setForm({ ...form, applicationId: e.target.value })}
            >
              <option value="">Select Candidate</option>
              {applications.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.candidateName} ({a.vacancyId?.title}) [{a.status}]
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Stage</label>
            <select className="input-field" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
              <option value="Technical Interview">Technical Interview</option>
              <option value="HR Culture Fit">HR Culture Fit</option>
              <option value="System Design Panel">System Design Panel</option>
              <option value="Final Executive Review">Final Executive Review</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Date & Time *</label>
            <input
              type="datetime-local"
              required
              className="input-field"
              value={form.scheduledDate}
              onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Assign Interviewer</label>
            <select
              className="input-field"
              value={form.interviewerId}
              onChange={(e) => setForm({ ...form, interviewerId: e.target.value })}
            >
              <option value="">Select Interviewer</option>
              {interviewers.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Meeting Link / Room</label>
            <input
              className="input-field"
              placeholder="https://meet.google.com/..."
              value={form.meetingLink}
              onChange={(e) => setForm({ ...form, meetingLink: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#171717]">Pass Threshold (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              className="input-field"
              value={form.passThreshold}
              onChange={(e) => setForm({ ...form, passThreshold: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={submitting} className="btn-primary">
            <Plus className="h-4 w-4" /> {submitting ? 'Scheduling...' : 'Schedule Interview'}
          </button>
        </div>
      </form>

      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={interviews} emptyTitle="No interviews scheduled yet" />}
    </div>
  );
};

export default InterviewSchedulingPage;
