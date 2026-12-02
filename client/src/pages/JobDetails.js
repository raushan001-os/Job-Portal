import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getJobById } from '../services/jobService';
import { applyForJob, getMyApplications } from '../services/applicationService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../services/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const JobDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [resume, setResume] = useState(user?.resumeLink || '');
  const [coverLetter, setCoverLetter] = useState('');
  const [existingApplication, setExistingApplication] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [applyError, setApplyError] = useState('');
  const [applySuccess, setApplySuccess] = useState('');

  useEffect(() => {
    if (user?.resumeLink && !resume) {
      setResume(user.resumeLink);
    }
  }, [user, resume]);

  useEffect(() => {
    const loadJobAndApplicationStatus = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getJobById(id);
        setJob(data.job);

        if (isAuthenticated && user?.role === 'jobseeker') {
          const appsData = await getMyApplications();
          const matched = (appsData.applications || []).find(
            (app) => app.job && app.job._id === id
          );
          if (matched) {
            setExistingApplication(matched);
          }
        }
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load job details'));
      } finally {
        setLoading(false);
      }
    };

    loadJobAndApplicationStatus();
  }, [id, isAuthenticated, user?.role]);

  const handleApply = async (e) => {
    e.preventDefault();
    setApplyError('');
    setApplySuccess('');

    if (!resume.trim()) {
      setApplyError('Please provide a resume link');
      return;
    }

    if (!coverLetter.trim()) {
      setApplyError('Please write a short cover letter');
      return;
    }

    setSubmitting(true);
    try {
      const data = await applyForJob({
        jobId: id,
        resume: resume.trim(),
        coverLetter: coverLetter.trim()
      });
      setApplySuccess(data.message || 'Application submitted successfully!');
      setExistingApplication(data.application);
      setCoverLetter('');
    } catch (err) {
      setApplyError(getErrorMessage(err, 'Failed to submit application'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container page">
        <LoadingSpinner message="Loading job details..." />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="container page">
        <AlertMessage type="error" message={error || 'Job not found'} />
        <Link to="/jobs" className="btn btn-outline">
          Back to Jobs
        </Link>
      </div>
    );
  }

  const isOwnerRecruiter =
    user?.role === 'recruiter' &&
    job.recruiter &&
    (job.recruiter._id === user._id || job.recruiter === user._id);

  return (
    <div className="container page">
      <div className="back-link">
        <Link to="/jobs">&larr; Back to Jobs</Link>
      </div>

      <div className="card details-card">
        <div className="details-header">
          <div>
            <h1>{job.title}</h1>
            <p className="job-company">{job.company}</p>
          </div>
          <span className="badge badge-blue">{job.jobType}</span>
        </div>

        <div className="details-meta-grid">
          <div>
            <strong>Location:</strong> {job.location}
          </div>
          <div>
            <strong>Salary:</strong> {job.salary}
          </div>
          <div>
            <strong>Experience:</strong> {job.experience}
          </div>
          <div>
            <strong>Posted On:</strong> {new Date(job.createdAt).toLocaleDateString()}
          </div>
          {job.recruiter?.name && (
            <div>
              <strong>Posted By:</strong> {job.recruiter.name}
            </div>
          )}
        </div>

        <div className="details-section">
          <h3>Required Skills</h3>
          <div className="skills-list">
            {(job.skills || []).map((skill, idx) => (
              <span key={idx} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="details-section">
          <h3>Job Description</h3>
          <p className="preserve-lines">{job.description}</p>
        </div>

        <div className="details-section">
          <h3>Requirements</h3>
          <p className="preserve-lines">{job.requirements}</p>
        </div>
      </div>

      <div className="card details-card">
        <h2>Apply for this Job</h2>

        {!isAuthenticated && (
          <div className="empty-state">
            <p>Please login as a Job Seeker to apply for this position.</p>
            <Link to="/login" className="btn btn-primary">
              Login to Apply
            </Link>
          </div>
        )}

        {isAuthenticated && user?.role === 'recruiter' && (
          <div>
            <p className="text-muted">
              You are logged in as a Recruiter. Switch to a Job Seeker account to apply for jobs.
            </p>
            {isOwnerRecruiter && (
              <div className="inline-actions">
                <Link to={`/recruiter/edit-job/${job._id}`} className="btn btn-outline btn-sm">
                  Edit This Job
                </Link>
                <Link to={`/recruiter/applications/${job._id}`} className="btn btn-primary btn-sm">
                  View Applications
                </Link>
              </div>
            )}
          </div>
        )}

        {isAuthenticated && user?.role === 'jobseeker' && (
          <>
            <AlertMessage type="success" message={applySuccess} />
            <AlertMessage type="error" message={applyError} />

            {existingApplication ? (
              <div className="applied-box">
                <p>
                  You have already applied for this job on{' '}
                  <strong>
                    {new Date(existingApplication.appliedDate || existingApplication.createdAt).toLocaleDateString()}
                  </strong>
                  .
                </p>
                <p>
                  Current Status:{' '}
                  <span className={`badge status-${existingApplication.status.toLowerCase()}`}>
                    {existingApplication.status}
                  </span>
                </p>
                <Link to="/jobseeker/applications" className="btn btn-outline btn-sm">
                  View My Applications
                </Link>
              </div>
            ) : (
              <form onSubmit={handleApply} className="form-stack">
                <div className="form-group">
                  <label htmlFor="resume">Resume Link (Google Drive / Portfolio / PDF URL) *</label>
                  <input
                    id="resume"
                    type="text"
                    value={resume}
                    onChange={(e) => setResume(e.target.value)}
                    placeholder="https://drive.google.com/your-resume.pdf"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="coverLetter">Cover Letter *</label>
                  <textarea
                    id="coverLetter"
                    rows="4"
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Briefly explain why you are a good fit for this role..."
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
