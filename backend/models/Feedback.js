const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  interviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true },
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: true },
  interviewerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  interviewerName: { type: String, required: true },
  technicalScore: { type: Number, min: 0, max: 100, required: true },
  communicationScore: { type: Number, min: 0, max: 100, required: true },
  cultureFitScore: { type: Number, min: 0, max: 100, required: true },
  recommendation: {
    type: String,
    enum: ['Strong Hire', 'Hire', 'Hold', 'No Hire'],
    default: 'Hire'
  },
  strengths: { type: String, default: '' },
  concerns: { type: String, default: '' },
  notes: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);