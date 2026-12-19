import { useEffect, useState } from 'react';
import { reportAPI } from '../../services/api';
import PageHeader from '../../components/common/PageHeader';
import KpiCard from '../../components/dashboard/KpiCard';
import { PipelineBarChart, DepartmentPieChart } from '../../components/charts/PipelineChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const RecruitmentAnalyticsPage = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportAPI.getHiring().then((res) => setReport(res.data?.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <PageHeader title="Recruitment Analytics" subtitle="AI screening metrics, prompt-injection defense counts, and conversion rates." />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Avg AI Match Score" value={`${report?.totals?.averageAiScore ?? 0}%`} accent="blue" />
        <KpiCard title="OpenAI Evaluations" value={report?.aiMetrics?.openaiCount ?? 0} accent="green" />
        <KpiCard title="Mock Mode Evaluations" value={report?.aiMetrics?.mockCount ?? 0} accent="amber" />
        <KpiCard title="Prompt Injections Blocked" value={report?.aiMetrics?.promptInjections ?? 0} accent="rose" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PipelineBarChart data={report?.pipelineBreakdown || []} />
        <DepartmentPieChart data={report?.departmentBreakdown || []} />
      </div>
    </div>
  );
};

export default RecruitmentAnalyticsPage;
