const Vacancy = require('../models/Vacancy');
const Application = require('../models/Application');
const Interview = require('../models/Interview');

const buildHiringReport = async (filters = {}) => {
  const appQuery = {};
  if (filters.vacancyId) appQuery.vacancyId = filters.vacancyId;
  if (filters.status) appQuery.status = filters.status;
  if (filters.from || filters.to) {
    appQuery.createdAt = {};
    if (filters.from) appQuery.createdAt.$gte = new Date(filters.from);
    if (filters.to) appQuery.createdAt.$lte = new Date(filters.to);
  }

  const [vacancies, applications, interviews] = await Promise.all([
    Vacancy.find().lean(),
    Application.find(appQuery).populate('vacancyId', 'title department').lean(),
    Interview.find().populate({ path: 'applicationId', populate: { path: 'vacancyId', select: 'title department' } }).lean()
  ]);

  const filteredApps = filters.department
    ? applications.filter((a) => a.vacancyId?.department?.toLowerCase() === filters.department.toLowerCase())
    : applications;

  const avgScore = filteredApps.length
    ? Math.round(filteredApps.reduce((sum, a) => sum + (a.aiScore || 0), 0) / filteredApps.length)
    : 0;

  const pipelineStatuses = ['Applied', 'Screened', 'Shortlisted', 'OnHold', 'Hired', 'Rejected'];
  const pipelineBreakdown = pipelineStatuses.map((stage) => ({
    stage,
    count: filteredApps.filter((a) => a.status === stage).length
  }));

  const deptMap = {};
  vacancies.forEach((v) => {
    const dept = v.department || 'General';
    if (!deptMap[dept]) deptMap[dept] = { department: dept, vacancies: 0, applications: 0, shortlisted: 0, hired: 0 };
    deptMap[dept].vacancies += 1;
  });
  filteredApps.forEach((a) => {
    const dept = a.vacancyId?.department || 'General';
    if (!deptMap[dept]) deptMap[dept] = { department: dept, vacancies: 0, applications: 0, shortlisted: 0, hired: 0 };
    deptMap[dept].applications += 1;
    if (a.status === 'Shortlisted') deptMap[dept].shortlisted += 1;
    if (a.status === 'Hired') deptMap[dept].hired += 1;
  });

  const hiredApps = filteredApps.filter((a) => a.status === 'Hired');
  const hireDurations = hiredApps.map((a) => {
    const end = a.hiredAt ? new Date(a.hiredAt) : new Date(a.updatedAt || a.createdAt);
    const start = new Date(a.createdAt);
    return Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  });
  const averageDays = hireDurations.length
    ? Math.round((hireDurations.reduce((s, d) => s + d, 0) / hireDurations.length) * 10) / 10
    : 0;

  return {
    generatedAt: new Date().toISOString(),
    totals: {
      vacancies: vacancies.length,
      publishedVacancies: vacancies.filter((v) => v.status === 'Published').length,
      applications: filteredApps.length,
      screened: filteredApps.filter((a) => a.status === 'Screened').length,
      shortlisted: filteredApps.filter((a) => a.status === 'Shortlisted').length,
      onHold: filteredApps.filter((a) => a.status === 'OnHold').length,
      rejected: filteredApps.filter((a) => a.status === 'Rejected').length,
      flagged: filteredApps.filter((a) => a.suspiciousFlag || a.promptInjectionDetected).length,
      interviews: interviews.length,
      hired: hiredApps.length || interviews.filter((i) => i.finalDecision === 'Hired').length,
      averageAiScore: avgScore
    },
    pipelineBreakdown,
    departmentBreakdown: Object.values(deptMap),
    timeToHire: {
      averageDays,
      hiredCount: hiredApps.length,
      samples: hiredApps.map((a) => ({
        candidateName: a.candidateName,
        role: a.vacancyId?.title || 'Role',
        department: a.vacancyId?.department || 'General',
        days: Math.max(1, Math.round(((a.hiredAt ? new Date(a.hiredAt) : new Date(a.updatedAt)) - new Date(a.createdAt)) / (1000 * 60 * 60 * 24)))
      }))
    },
    aiMetrics: {
      openaiCount: filteredApps.filter((a) => a.aiMode === 'openai').length,
      mockCount: filteredApps.filter((a) => a.aiMode !== 'openai').length,
      promptInjections: filteredApps.filter((a) => a.promptInjectionDetected).length,
      biasFlagsCount: filteredApps.filter((a) => (a.biasFlags || []).length > 0).length
    },
    applications: filteredApps.map((a) => ({
      _id: a._id,
      candidateName: a.candidateName,
      candidateEmail: a.candidateEmail,
      vacancyId: a.vacancyId,
      aiScore: a.aiScore,
      aiMode: a.aiMode,
      isMock: a.isMock,
      suspiciousFlag: a.suspiciousFlag,
      promptInjectionDetected: a.promptInjectionDetected,
      status: a.status,
      finalDecision: a.finalDecision,
      createdAt: a.createdAt
    }))
  };
};

const exportHiringReportCSV = (report) => {
  const headers = ['Candidate Name', 'Email', 'Vacancy', 'Department', 'AI Score', 'AI Mode', 'Flagged', 'Status', 'Applied At'];
  const rows = (report.applications || []).map((a) => [
    `"${(a.candidateName || '').replace(/"/g, '""')}"`,
    `"${(a.candidateEmail || '').replace(/"/g, '""')}"`,
    `"${(a.vacancyId?.title || '').replace(/"/g, '""')}"`,
    `"${(a.vacancyId?.department || '').replace(/"/g, '""')}"`,
    a.aiScore ?? 0,
    a.aiMode || 'development-mock',
    a.suspiciousFlag ? 'Yes' : 'No',
    a.status || 'Applied',
    a.createdAt ? new Date(a.createdAt).toISOString() : ''
  ]);
  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
};

module.exports = { buildHiringReport, exportHiringReportCSV };