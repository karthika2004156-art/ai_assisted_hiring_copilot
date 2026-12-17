import { useState } from 'react';
import { Download, FileSpreadsheet, FileText, Code } from 'lucide-react';
import { reportAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import RevealOnScroll from '../../components/common/RevealOnScroll';

const ExportReportsPage = () => {
  const { showToast } = useToast();
  const [department, setDepartment] = useState('');
  const [downloading, setDownloading] = useState('');

  const handleDownload = async (format) => {
    setDownloading(format);
    try {
      const params = department ? { department } : {};
      const res = await reportAPI.exportReport(format, params);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `surge-hiring-report.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast(`Downloaded ${format.toUpperCase()} report`);
    } catch {
      showToast(`Failed to export ${format.toUpperCase()}`, 'error');
    } finally {
      setDownloading('');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Export Recruitment Reports" subtitle="Download live database hiring reports in CSV, PDF, or JSON formats." />

      <div className="card p-6">
        <label className="mb-1.5 block text-sm font-semibold text-[#102B46]">Optional Department Filter</label>
        <input
          className="input-field max-w-sm"
          placeholder="e.g., Engineering"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { fmt: 'csv', title: 'CSV Spreadsheet', desc: 'Candidate-level export compatible with Excel and BI tools.', icon: FileSpreadsheet },
          { fmt: 'pdf', title: 'Executive PDF Report', desc: 'Formatted leadership summary with KPI totals and department metrics.', icon: FileText },
          { fmt: 'json', title: 'Structured JSON', desc: 'Full machine-readable hiring report including AI audit metadata.', icon: Code }
        ].map(({ fmt, title, desc, icon: Icon }, idx) => (
          <RevealOnScroll key={fmt} delay={idx * 80}>
            <Tilt3DCard maxTilt={5} className="h-full">
              <div className="card card-3d-hover flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-500/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#102B46]">{title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{desc}</p>
                </div>
                <button onClick={() => handleDownload(fmt)} disabled={downloading === fmt} className="btn-primary mt-6 w-full">
                  <Download className="h-4 w-4" /> {downloading === fmt ? 'Exporting...' : `Download ${fmt.toUpperCase()}`}
                </button>
              </div>
            </Tilt3DCard>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
};

export default ExportReportsPage;
