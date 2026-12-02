import api from './api';

export const getJobs = async (params = {}) => {
  const cleanParams = {};
  if (params.search) cleanParams.search = params.search;
  if (params.location) cleanParams.location = params.location;
  if (params.jobType && params.jobType !== 'All') cleanParams.jobType = params.jobType;
  if (params.recruiter) cleanParams.recruiter = params.recruiter;

  const response = await api.get('/jobs', { params: cleanParams });
  return response.data;
};

export const getJobById = async (id) => {
  const response = await api.get(`/jobs/${id}`);
  return response.data;
};

export const createJob = async (jobData) => {
  const response = await api.post('/jobs', jobData);
  return response.data;
};

export const updateJob = async (id, jobData) => {
  const response = await api.put(`/jobs/${id}`, jobData);
  return response.data;
};

export const deleteJob = async (id) => {
  const response = await api.delete(`/jobs/${id}`);
  return response.data;
};
