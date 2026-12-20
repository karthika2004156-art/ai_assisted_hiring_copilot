import { useEffect, useState } from 'react';
import { reportAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/tables/DataTable';
import { PipelineBarChart } from '../../components/charts/PipelineChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const PipelineReportsPage = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportAPI.getHiring().then((res) => setReport(res.data?.data)).finally(() => setLoading(false));
  }, []);

  const deptColumns = [
    { key: 'department', header: 'Department', render: (r) => <span className="font-semibold text-[#171717]">{r.department}</span> },
    { key: 'vacancies', header: 'Vacancies' },
    { key: 'applications', header: 'Applications' },
    { key: 'shortlisted', header: 'Shortlisted' },
    { key: 'hired', header: 'Hired' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader title="Pipeline Reports" subtitle="Departmental funnel conversion from application to hire." />
      <PipelineBarChart data={report?.pipelineBreakdown || []} />
      <DataTable columns={deptColumns} data={report?.departmentBreakdown || []} emptyTitle="No departmental pipeline data yet" />
    </div>
  );
};

export default PipelineReportsPage;
