import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { reportAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import KpiCard from '../../components/dashboard/KpiCard';
import { PipelineBarChart, DepartmentPieChart } from '../../components/charts/PipelineChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const RecruitmentReportsPage = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    reportAPI
      .getHiring()
      .then((res) => setReport(res.data?.data))
      .finally(() => setLoading(false));
  }, []);

  const handleExport = async (format) => {
    try {
      const res = await reportAPI.exportReport(format);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `surge-hiring-report.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast(`Exported ${format.toUpperCase()} report`);
    } catch {
      showToast('Failed to export report', 'error');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recruitment Reports"
        subtitle="FR09: Live MongoDB hiring metrics with downloadable CSV and PDF exports."
        actions={
          <>
            <button onClick={() => handleExport('csv')} className="btn-secondary">
              <Download className="h-4 w-4" /> Export CSV
            </button>
            <button onClick={() => handleExport('pdf')} className="btn-primary">
              <Download className="h-4 w-4" /> Export PDF
            </button>
          </>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Vacancies" value={report?.totals?.vacancies} accent="navy" />
        <KpiCard title="Applications" value={report?.totals?.applications} accent="blue" />
        <KpiCard title="Shortlisted" value={report?.totals?.shortlisted} accent="green" />
        <KpiCard title="Hired" value={report?.totals?.hired} accent="green" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PipelineBarChart data={report?.pipelineBreakdown || []} />
        <DepartmentPieChart data={report?.departmentBreakdown || []} />
      </div>
    </div>
  );
};

export default RecruitmentReportsPage;
