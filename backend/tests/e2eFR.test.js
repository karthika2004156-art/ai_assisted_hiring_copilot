require('dotenv').config();
const assert = require('assert');
const http = require('http');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const PDFDocument = require('pdfkit');
const connectDB = require('../config/database');
const app = require('../server');
const Vacancy = require('../models/Vacancy');
const Application = require('../models/Application');
const Interview = require('../models/Interview');
const Feedback = require('../models/Feedback');
const Notification = require('../models/Notification');
const User = require('../models/User');

const api = (server, method, urlPath, { token, body, isMultipart } = {}) =>
  new Promise((resolve, reject) => {
    const addr = server.address();
    const headers = {};
    if (token) headers.Authorization = `Bearer ${token}`;
    let payload = body;
    if (body && !isMultipart) {
      payload = JSON.stringify(body);
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(payload);
    } else if (isMultipart) {
      headers['Content-Type'] = isMultipart.contentType;
      headers['Content-Length'] = payload.length;
    }

    const req = http.request({ hostname: '127.0.0.1', port: addr.port, path: urlPath, method, headers }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        const text = buf.toString('utf8');
        try {
          resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(text), raw: buf });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, body: text, raw: buf });
        }
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });

const createTestPDFBuffer = (text) =>
  new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    doc.fontSize(12).text(text);
    doc.end();
  });

const buildMultipartCV = (fields, fileField, filename, fileBuf, mimeType) => {
  const boundary = '----SurgeTestBoundary' + Date.now();
  const parts = [];
  for (const [k, v] of Object.entries(fields)) {
    parts.push(Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="${k}"\r\n\r\n${v}\r\n`));
  }
  parts.push(
    Buffer.from(
      `--${boundary}\r\nContent-Disposition: form-data; name="${fileField}"; filename="${filename}"\r\nContent-Type: ${mimeType}\r\n\r\n`
    )
  );
  parts.push(fileBuf);
  parts.push(Buffer.from(`\r\n--${boundary}--\r\n`));
  return { payload: Buffer.concat(parts), contentType: `multipart/form-data; boundary=${boundary}` };
};

(async () => {
  await connectDB();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  let createdVacancyId = null;
  let createdAppId = null;
  let createdInterviewId = null;
  let createdStaffId = null;
  let uploadedFilename = null;

  try {
    const login = async (email) => {
      const r = await api(server, 'POST', '/api/auth/login', { body: { email, password: 'Password123!' } });
      assert.strictEqual(r.status, 200, `Login failed for ${email}`);
      return r.body.data.token;
    };

    const hrToken = await login('hr@surgeglobal.demo');
    const mgmtToken = await login('management@surgeglobal.demo');
    const candToken = await login('candidate@surgeglobal.demo');
    const intToken = await login('interviewer@surgeglobal.demo');
    const hmToken = await login('hiringmanager@surgeglobal.demo');

    // FR01: Create Vacancy
    const vRes = await api(server, 'POST', '/api/vacancies', {
      token: hrToken,
      body: {
        title: 'E2E Test Cloud Architect',
        department: 'Cloud Engineering',
        responsibilities: 'Design resilient cloud systems',
        requiredSkills: ['AWS', 'Docker', 'Node.js'],
        preferredSkills: ['Kubernetes'],
        experienceYears: 5
      }
    });
    assert.strictEqual(vRes.status, 201);
    createdVacancyId = vRes.body.data._id;
    assert.strictEqual(vRes.body.data.status, 'Pending');

    // FR02: Approve & Publish Vacancy
    const appRes = await api(server, 'PUT', `/api/vacancies/${createdVacancyId}/status`, {
      token: mgmtToken,
      body: { status: 'Approved', approvalComments: 'Approved for Q4 hiring' }
    });
    assert.strictEqual(appRes.status, 200);
    const pubRes = await api(server, 'PUT', `/api/vacancies/${createdVacancyId}/status`, {
      token: hrToken,
      body: { status: 'Published' }
    });
    assert.strictEqual(pubRes.status, 200);

    // Public careers only lists Published
    const pubList = await api(server, 'GET', '/api/vacancies');
    assert.strictEqual(pubList.status, 200);
    assert.ok(pubList.body.data.every((v) => v.status === 'Published'));

    // FR03 + FR04: Candidate submits PDF CV
    const pdfBuf = await createTestPDFBuffer(
      'E2E Candidate Profile. 6 years of experience in AWS, Docker, Node.js, and Kubernetes architecture. Built scalable cloud platforms.'
    );
    const mp = buildMultipartCV(
      {
        vacancyId: createdVacancyId,
        candidateName: 'E2E Candidate',
        candidateEmail: 'candidate@surgeglobal.demo'
      },
      'cv',
      'e2e-cv.pdf',
      pdfBuf,
      'application/pdf'
    );
    const submitRes = await api(server, 'POST', '/api/applications', {
      token: candToken,
      body: mp.payload,
      isMultipart: mp
    });
    assert.strictEqual(submitRes.status, 201, JSON.stringify(submitRes.body));
    createdAppId = submitRes.body.data._id;
    uploadedFilename = path.basename(submitRes.body.data.cvFileUrl);
    assert.strictEqual(submitRes.body.data.status, 'Screened'); // Human-in-the-loop: never auto-shortlisted
    assert.ok(submitRes.body.data.aiScore >= 85);

    // Security check: CV file is protected via authorised endpoint and NOT public /uploads
    const staticCheck = await api(server, 'GET', `/uploads/cvs/${uploadedFilename}`);
    assert.strictEqual(staticCheck.status, 404);
    const cvDownload = await api(server, 'GET', `/api/applications/${createdAppId}/cv`, { token: hrToken });
    assert.strictEqual(cvDownload.status, 200);

    // FR05: HR Shortlisting
    const shortlistRes = await api(server, 'PUT', `/api/applications/${createdAppId}/status`, {
      token: hrToken,
      body: { status: 'Shortlisted', hrNotes: 'Strong cloud skills' }
    });
    assert.strictEqual(shortlistRes.status, 200);
    assert.strictEqual(shortlistRes.body.data.status, 'Shortlisted');

    // FR06: Schedule Interview
    const intRes = await api(server, 'POST', '/api/interviews', {
      token: hrToken,
      body: {
        applicationId: createdAppId,
        stage: 'Technical Panel',
        scheduledDate: new Date(Date.now() + 86400000).toISOString(),
        interviewerName: 'Kasun Silva (Interviewer)',
        passThreshold: 60
      }
    });
    assert.strictEqual(intRes.status, 201);
    createdInterviewId = intRes.body.data._id;
    assert.ok(intRes.body.data.generatedQuestions.length >= 3);

    // FR07: Submit Interview Feedback
    const fbRes = await api(server, 'POST', '/api/feedback', {
      token: intToken,
      body: {
        interviewId: createdInterviewId,
        interviewerName: 'Kasun Silva (Interviewer)',
        technicalScore: 90,
        communicationScore: 85,
        cultureFitScore: 88,
        recommendation: 'Strong Hire',
        notes: 'Excellent architecture depth'
      }
    });
    assert.strictEqual(fbRes.status, 201);
    assert.strictEqual(fbRes.body.data.passed, true);

    // FR08: Final Hiring Decision
    const decRes = await api(server, 'PUT', `/api/interviews/${createdInterviewId}/decision`, {
      token: hmToken,
      body: { finalDecision: 'Hired' }
    });
    assert.strictEqual(decRes.status, 200);
    assert.strictEqual(decRes.body.data.finalDecision, 'Hired');
    assert.ok(decRes.body.data.offerLetterText.includes('OFFER OF EMPLOYMENT'));

    // FR09: Notifications & Reports (JSON + CSV + PDF)
    const notifRes = await api(server, 'GET', '/api/notifications', { token: candToken });
    assert.strictEqual(notifRes.status, 200);
    assert.ok(notifRes.body.data.length >= 1);

    const repRes = await api(server, 'GET', '/api/reports/hiring', { token: mgmtToken });
    assert.strictEqual(repRes.status, 200);
    assert.ok(repRes.body.data.totals.hired >= 1);

    const csvRes = await api(server, 'GET', '/api/reports/export?format=csv', { token: mgmtToken });
    assert.strictEqual(csvRes.status, 200);
    assert.ok(String(csvRes.body).includes('Candidate Name,Email'));

    const pdfRepRes = await api(server, 'GET', '/api/reports/export?format=pdf', { token: mgmtToken });
    assert.strictEqual(pdfRepRes.status, 200);
    assert.ok(pdfRepRes.raw.slice(0, 4).toString() === '%PDF');

    // Staff Provisioning & Role Update (Management/Admin)
    const staffEmail = `e2e.staff.${Date.now()}@surgeglobal.demo`;
    const staffRes = await api(server, 'POST', '/api/auth/users', {
      token: mgmtToken,
      body: { name: 'E2E Staff', email: staffEmail, password: 'Password123!', role: 'Interviewer', department: 'QA' }
    });
    assert.strictEqual(staffRes.status, 201);
    createdStaffId = staffRes.body.data._id;

    const staffUpdate = await api(server, 'PUT', `/api/auth/users/${createdStaffId}`, {
      token: mgmtToken,
      body: { role: 'HR', isActive: true }
    });
    assert.strictEqual(staffUpdate.status, 200);
    assert.strictEqual(staffUpdate.body.data.role, 'HR');

    // Contact Inquiry Persistence
    const contactRes = await api(server, 'POST', '/api/notifications/contact', {
      body: { name: 'E2E Inquiry', email: 'inquiry@example.com', subject: 'Role Question', message: 'Hello team' }
    });
    assert.strictEqual(contactRes.status, 201);

    console.log('E2E FR01-FR09 + Staff Provisioning + Contact Inquiry verification passed 100%!');
  } finally {
    // Cleanup E2E test records
    if (createdStaffId) {
      await User.findByIdAndDelete(createdStaffId);
    }
    await Notification.deleteMany({ relatedEntityType: 'Contact', message: /inquiry@example\.com/ });
    if (createdInterviewId) {
      await Feedback.deleteMany({ interviewId: createdInterviewId });
      await Interview.findByIdAndDelete(createdInterviewId);
    }
    if (createdAppId) {
      await Notification.deleteMany({ relatedEntityId: createdAppId });
      await Application.findByIdAndDelete(createdAppId);
    }
    if (createdVacancyId) {
      await Notification.deleteMany({ relatedEntityId: createdVacancyId });
      await Vacancy.findByIdAndDelete(createdVacancyId);
    }
    if (uploadedFilename) {
      const f = path.join(__dirname, '..', 'uploads', 'cvs', uploadedFilename);
      if (fs.existsSync(f)) fs.unlinkSync(f);
    }
    server.close();
    await mongoose.disconnect();
  }
})();
