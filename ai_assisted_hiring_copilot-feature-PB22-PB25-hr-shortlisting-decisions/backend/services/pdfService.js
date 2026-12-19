const PDFDocument = require('pdfkit');

const generateOfferLetterText = ({ candidateName, jobTitle, department }) => {
  return `SURGE GLOBAL — OFFER OF EMPLOYMENT\n\nDate: ${new Date().toLocaleDateString()}\n\nDear ${candidateName},\n\nWe are pleased to offer you the position of ${jobTitle} in the ${department} department at Surge Global. Your technical expertise and interview performance impressed our hiring panel.\n\nPlease confirm your acceptance within 5 business days.\n\nSincerely,\nHuman Resources & Hiring Management\nSurge Global`;
};

const generateHiringReportPDFBuffer = (report) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 48 });
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    doc.fontSize(20).fillColor('#102B46').text('Surge Global — Recruitment & Hiring Report');
    doc.moveDown(0.5);
    doc.fontSize(10).fillColor('#475569').text(`Generated At: ${new Date(report.generatedAt).toLocaleString()}`);
    doc.moveDown(1);

    doc.fontSize(14).fillColor('#102B46').text('Executive Summary');
    doc.moveDown(0.4);
    const t = report.totals || {};
    [
      `Total Vacancies: ${t.vacancies ?? 0} (Published: ${t.publishedVacancies ?? 0})`,
      `Total Applications: ${t.applications ?? 0}`,
      `Shortlisted Candidates: ${t.shortlisted ?? 0}`,
      `Security / Bias Flagged: ${t.flagged ?? 0}`,
      `Interviews Conducted: ${t.interviews ?? 0}`,
      `Total Hired: ${t.hired ?? 0}`,
      `Average AI Match Score: ${t.averageAiScore ?? 0}%`,
      `Average Time to Hire: ${report.timeToHire?.averageDays ?? 0} days`
    ].forEach((line) => doc.fontSize(11).fillColor('#1E293B').text(`• ${line}`));

    doc.moveDown(1);
    doc.fontSize(14).fillColor('#102B46').text('Department Breakdown');
    doc.moveDown(0.4);
    (report.departmentBreakdown || []).forEach((d) => {
      doc.fontSize(10).fillColor('#1E293B').text(
        `${d.department}: ${d.vacancies} vacancies | ${d.applications} applications | ${d.shortlisted} shortlisted | ${d.hired} hired`
      );
    });

    doc.end();
  });
};

module.exports = { generateOfferLetterText, generateHiringReportPDFBuffer };