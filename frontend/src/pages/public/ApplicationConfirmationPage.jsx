import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

const ApplicationConfirmationPage = () => {
  const { state } = useLocation();
  const app = state?.application;
  const vacancy = state?.vacancy;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="card p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-[#16A078]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-[#102B46]">Application Submitted!</h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for applying{vacancy ? ` for ${vacancy.title}` : ''}. Your CV has been safely received and queued for HR review.
        </p>

        {app && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-[#F4F6F9] p-5 text-left text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Application ID</span>
              <span className="font-mono text-xs font-semibold text-[#102B46]">{app._id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Candidate</span>
              <span className="font-semibold text-[#102B46]">{app.candidateName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Current Stage</span>
              <StatusBadge status={app.status} />
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/candidate/applications" className="btn-primary">
            Track My Application <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/careers" className="btn-secondary">
            Browse More Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ApplicationConfirmationPage;
