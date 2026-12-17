import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { interviewAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDateTime } from '../../utils/formatters';

const AssignedCandidatesPage = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    interviewAPI.list().then((res) => setInterviews(res.data?.data || [])).finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'candidate', header: 'Candidate', render: (r) => <span className="font-semibold text-[#102B46]">{r.applicationId?.candidateName || '—'}</span> },
    { key: 'role', header: 'Position', render: (r) => r.applicationId?.vacancyId?.title || '—' },
    { key: 'stage', header: 'Stage' },
    { key: 'scheduledDate', header: 'Scheduled', render: (r) => formatDateTime(r.scheduledDate) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex gap-3">
          <Link to="/interviewer/questions" state={{ interviewId: r._id }} className="text-xs font-semibold text-[#2563EB] hover:underline">
            Questions
          </Link>
          <Link to="/interviewer/feedback" state={{ interviewId: r._id }} className="text-xs font-semibold text-[#16A078] hover:underline">
            Feedback
          </Link>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Assigned Candidates" subtitle="Candidates scheduled for your interview panels." />
      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={interviews} emptyTitle="No assigned candidates" />}
    </div>
  );
};

export default AssignedCandidatesPage;
