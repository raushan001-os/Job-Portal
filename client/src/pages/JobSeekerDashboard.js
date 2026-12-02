import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyApplications } from '../services/applicationService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../services/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const JobSeekerDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await getMyApplications();
        setApplications(data.applications || []);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load dashboard data'));
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  const countByStatus = (status) =>
    applications.filter((app) => app.status === status).length;

  return (
    <div className="container page">
      <div className="page-header-row">
        <div>
          <h1>Welcome, {user?.name}</h1>
          <p className="text-muted">Job Seeker Dashboard &mdash; Track your applications and profile.</p>
        </div>
        <div className="inline-actions">
          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs
          </Link>
          <Link to="/profile" className="btn btn-outline">
            Edit Profile
          </Link>
        </div>
      </div>

      <AlertMessage type="error" message={error} />

      {loading ? (
        <LoadingSpinner message="Loading your dashboard..." />
      ) : (
        <>
          <div className="stats-grid four-col">
            <div className="card stat-card">
              <span className="stat-label">Total Applied</span>
              <span className="stat-value">{applications.length}</span>
            </div>
            <div className="card stat-card">
              <span className="stat-label">Pending</span>
              <span className="stat-value">{countByStatus('Pending')}</span>
            </div>
            <div className="card stat-card">
              <span className="stat-label">Shortlisted</span>
              <span className="stat-value">{countByStatus('Shortlisted')}</span>
            </div>
            <div className="card stat-card">
              <span className="stat-label">Accepted</span>
              <span className="stat-value">{countByStatus('Accepted')}</span>
            </div>
          </div>

          <div className="card section-card">
            <div className="section-header">
              <h2>Recent Applications</h2>
              <Link to="/jobseeker/applications" className="btn btn-outline btn-sm">
                View All
              </Link>
            </div>

            {applications.length === 0 ? (
              <div className="empty-state">
                <p>You have not applied to any jobs yet.</p>
                <Link to="/jobs" className="btn btn-primary btn-sm">
                  Find Jobs Now
                </Link>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Company</th>
                      <th>Location</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.slice(0, 5).map((app) => (
                      <tr key={app._id}>
                        <td>
                          {app.job ? (
                            <Link to={`/jobs/${app.job._id}`}>{app.job.title}</Link>
                          ) : (
                            'Job Removed'
                          )}
                        </td>
                        <td>{app.job?.company || '-'}</td>
                        <td>{app.job?.location || '-'}</td>
                        <td>
                          {new Date(app.appliedDate || app.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          <span className={`badge status-${app.status.toLowerCase()}`}>
                            {app.status}
                          </span>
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

export default JobSeekerDashboard;
