import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getJobs, deleteJob } from '../services/jobService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../services/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const MyJobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchMyJobs = useCallback(async () => {
    if (!user?._id) return;
    setLoading(true);
    setError('');
    try {
      const data = await getJobs({ recruiter: user._id });
      setJobs(data.jobs || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load your jobs'));
    } finally {
      setLoading(false);
    }
  }, [user?._id]);

  useEffect(() => {
    fetchMyJobs();
  }, [fetchMyJobs]);

  const handleDelete = async (jobId, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    setError('');
    setSuccess('');
    try {
      const data = await deleteJob(jobId);
      setJobs((prev) => prev.filter((job) => job._id !== jobId));
      setSuccess(data.message || 'Job deleted successfully');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete job'));
    }
  };

  return (
    <div className="container page">
      <div className="page-header-row">
        <div>
          <h1>My Posted Jobs</h1>
          <p className="text-muted">Manage your job listings and view candidate applications.</p>
        </div>
        <Link to="/recruiter/post-job" className="btn btn-primary">
          + Post New Job
        </Link>
      </div>

      <AlertMessage type="success" message={success} />
      <AlertMessage type="error" message={error} />

      {loading ? (
        <LoadingSpinner message="Loading your jobs..." />
      ) : jobs.length === 0 ? (
        <div className="card empty-state">
          <p>You have not posted any jobs yet.</p>
          <Link to="/recruiter/post-job" className="btn btn-primary">
            Post a Job
          </Link>
        </div>
      ) : (
        <div className="card table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Type</th>
                <th>Salary</th>
                <th>Posted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>
                    <Link to={`/jobs/${job._id}`}>{job.title}</Link>
                  </td>
                  <td>{job.company}</td>
                  <td>{job.location}</td>
                  <td>{job.jobType}</td>
                  <td>{job.salary}</td>
                  <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="inline-actions">
                      <Link
                        to={`/recruiter/applications/${job._id}`}
                        className="btn btn-primary btn-sm"
                      >
                        Applications
                      </Link>
                      <Link
                        to={`/recruiter/edit-job/${job._id}`}
                        className="btn btn-outline btn-sm"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(job._id, job.title)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyJobs;
