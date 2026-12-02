const mongoose = require('mongoose');
const Job = require('../models/Job');
const Application = require('../models/Application');

const parseSkills = (skills) => {
  if (Array.isArray(skills)) {
    return skills.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof skills === 'string') {
    return skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

// @desc    Get all jobs with optional search and filters
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res, next) => {
  try {
    const { search, location, jobType, recruiter } = req.query;
    const query = {};

    if (search && search.trim()) {
      query.title = { $regex: search.trim(), $options: 'i' };
    }

    if (location && location.trim()) {
      query.location = { $regex: location.trim(), $options: 'i' };
    }

    if (jobType && jobType.trim() && jobType !== 'All') {
      query.jobType = jobType.trim();
    }

    if (recruiter && recruiter.trim()) {
      if (!mongoose.Types.ObjectId.isValid(recruiter.trim())) {
        return res.status(400).json({ message: 'Invalid recruiter ID' });
      }
      query.recruiter = recruiter.trim();
    }

    const jobs = await Job.find(query)
      .populate('recruiter', 'name email company')
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: jobs.length,
      jobs
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID' });
    }

    const job = await Job.findById(req.params.id).populate('recruiter', 'name email company');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.status(200).json({ job });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new job
// @route   POST /api/jobs
// @access  Private (Recruiter only)
const createJob = async (req, res, next) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      salary,
      experience,
      skills,
      description,
      requirements
    } = req.body;

    if (
      !title ||
      !company ||
      !location ||
      !jobType ||
      !salary ||
      !experience ||
      !description ||
      !requirements
    ) {
      return res.status(400).json({ message: 'Please fill in all required job fields' });
    }

    const parsedSkills = parseSkills(skills);
    if (parsedSkills.length === 0) {
      return res.status(400).json({ message: 'Please provide at least one required skill' });
    }

    const job = await Job.create({
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      jobType,
      salary: salary.trim(),
      experience: experience.trim(),
      skills: parsedSkills,
      description: description.trim(),
      requirements: requirements.trim(),
      recruiter: req.user._id
    });

    res.status(201).json({
      message: 'Job posted successfully',
      job
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private (Recruiter owner only)
const updateJob = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID' });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only edit your own jobs' });
    }

    const {
      title,
      company,
      location,
      jobType,
      salary,
      experience,
      skills,
      description,
      requirements
    } = req.body;

    if (title !== undefined) job.title = title.trim();
    if (company !== undefined) job.company = company.trim();
    if (location !== undefined) job.location = location.trim();
    if (jobType !== undefined) job.jobType = jobType;
    if (salary !== undefined) job.salary = salary.trim();
    if (experience !== undefined) job.experience = experience.trim();
    if (description !== undefined) job.description = description.trim();
    if (requirements !== undefined) job.requirements = requirements.trim();

    if (skills !== undefined) {
      const parsedSkills = parseSkills(skills);
      if (parsedSkills.length === 0) {
        return res.status(400).json({ message: 'Please provide at least one required skill' });
      }
      job.skills = parsedSkills;
    }

    const updatedJob = await job.save();

    res.status(200).json({
      message: 'Job updated successfully',
      job: updatedJob
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Private (Recruiter owner only)
const deleteJob = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid job ID' });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own jobs' });
    }

    await Application.deleteMany({ job: job._id });
    await job.deleteOne();

    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob
};
