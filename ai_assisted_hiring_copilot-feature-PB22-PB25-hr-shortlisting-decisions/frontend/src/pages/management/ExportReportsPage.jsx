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
        <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Optional Department Filter</label>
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
            <Tilt3DCard maxTilt={4} className="h-full">
              <div className="card card-3d-hover group flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#171717] text-white shadow-[0_10px_24px_-8px_rgba(23,23,23,0.45)] transition-all duration-300 ease-surge-spring group-hover:scale-110 group-hover:bg-[#E91D27] group-hover:shadow-[0_12px_26px_-6px_rgba(233,29,39,0.5)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#000000]">{title}</h3>
                  <p className="mt-1 text-sm text-[#747474]">{desc}</p>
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
