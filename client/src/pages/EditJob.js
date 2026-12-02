import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getJobById, updateJob } from '../services/jobService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../services/AuthContext';
import JobForm from '../components/JobForm';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const EditJob = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    jobType: 'Full-time',
    salary: '',
    experience: '',
    skills: '',
    description: '',
    requirements: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await getJobById(id);
        const job = data.job;

        const ownerId = job.recruiter?._id || job.recruiter;
        if (ownerId && user?._id && ownerId !== user._id) {
          setError('You are not authorized to edit this job');
          setLoading(false);
          return;
        }

        setFormData({
          title: job.title || '',
          company: job.company || '',
          location: job.location || '',
          jobType: job.jobType || 'Full-time',
          salary: job.salary || '',
          experience: job.experience || '',
          skills: Array.isArray(job.skills) ? job.skills.join(', ') : '',
          description: job.description || '',
          requirements: job.requirements || ''
        });
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load job details'));
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, user?._id]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.skills.trim()) {
      setError('Please enter at least one required skill');
      return;
    }

    setSubmitting(true);
    try {
      const data = await updateJob(id, formData);
      setSuccess(data.message || 'Job updated successfully!');
      setTimeout(() => {
        navigate('/recruiter/jobs');
      }, 800);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update job'));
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

  return (
    <div className="container page">
      <div className="back-link">
        <Link to="/recruiter/jobs">&larr; Back to My Jobs</Link>
      </div>

      <div className="page-header">
        <h1>Edit Job</h1>
        <p className="text-muted">Update your job posting details.</p>
      </div>

      <div className="card form-card">
        <AlertMessage type="success" message={success} />
        <AlertMessage type="error" message={error} />

        {!error || formData.title ? (
          <JobForm
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            submitting={submitting}
            submitLabel="Update Job"
          />
        ) : null}
      </div>
    </div>
  );
};

export default EditJob;
