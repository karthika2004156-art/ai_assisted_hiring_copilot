const AuditLog = require('../models/AuditLog');
const { buildHiringReport, exportHiringReportCSV } = require('../services/reportService');
const { generateHiringReportPDFBuffer } = require('../services/pdfService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const getHiringReport = asyncHandler(async (req, res) => {
  const report = await buildHiringReport(req.query);
  return ApiResponse.success(res, report, 'Hiring report generated');
});

const exportHiringReport = asyncHandler(async (req, res) => {
  const format = (req.query.format || 'csv').toLowerCase();
  const report = await buildHiringReport(req.query);

  if (format === 'pdf') {
    const pdfBuffer = await generateHiringReportPDFBuffer(report);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="surge-hiring-report.pdf"');
    return res.send(pdfBuffer);
  }

  if (format === 'json') {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="surge-hiring-report.json"');
    return res.send(JSON.stringify(report, null, 2));
  }

  const csv = exportHiringReportCSV(report);
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="surge-hiring-report.csv"');
  return res.send(csv);
});

const getAuditLogs = asyncHandler(async (req, res) => {
  const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100);
  return ApiResponse.success(res, logs);
});

module.exports = { getHiringReport, exportHiringReport, getAuditLogs };