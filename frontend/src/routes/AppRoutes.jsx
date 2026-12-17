import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';

// Public
import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import CareersPage from '../pages/public/CareersPage';
import JobDetailsPage from '../pages/public/JobDetailsPage';
import ApplicationFormPage from '../pages/public/ApplicationFormPage';
import ApplicationConfirmationPage from '../pages/public/ApplicationConfirmationPage';
import PrivacyPolicyPage from '../pages/public/PrivacyPolicyPage';
import ContactPage from '../pages/public/ContactPage';

// Auth
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';
import AccountSecurityPage from '../pages/auth/AccountSecurityPage';

// Candidate
import CandidateDashboardPage from '../pages/candidate/CandidateDashboardPage';
import CandidateProfilePage from '../pages/candidate/CandidateProfilePage';
import MyApplicationsPage from '../pages/candidate/MyApplicationsPage';
import ApplicationTrackingPage from '../pages/candidate/ApplicationTrackingPage';
import NotificationsPage from '../pages/candidate/NotificationsPage';

// HR
import HRDashboardPage from '../pages/hr/HRDashboardPage';
import VacancyManagementPage from '../pages/hr/VacancyManagementPage';
import CreateVacancyPage from '../pages/hr/CreateVacancyPage';
import EditVacancyPage from '../pages/hr/EditVacancyPage';
import VacancyApprovalPage from '../pages/hr/VacancyApprovalPage';
import ApplicationManagementPage from '../pages/hr/ApplicationManagementPage';
import AIScreeningPage from '../pages/hr/AIScreeningPage';
import ScreeningResultsPage from '../pages/hr/ScreeningResultsPage';
import CandidateProfileDetailPage from '../pages/hr/CandidateProfileDetailPage';
import HRShortlistingPage from '../pages/hr/HRShortlistingPage';
import InterviewSchedulingPage from '../pages/hr/InterviewSchedulingPage';
import FeedbackManagementPage from '../pages/hr/FeedbackManagementPage';
import RecruitmentReportsPage from '../pages/hr/RecruitmentReportsPage';

// Interviewer
import InterviewerDashboardPage from '../pages/interviewer/InterviewerDashboardPage';
import AssignedCandidatesPage from '../pages/interviewer/AssignedCandidatesPage';
import InterviewQuestionPacksPage from '../pages/interviewer/InterviewQuestionPacksPage';
import CandidateEvaluationPage from '../pages/interviewer/CandidateEvaluationPage';
import FeedbackFormPage from '../pages/interviewer/FeedbackFormPage';
import InterviewHistoryPage from '../pages/interviewer/InterviewHistoryPage';

// Hiring Manager
import HiringManagerDashboardPage from '../pages/hiring-manager/HiringManagerDashboardPage';
import FinalistComparisonPage from '../pages/hiring-manager/FinalistComparisonPage';
import CandidateReviewPage from '../pages/hiring-manager/CandidateReviewPage';
import FinalHiringDecisionPage from '../pages/hiring-manager/FinalHiringDecisionPage';

// Management
import ManagementDashboardPage from '../pages/management/ManagementDashboardPage';
import RecruitmentAnalyticsPage from '../pages/management/RecruitmentAnalyticsPage';
import PipelineReportsPage from '../pages/management/PipelineReportsPage';
import TimeToHireReportsPage from '../pages/management/TimeToHireReportsPage';
import ExportReportsPage from '../pages/management/ExportReportsPage';
import StaffManagementPage from '../pages/management/StaffManagementPage';
import AuditLogsPage from '../pages/management/AuditLogsPage';

const AppRoutes = () => (
  <Routes>
    {/* Public & Auth Routes */}
    <Route element={<PublicLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/careers" element={<CareersPage />} />
      <Route path="/careers/:id" element={<JobDetailsPage />} />
      <Route path="/apply/:vacancyId" element={<ApplicationFormPage />} />
      <Route path="/application-confirmation" element={<ApplicationConfirmationPage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
    </Route>

    {/* Protected Candidate Routes */}
    <Route
      element={
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/candidate/dashboard" element={<CandidateDashboardPage />} />
      <Route path="/candidate/profile" element={<CandidateProfilePage />} />
      <Route path="/candidate/applications" element={<MyApplicationsPage />} />
      <Route path="/candidate/tracking" element={<ApplicationTrackingPage />} />
      <Route path="/candidate/notifications" element={<NotificationsPage />} />
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route path="/account/security" element={<AccountSecurityPage />} />
    </Route>

    {/* Protected HR / Admin / Staff Routes */}
    <Route
      element={
        <ProtectedRoute allowedRoles={['HR', 'Admin', 'HiringManager', 'Management']}>
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/hr/dashboard" element={<HRDashboardPage />} />
      <Route path="/hr/vacancies" element={<VacancyManagementPage />} />
      <Route path="/hr/vacancies/new" element={<CreateVacancyPage />} />
      <Route path="/hr/vacancies/:id/edit" element={<EditVacancyPage />} />
      <Route path="/hr/vacancies/approval" element={<VacancyApprovalPage />} />
      <Route path="/hr/applications" element={<ApplicationManagementPage />} />
      <Route path="/hr/screening" element={<AIScreeningPage />} />
      <Route path="/hr/screening-results" element={<ScreeningResultsPage />} />
      <Route path="/hr/candidates/:id" element={<CandidateProfileDetailPage />} />
      <Route path="/hr/shortlisting" element={<HRShortlistingPage />} />
      <Route path="/hr/interviews" element={<InterviewSchedulingPage />} />
      <Route path="/hr/feedback" element={<FeedbackManagementPage />} />
      <Route path="/hr/reports" element={<RecruitmentReportsPage />} />
    </Route>

    {/* Protected Interviewer Routes */}
    <Route
      element={
        <ProtectedRoute allowedRoles={['Interviewer', 'HR', 'HiringManager', 'Admin']}>
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/interviewer/dashboard" element={<InterviewerDashboardPage />} />
      <Route path="/interviewer/candidates" element={<AssignedCandidatesPage />} />
      <Route path="/interviewer/questions" element={<InterviewQuestionPacksPage />} />
      <Route path="/interviewer/evaluate" element={<CandidateEvaluationPage />} />
      <Route path="/interviewer/feedback" element={<FeedbackFormPage />} />
      <Route path="/interviewer/history" element={<InterviewHistoryPage />} />
    </Route>

    {/* Protected Hiring Manager Routes */}
    <Route
      element={
        <ProtectedRoute allowedRoles={['HiringManager', 'Management', 'Admin']}>
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/hiring-manager/dashboard" element={<HiringManagerDashboardPage />} />
      <Route path="/hiring-manager/comparison" element={<FinalistComparisonPage />} />
      <Route path="/hiring-manager/review" element={<CandidateReviewPage />} />
      <Route path="/hiring-manager/decisions" element={<FinalHiringDecisionPage />} />
    </Route>

    {/* Protected Management Routes */}
    <Route
      element={
        <ProtectedRoute allowedRoles={['Management', 'Admin']}>
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/management/dashboard" element={<ManagementDashboardPage />} />
      <Route path="/management/analytics" element={<RecruitmentAnalyticsPage />} />
      <Route path="/management/pipeline" element={<PipelineReportsPage />} />
      <Route path="/management/time-to-hire" element={<TimeToHireReportsPage />} />
      <Route path="/management/export" element={<ExportReportsPage />} />
      <Route path="/management/staff" element={<StaffManagementPage />} />
      <Route path="/management/audit-logs" element={<AuditLogsPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
