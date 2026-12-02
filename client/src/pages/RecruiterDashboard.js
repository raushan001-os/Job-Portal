import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getJobs } from '../services/jobService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../services/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMyJobs = async () => {
      if (!user?._id) return;
      try {
        const data = await getJobs({ recruiter: user._id });
        setJobs(data.jobs || []);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load recruiter dashboard'));
      } finally {
        setLoading(false);
      }
    };
    fetchMyJobs();
  }, [user?._id]);

  return (
    <div className="container page">
      <div className="page-header-row">
        <div>
          <h1>Recruiter Dashboard</h1>
          <p className="text-muted">
            Welcome, {user?.name} {user?.company ? `(${user.company})` : ''}
          </p>
        </div>
        <div className="inline-actions">
          <Link to="/recruiter/post-job" className="btn btn-primary">
            + Post New Job
          </Link>
          <Link to="/recruiter/jobs" className="btn btn-outline">
            Manage My Jobs
          </Link>
        </div>
      </div>

      <AlertMessage type="error" message={error} />

      {loading ? (
        <LoadingSpinner message="Loading dashboard..." />
      ) : (
        <>
          <div className="stats-grid">
            <div className="card stat-card">
              <span className="stat-label">Posted Jobs</span>
              <span className="stat-value">{jobs.length}</span>
            </div>
            <div className="card stat-card">
              <span className="stat-label">Quick Action</span>
              <Link to="/recruiter/post-job" className="btn btn-primary btn-sm">
                Create Job Listing
              </Link>
            </div>
            <div className="card stat-card">
              <span className="stat-label">Profile</span>
              <Link to="/profile" className="btn btn-outline btn-sm">
                Update Company Info
              </Link>
            </div>
          </div>

          <div className="card section-card">
            <div className="section-header">
              <h2>Your Recent Job Postings</h2>
              <Link to="/recruiter/jobs" className="btn btn-outline btn-sm">
                View All Jobs
              </Link>
            </div>

            {jobs.length === 0 ? (
              <div className="empty-state">
                <p>You haven&apos;t posted any jobs yet.</p>
                <Link to="/recruiter/post-job" className="btn btn-primary btn-sm">
                  Post Your First Job
                </Link>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Location</th>
                      <th>Type</th>
                      <th>Posted Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.slice(0, 5).map((job) => (
                      <tr key={job._id}>
                        <td>
                          <Link to={`/jobs/${job._id}`}>{job.title}</Link>
                        </td>
                        <td>{job.location}</td>
                        <td>{job.jobType}</td>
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
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default RecruiterDashboard;
