import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from '../services/jobService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../services/AuthContext';
import JobForm from '../components/JobForm';
import AlertMessage from '../components/AlertMessage';

const PostJob = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: user?.company || '',
    location: '',
    jobType: 'Full-time',
    salary: '',
    experience: '',
    skills: '',
    description: '',
    requirements: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
      const data = await createJob(formData);
      setSuccess(data.message || 'Job posted successfully!');
      setTimeout(() => {
        navigate('/recruiter/jobs');
      }, 800);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to post job'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container page">
      <div className="page-header">
        <h1>Post a New Job</h1>
        <p className="text-muted">Fill in the job details to attract qualified candidates.</p>
      </div>

      <div className="card form-card">
        <AlertMessage type="success" message={success} />
        <AlertMessage type="error" message={error} />

        <JobForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Post Job"
        />
      </div>
    </div>
  );
};

export default PostJob;
