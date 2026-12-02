import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyApplications } from '../services/applicationService';
import { getErrorMessage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getMyApplications();
        setApplications(data.applications || []);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load your applications'));
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  return (
    <div className="container page">
      <div className="page-header-row">
        <div>
          <h1>My Applications</h1>
          <p className="text-muted">View all jobs you have applied for and check their status.</p>
        </div>
        <Link to="/jobs" className="btn btn-primary">
          Browse More Jobs
        </Link>
      </div>

      <AlertMessage type="error" message={error} />

      {loading ? (
        <LoadingSpinner message="Loading applications..." />
      ) : applications.length === 0 ? (
        <div className="card empty-state">
          <p>You haven&apos;t applied for any jobs yet.</p>
          <Link to="/jobs" className="btn btn-primary">
            Explore Jobs
          </Link>
        </div>
      ) : (
        <div className="card table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Type</th>
                <th>Resume</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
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
                  <td>{app.job?.jobType || '-'}</td>
                  <td>
                    <a href={app.resume} target="_blank" rel="noreferrer">
                      View Resume
                    </a>
                  </td>
                  <td>{new Date(app.appliedDate || app.createdAt).toLocaleDateString()}</td>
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
  );
};

export default MyApplications;
