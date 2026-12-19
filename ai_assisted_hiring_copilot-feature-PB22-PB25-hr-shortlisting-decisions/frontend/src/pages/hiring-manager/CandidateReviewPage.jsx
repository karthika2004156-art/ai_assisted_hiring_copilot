import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { applicationAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getScoreBadgeClass } from '../../utils/formatters';

const CandidateReviewPage = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationAPI.list().then((res) => setApps(res.data?.data || [])).finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'candidateName', header: 'Candidate', render: (r) => <span className="font-semibold text-[#171717]">{r.candidateName}</span> },
    { key: 'vacancy', header: 'Role', render: (r) => r.vacancyId?.title || 'â€”' },
    {
      key: 'aiScore',
      header: 'AI Score',
      render: (r) => <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${getScoreBadgeClass(r.aiScore)}`}>{r.aiScore}%</span>
    },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'inspect',
      header: 'Details',
      render: (r) => (
        <Link to={`/hr/candidates/${r._id}`} className="text-xs font-semibold text-[#E91D27] hover:underline">
          Open Dossier â†’
        </Link>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Candidate Review" subtitle="Inspect shortlisted and screened candidates across open requisitions." />
      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={apps} emptyTitle="No candidates to review" />}
    </div>
  );
};

export default CandidateReviewPage;
