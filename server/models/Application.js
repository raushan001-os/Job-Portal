const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    resume: {
      type: String,
      required: [true, 'Resume link is required'],
      trim: true
    },
    coverLetter: {
      type: String,
      required: [true, 'Cover letter is required'],
      trim: true
    },
    status: {
      type: String,
      enum: {
        values: ['Pending', 'Shortlisted', 'Rejected', 'Accepted'],
        message: 'Status must be Pending, Shortlisted, Rejected, or Accepted'
      },
      default: 'Pending'
    },
    appliedDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate applications for the same job by the same applicant
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
