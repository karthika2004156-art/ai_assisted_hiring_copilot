import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { applicationAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import { formatDateTime, getScoreBadgeClass } from '../../utils/formatters';

const CandidateProfileDetailPage = () => {
  const { id } = useParams();
  const { showToast } = useToast();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    applicationAPI
      .getById(id)
      .then((res) => setApp(res.data?.data))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load candidate profile.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDownloadCV = async () => {
    try {
      const res = await applicationAPI.downloadCV(app._id);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url;
      a.setAttribute('download', app.cvOriginalName || 'candidate-cv.pdf');
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      showToast('Failed to download CV', 'error');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error || !app) return <ErrorAlert message={error || 'Candidate not found'} />;

  return (
    <div className="space-y-6">
      <Link to="/hr/applications" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Applications
      </Link>

      <PageHeader
        title={app.candidateName}
        subtitle={`${app.candidateEmail} • Applied for ${app.vacancyId?.title || 'Role'} on ${formatDateTime(app.createdAt)}`}
        actions={
          <button onClick={handleDownloadCV} className="btn-primary">
            <Download className="h-4 w-4" /> Download Original CV
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card space-y-4 p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={app.status} />
            <span className={`rounded-full border px-3 py-0.5 text-xs font-bold ${getScoreBadgeClass(app.aiScore)}`}>
              AI Match Score: {app.aiScore}%
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-600">
              Mode: {app.aiMode || 'development-mock'}
            </span>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#102B46]">AI Screening Explanation</h3>
            <p className="mt-1 text-sm text-slate-700">{app.aiExplanation}</p>
          </div>

          {app.suspiciousFlag && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
              <div className="flex items-center gap-2 font-bold">
                <ShieldAlert className="h-4 w-4" /> Security / Bias Warning
              </div>
              {app.promptInjectionDetected && <p className="mt-1 text-xs">{app.promptInjectionReason}</p>}
              {(app.biasFlags || []).map((f, idx) => (
                <p key={idx} className="mt-1 text-xs">• {f}</p>
              ))}
            </div>
          )}

          <div>
            <h3 className="text-sm font-bold text-[#102B46]">Anonymised CV Text (Used for AI Evaluation)</h3>
            <div className="mt-2 max-h-64 overflow-y-auto rounded-lg border border-slate-200 bg-[#F4F6F9] p-4 text-xs leading-relaxed text-slate-700">
              {app.anonymisedText || 'No parsed CV text available.'}
            </div>
          </div>
        </div>

        <div className="card space-y-4 p-6">
          <h3 className="text-base font-bold text-[#102B46]">Extracted Profile</h3>
          <div className="space-y-2 text-sm">
            <p><span className="font-semibold">Phone:</span> {app.phone || '—'}</p>
            <p><span className="font-semibold">Education:</span> {app.extractedInfo?.education || '—'}</p>
            <p><span className="font-semibold">Experience:</span> {app.extractedInfo?.experienceYears ?? 0} years</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Matched Required Skills</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(app.matchedRequiredSkills || []).map((s) => (
                <span key={s} className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-[#16A078]">
                  <CheckCircle2 className="h-3 w-3" /> {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Missing Required Skills</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(app.missingRequiredSkills || []).length > 0 ? (
                app.missingRequiredSkills.map((s) => (
                  <span key={s} className="rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700">{s}</span>
                ))
              ) : (
                <span className="text-xs text-slate-500">None</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateProfileDetailPage;
