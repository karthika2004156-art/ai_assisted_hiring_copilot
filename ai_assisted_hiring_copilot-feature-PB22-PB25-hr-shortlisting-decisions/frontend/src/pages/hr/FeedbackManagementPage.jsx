import { useEffect, useState } from 'react';
import { feedbackAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDate } from '../../utils/formatters';

const FeedbackManagementPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    feedbackAPI
      .listAll()
      .then((res) => setItems(res.data?.data || []))
      .finally(() => setLoading(false));
  }, []);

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
    { key: 'interviewerName', header: 'Interviewer' },
    { key: 'technicalScore', header: 'Technical', render: (r) => `${r.technicalScore}/100` },
    { key: 'communicationScore', header: 'Communication', render: (r) => `${r.communicationScore}/100` },
    { key: 'cultureFitScore', header: 'Culture Fit', render: (r) => `${r.cultureFitScore}/100` },
    { key: 'recommendation', header: 'Recommendation' },
    { key: 'notes', header: 'Notes', render: (r) => <span className="line-clamp-2 max-w-xs text-xs">{r.notes || 'â€”'}</span> },
    { key: 'createdAt', header: 'Submitted', render: (r) => formatDate(r.createdAt) }
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Feedback Management" subtitle="FR07: Review structured interviewer evaluations and scores." />
      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={items} emptyTitle="No interview feedback submitted yet" />}
    </div>
  );
};

export default FeedbackManagementPage;
