const mongoose = require('mongoose');
const Application = require('../models/Application');
const Job = require('../models/Job');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (Job Seeker only)
const applyForJob = async (req, res, next) => {
  try {
    const jobId = req.body.jobId || req.body.job;
    const { resume, coverLetter } = req.body;

    if (!jobId) {
      return res.status(400).json({ message: 'Job ID is required' });
    }

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ message: 'Invalid job ID' });
    }

    if (!resume || !resume.trim()) {
      return res.status(400).json({ message: 'Resume link is required' });
    }

    if (!coverLetter || !coverLetter.trim()) {
      return res.status(400).json({ message: 'Cover letter is required' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user._id
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      resume: resume.trim(),
      coverLetter: coverLetter.trim()
    });

    res.status(201).json({
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged-in job seeker's applications
// @route   GET /api/applications/my
// @access  Private (Job Seeker only)
const getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate('job', 'title company location jobType salary')
      .sort({ appliedDate: -1 });

    res.status(200).json({
      count: applications.length,
      applications
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applications for a specific job (Recruiter owner only)
// @route   GET /api/applications/job/:jobId
// @access  Private (Recruiter only)
const getJobApplications = async (req, res, next) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ message: 'Invalid job ID' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only view applications for your own jobs' });
    }

    const applications = await Application.find({ job: jobId })
      .populate('applicant', 'name email phone location skills experience resumeLink')
      .sort({ appliedDate: -1 });

    res.status(200).json({
      job,
      count: applications.length,
      applications
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status (Recruiter owner only)
// @route   PUT /api/applications/:id/status
// @access  Private (Recruiter only)
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid application ID' });
    }

    const validStatuses = ['Pending', 'Shortlisted', 'Rejected', 'Accepted'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid status. Must be Pending, Shortlisted, Rejected, or Accepted'
      });
    }

    const application = await Application.findById(id).populate('job');
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (!application.job || application.job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'You can only update applications for your own jobs'
      });
    }

    application.status = status;
    await application.save();

    res.status(200).json({
      message: 'Application status updated successfully',
      application
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus
};
