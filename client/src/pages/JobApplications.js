import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getJobApplications, updateApplicationStatus } from '../services/applicationService';
import { getErrorMessage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const STATUS_OPTIONS = ['Pending', 'Shortlisted', 'Rejected', 'Accepted'];

const JobApplications = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getJobApplications(jobId);
        setJob(data.job);
        setApplications(data.applications || []);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load job applications'));
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, [jobId]);

  const handleStatusChange = async (applicationId, newStatus) => {
    setError('');
    setSuccess('');
    setUpdatingId(applicationId);

    try {
      await updateApplicationStatus(applicationId, newStatus);
      setApplications((prev) =>
        prev.map((app) => (app._id === applicationId ? { ...app, status: newStatus } : app))
      );
      setSuccess(`Application status updated to ${newStatus}`);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update status'));
    } finally {
      setUpdatingId('');
    }
  };

  return (
    <div className="container page">
      <div className="back-link">
        <Link to="/recruiter/jobs">&larr; Back to My Jobs</Link>
      </div>

      <div className="page-header">
        <h1>Applications {job ? `for ${job.title}` : ''}</h1>
        {job && (
          <p className="text-muted">
            {job.company} &bull; {job.location} &bull; {job.jobType}
          </p>
        )}
      </div>

      <AlertMessage type="success" message={success} />
      <AlertMessage type="error" message={error} />

      {loading ? (
        <LoadingSpinner message="Loading applications..." />
      ) : applications.length === 0 ? (
        <div className="card empty-state">
          <p>No candidates have applied for this job yet.</p>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map((app) => (
            <div key={app._id} className="card application-card">
              <div className="application-header">
                <div>
                  <h3>{app.applicant?.name || 'Applicant'}</h3>
                  <p className="text-muted">
                    {app.applicant?.email}
                    {app.applicant?.phone ? ` • ${app.applicant.phone}` : ''}
                    {app.applicant?.location ? ` • ${app.applicant.location}` : ''}
                  </p>
                </div>
                <span className={`badge status-${app.status.toLowerCase()}`}>{app.status}</span>
              </div>

              {app.applicant?.experience && (
                <p>
                  <strong>Experience:</strong> {app.applicant.experience}
                </p>
              )}

              {Array.isArray(app.applicant?.skills) && app.applicant.skills.length > 0 && (
                <div className="skills-list">
                  {app.applicant.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="application-body">
                <p>
                  <strong>Cover Letter:</strong>
                </p>
                <p className="preserve-lines text-muted">{app.coverLetter}</p>
              </div>

              <div className="application-footer">
                <div className="inline-actions">
                  <a
                    href={app.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    Open Resume Link
                  </a>
                  <span className="text-muted">
                    Applied {new Date(app.appliedDate || app.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="status-control">
                  <label htmlFor={`status-${app._id}`}>Status:</label>
                  <select
                    id={`status-${app._id}`}
                    value={app.status}
                    disabled={updatingId === app._id}
                    onChange={(e) => handleStatusChange(app._id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((statusOption) => (
                      <option key={statusOption} value={statusOption}>
                        {statusOption}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobApplications;
