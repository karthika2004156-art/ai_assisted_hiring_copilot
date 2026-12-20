import { useEffect, useState } from 'react';
import { Clock, Award } from 'lucide-react';
import { reportAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import KpiCard from '../../components/dashboard/KpiCard';
import DataTable from '../../components/tables/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const TimeToHireReportsPage = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportAPI.getHiring().then((res) => setReport(res.data?.data)).finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'candidateName', header: 'Hired Candidate', render: (r) => <span className="font-semibold text-[#102B46]">{r.candidateName}</span> },
    { key: 'role', header: 'Role' },
    { key: 'department', header: 'Department' },
    { key: 'days', header: 'Days to Hire', render: (r) => `${r.days} day(s)` }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader title="Time-to-Hire Reports" subtitle="Measure hiring turnaround duration from application submission to final offer." />

      <div className="grid gap-5 sm:grid-cols-2">
        <KpiCard title="Average Time to Hire" value={`${report?.timeToHire?.averageDays ?? 0} days`} icon={Clock} accent="blue" />
        <KpiCard title="Completed Hires" value={report?.timeToHire?.hiredCount ?? 0} icon={Award} accent="green" />
      </div>

      <DataTable
        columns={columns}
        data={report?.timeToHire?.samples || []}
        emptyTitle="No completed hires yet"
        emptyDescription="Time-to-hire records appear once candidates reach Hired status."
      />
    </div>
  );
};

export default TimeToHireReportsPage;
