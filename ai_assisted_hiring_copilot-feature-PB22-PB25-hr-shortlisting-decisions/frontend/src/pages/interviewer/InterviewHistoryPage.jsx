import { useEffect, useState } from 'react';
import { feedbackAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDate } from '../../utils/formatters';

const InterviewHistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    feedbackAPI.listAll().then((res) => setHistory(res.data?.data || [])).finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'candidate', header: 'Candidate', render: (r) => <span className="font-semibold text-[#171717]">{r.applicationId?.candidateName || 'â€”'}</span> },
    { key: 'role', header: 'Role', render: (r) => r.applicationId?.vacancyId?.title || 'â€”' },
    { key: 'technicalScore', header: 'Tech', render: (r) => `${r.technicalScore}%` },
    { key: 'communicationScore', header: 'Comm', render: (r) => `${r.communicationScore}%` },
    { key: 'cultureFitScore', header: 'Culture', render: (r) => `${r.cultureFitScore}%` },
    { key: 'recommendation', header: 'Recommendation' },
    { key: 'createdAt', header: 'Date', render: (r) => formatDate(r.createdAt) }
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Interview History" subtitle="Past evaluations and submitted scorecards." />
      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={history} emptyTitle="No interview history yet" />}
    </div>
  );
};

export default InterviewHistoryPage;
