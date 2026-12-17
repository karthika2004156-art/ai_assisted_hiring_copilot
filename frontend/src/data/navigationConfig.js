export const DASHBOARD_NAVIGATION = {
  Candidate: [
    { label: 'Dashboard', path: '/candidate/dashboard', icon: 'LayoutDashboard' },
    { label: 'My Profile', path: '/candidate/profile', icon: 'User' },
    { label: 'My Applications', path: '/candidate/applications', icon: 'FileText' },
    { label: 'Application Tracking', path: '/candidate/tracking', icon: 'Activity' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
    { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' },
    { label: 'Browse Careers', path: '/careers', icon: 'Briefcase' }
  ],
  HR: [
    { label: 'Dashboard', path: '/hr/dashboard', icon: 'LayoutDashboard' },
    { label: 'Vacancy Management', path: '/hr/vacancies', icon: 'Briefcase' },
    { label: 'Create Vacancy', path: '/hr/vacancies/new', icon: 'PlusCircle' },
    { label: 'Vacancy Approval', path: '/hr/vacancies/approval', icon: 'CheckSquare' },
    { label: 'Applications', path: '/hr/applications', icon: 'Users' },
    { label: 'AI CV Screening', path: '/hr/screening', icon: 'Sparkles' },
    { label: 'Screening Results', path: '/hr/screening-results', icon: 'BarChart3' },
    { label: 'HR Shortlisting', path: '/hr/shortlisting', icon: 'ListChecks' },
    { label: 'Interview Scheduling', path: '/hr/interviews', icon: 'Calendar' },
    { label: 'Feedback Management', path: '/hr/feedback', icon: 'MessageSquare' },
    { label: 'Recruitment Reports', path: '/hr/reports', icon: 'FileSpreadsheet' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
    { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' }
  ],
  Interviewer: [
    { label: 'Dashboard', path: '/interviewer/dashboard', icon: 'LayoutDashboard' },
    { label: 'Assigned Candidates', path: '/interviewer/candidates', icon: 'Users' },
    { label: 'Question Packs', path: '/interviewer/questions', icon: 'HelpCircle' },
    { label: 'Candidate Evaluation', path: '/interviewer/evaluate', icon: 'ClipboardCheck' },
    { label: 'Feedback Form', path: '/interviewer/feedback', icon: 'MessageSquarePlus' },
    { label: 'Interview History', path: '/interviewer/history', icon: 'History' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
    { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' }
  ],
  HiringManager: [
    { label: 'Dashboard', path: '/hiring-manager/dashboard', icon: 'LayoutDashboard' },
    { label: 'Vacancy Approvals', path: '/hr/vacancies/approval', icon: 'CheckSquare' },
    { label: 'Finalist Comparison', path: '/hiring-manager/comparison', icon: 'GitCompare' },
    { label: 'Candidate Review', path: '/hiring-manager/review', icon: 'UserCheck' },
    { label: 'Final Hiring Decision', path: '/hiring-manager/decisions', icon: 'Award' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
    { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' }
  ],
  Management: [
    { label: 'Dashboard', path: '/management/dashboard', icon: 'LayoutDashboard' },
    { label: 'Vacancy Approvals', path: '/hr/vacancies/approval', icon: 'CheckSquare' },
    { label: 'Staff Management', path: '/management/staff', icon: 'UserCog' },
    { label: 'Recruitment Analytics', path: '/management/analytics', icon: 'TrendingUp' },
    { label: 'Pipeline Reports', path: '/management/pipeline', icon: 'Layers' },
    { label: 'Time-to-Hire Reports', path: '/management/time-to-hire', icon: 'Clock' },
    { label: 'Export Reports', path: '/management/export', icon: 'Download' },
    { label: 'Audit Logs', path: '/management/audit-logs', icon: 'ShieldAlert' },
    { label: 'Notifications', path: '/notifications', icon: 'Bell' },
    { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' }
  ]
};

DASHBOARD_NAVIGATION.Admin = [
  ...DASHBOARD_NAVIGATION.HR.slice(0, 2),
  { label: 'Staff Management', path: '/management/staff', icon: 'UserCog' },
  ...DASHBOARD_NAVIGATION.HR.slice(2, -1),
  { label: 'Audit Logs', path: '/management/audit-logs', icon: 'ShieldAlert' },
  { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' }
];
