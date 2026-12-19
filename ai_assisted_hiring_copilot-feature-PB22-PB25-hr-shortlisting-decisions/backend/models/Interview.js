const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: true },
  stage: { type: String, default: 'Technical Interview' },
  scheduledDate: { type: Date, required: true },
  durationMinutes: { type: Number, default: 45 },
  meetingLink: { type: String, default: '' },
  location: { type: String, default: 'Online Video Call' },
  interviewerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  interviewerName: { type: String, default: '' },
  generatedQuestions: [{ type: String }],
  score: { type: Number, default: 0 },
  passThreshold: { type: Number, default: 60 },
  passed: { type: Boolean, default: false },
  feedbackNotes: { type: String, default: '' },
  aiSummary: { type: String, default: '' },
  aiMode: { type: String, default: 'development-mock' },
  isMock: { type: Boolean, default: true },
  status: {
    type: String,
    enum: ['Scheduled', 'Completed', 'Cancelled'],
    default: 'Scheduled'
  },
  finalDecision: {
    type: String,
    enum: ['Pending', 'Hired', 'Rejected'],
    default: 'Pending'
  },
  decidedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  decidedAt: { type: Date, default: null },
  offerLetterText: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Interview', interviewSchema);