import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getJobs } from '../services/jobService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../services/AuthContext';
import JobCard from '../components/JobCard';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLatestJobs = async () => {
      try {
        const data = await getJobs();
        setJobs((data.jobs || []).slice(0, 6));
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load latest jobs'));
      } finally {
        setLoading(false);
      }
    };
    fetchLatestJobs();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchTerm.trim() ? `?search=${encodeURIComponent(searchTerm.trim())}` : '';
    navigate(`/jobs${query}`);
  };

  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <h1>Find Your Next Career Opportunity</h1>
          <p>
            A simple and practical job portal connecting talented job seekers with recruiters.
          </p>

          <form onSubmit={handleSearchSubmit} className="hero-search">
            <input
              type="text"
              placeholder="Search jobs by title (e.g. React, MERN, Intern)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Search Jobs
            </button>
          </form>

          <div className="hero-actions">
            <Link to="/jobs" className="btn btn-outline-light">
              Browse All Jobs
            </Link>
            {!isAuthenticated ? (
              <Link to="/register" className="btn btn-light">
                Create Account
              </Link>
            ) : (
              <Link
                to={user?.role === 'recruiter' ? '/recruiter/dashboard' : '/jobseeker/dashboard'}
                className="btn btn-light"
              >
                Go to Dashboard
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="stats-grid">
          <div className="card stat-card">
            <h3>For Job Seekers</h3>
            <p className="text-muted">
              Search jobs by title, filter by location or job type, apply with your resume link,
              and track your application status.
            </p>
          </div>
          <div className="card stat-card">
            <h3>For Recruiters</h3>
            <p className="text-muted">
              Post open roles, manage your listings, review candidate applications, and update
              hiring statuses easily.
            </p>
          </div>
          <div className="card stat-card">
            <h3>Simple &amp; Transparent</h3>
            <p className="text-muted">
              Built with the MERN stack with clean REST APIs, JWT authentication, and role-based
              access control.
            </p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-header">
          <h2>Latest Job Openings</h2>
          <Link to="/jobs" className="btn btn-outline btn-sm">
            View All Jobs
          </Link>
        </div>

        <AlertMessage type="error" message={error} />

        {loading ? (
          <LoadingSpinner message="Loading latest jobs..." />
        ) : jobs.length === 0 ? (
          <div className="card empty-state">
            <p>No jobs available right now. Check back soon!</p>
          </div>
        ) : (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
