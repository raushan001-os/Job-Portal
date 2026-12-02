import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getJobs } from '../services/jobService';
import { getErrorMessage } from '../services/api';
import JobCard from '../components/JobCard';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const JOB_TYPES = ['All', 'Full-time', 'Part-time', 'Internship', 'Remote', 'Contract'];

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [jobType, setJobType] = useState(searchParams.get('jobType') || 'All');

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = useCallback(async (filters) => {
    setLoading(true);
    setError('');
    try {
      const data = await getJobs(filters);
      setJobs(data.jobs || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to fetch jobs'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs({
      search: searchParams.get('search') || '',
      location: searchParams.get('location') || '',
      jobType: searchParams.get('jobType') || 'All'
    });
  }, [searchParams, fetchJobs]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const nextParams = {};
    if (search.trim()) nextParams.search = search.trim();
    if (location.trim()) nextParams.location = location.trim();
    if (jobType && jobType !== 'All') nextParams.jobType = jobType;
    setSearchParams(nextParams);
  };

  const handleReset = () => {
    setSearch('');
    setLocation('');
    setJobType('All');
    setSearchParams({});
  };

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Browse Jobs</h1>
        <p className="text-muted">Search by job title and filter by location or job type.</p>
      </div>

      <form onSubmit={handleFilterSubmit} className="card filter-bar">
        <div className="filter-inputs">
          <input
            type="text"
            placeholder="Search by job title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <input
            type="text"
            placeholder="Filter by location (e.g. Bengaluru, Remote)..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === 'All' ? 'All Job Types' : type}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-actions">
          <button type="submit" className="btn btn-primary">
            Apply Filters
          </button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Clear
          </button>
        </div>
      </form>

      <AlertMessage type="error" message={error} />

      {loading ? (
        <LoadingSpinner message="Searching jobs..." />
      ) : (
        <>
          <p className="results-count">
            Showing <strong>{jobs.length}</strong> {jobs.length === 1 ? 'job' : 'jobs'}
          </p>

          {jobs.length === 0 ? (
            <div className="card empty-state">
              <p>No jobs match your search criteria. Try clearing your filters.</p>
            </div>
          ) : (
            <div className="jobs-grid">
              {jobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Jobs;
