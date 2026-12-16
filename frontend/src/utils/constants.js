export const ROLE_DASHBOARD_MAP = {
  Candidate: '/candidate/dashboard',
  HR: '/hr/dashboard',
  Interviewer: '/interviewer/dashboard',
  HiringManager: '/hiring-manager/dashboard',
  Management: '/management/dashboard',
  Admin: '/hr/dashboard'
};

export const ROLE_LABELS = {
  Candidate: 'Candidate',
  HR: 'HR & Recruiter',
  Interviewer: 'Interviewer',
  HiringManager: 'Hiring Manager',
  Management: 'Executive Management',
  Admin: 'System Administrator'
};

export const STATUS_COLORS = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Approved: 'bg-blue-50 text-blue-700 border-blue-200',
  Published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Closed: 'bg-slate-100 text-slate-600 border-slate-200',
  Applied: 'bg-slate-100 text-slate-700 border-slate-200',
  Screened: 'bg-blue-50 text-blue-700 border-blue-200',
  Shortlisted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  OnHold: 'bg-amber-50 text-amber-700 border-amber-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
  Hired: 'bg-[#16A078]/15 text-[#16A078] border-[#16A078]/30',
  Scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Cancelled: 'bg-slate-100 text-slate-600 border-slate-200'
};

export const DEMO_ACCOUNTS = [
  { role: 'Candidate', email: 'candidate@surgeglobal.demo', password: 'Password123!' },
  { role: 'HR', email: 'hr@surgeglobal.demo', password: 'Password123!' },
  { role: 'Interviewer', email: 'interviewer@surgeglobal.demo', password: 'Password123!' },
  { role: 'HiringManager', email: 'hiringmanager@surgeglobal.demo', password: 'Password123!' },
  { role: 'Management', email: 'management@surgeglobal.demo', password: 'Password123!' }
];
