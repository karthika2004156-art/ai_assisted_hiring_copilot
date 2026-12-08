export const DASHBOARD_NAVIGATION = {
  Candidate: [
    { label: 'Dashboard', path: '/candidate/dashboard', icon: 'LayoutDashboard' },
    { label: 'My Profile', path: '/candidate/profile', icon: 'User' },
    { label: 'My Applications', path: '/candidate/applications', icon: 'FileText' },
    { label: 'Application Tracking', path: '/candidate/tracking', icon: 'Activity' },
    { label: 'Notifications', path: '/candidate/notifications', icon: 'Bell' },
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
    { label: 'Recruitment Reports', path: '/hr/reports', icon: 'FileSpreadsheet' }
  ],
  Interviewer: [
    { label: 'Dashboard', path: '/interviewer/dashboard', icon: 'LayoutDashboard' },
    { label: 'Assigned Candidates', path: '/interviewer/candidates', icon: 'Users' },
    { label: 'Question Packs', path: '/interviewer/questions', icon: 'HelpCircle' },
    { label: 'Candidate Evaluation', path: '/interviewer/evaluate', icon: 'ClipboardCheck' },
    { label: 'Feedback Form', path: '/interviewer/feedback', icon: 'MessageSquarePlus' },
    { label: 'Interview History', path: '/interviewer/history', icon: 'History' }
  ],
  HiringManager: [
    { label: 'Dashboard', path: '/hiring-manager/dashboard', icon: 'LayoutDashboard' },
    { label: 'Vacancy Approvals', path: '/hr/vacancies/approval', icon: 'CheckSquare' },
    { label: 'Finalist Comparison', path: '/hiring-manager/comparison', icon: 'GitCompare' },
    { label: 'Candidate Review', path: '/hiring-manager/review', icon: 'UserCheck' },
    { label: 'Final Hiring Decision', path: '/hiring-manager/decisions', icon: 'Award' }
  ],
  Management: [
    { label: 'Dashboard', path: '/management/dashboard', icon: 'LayoutDashboard' },
    { label: 'Vacancy Approvals', path: '/hr/vacancies/approval', icon: 'CheckSquare' },
    { label: 'Recruitment Analytics', path: '/management/analytics', icon: 'TrendingUp' },
    { label: 'Pipeline Reports', path: '/management/pipeline', icon: 'Layers' },
    { label: 'Time-to-Hire Reports', path: '/management/time-to-hire', icon: 'Clock' },
    { label: 'Export Reports', path: '/management/export', icon: 'Download' }
  ]
};

DASHBOARD_NAVIGATION.Admin = DASHBOARD_NAVIGATION.HR;
