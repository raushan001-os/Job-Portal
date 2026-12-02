import React from 'react';

const JOB_TYPES = ['Full-time', 'Part-time', 'Internship', 'Remote', 'Contract'];

const JobForm = ({ formData, onChange, onSubmit, submitting, submitLabel }) => {
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <div className="form-group">
        <label htmlFor="title">Job Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={onChange}
          placeholder="e.g. MERN Stack Developer"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="company">Company *</label>
        <input
          id="company"
          name="company"
          type="text"
          value={formData.company}
          onChange={onChange}
          placeholder="e.g. TechNova Solutions"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="location">Location *</label>
        <input
          id="location"
          name="location"
          type="text"
          value={formData.location}
          onChange={onChange}
          placeholder="e.g. Bengaluru or Remote"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="jobType">Job Type *</label>
        <select id="jobType" name="jobType" value={formData.jobType} onChange={onChange} required>
          {JOB_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="salary">Salary *</label>
        <input
          id="salary"
          name="salary"
          type="text"
          value={formData.salary}
          onChange={onChange}
          placeholder="e.g. 6 - 8 LPA"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="experience">Experience *</label>
        <input
          id="experience"
          name="experience"
          type="text"
          value={formData.experience}
          onChange={onChange}
          placeholder="e.g. 0-2 years or Fresher"
          required
        />
      </div>

      <div className="form-group form-full">
        <label htmlFor="skills">Skills (comma separated) *</label>
        <input
          id="skills"
          name="skills"
          type="text"
          value={formData.skills}
          onChange={onChange}
          placeholder="e.g. React, Node.js, Express, MongoDB"
          required
        />
      </div>

      <div className="form-group form-full">
        <label htmlFor="description">Job Description *</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={formData.description}
          onChange={onChange}
          placeholder="Describe the role and responsibilities..."
          required
        />
      </div>

      <div className="form-group form-full">
        <label htmlFor="requirements">Requirements *</label>
        <textarea
          id="requirements"
          name="requirements"
          rows="3"
          value={formData.requirements}
          onChange={onChange}
          placeholder="List qualifications and required skills..."
          required
        />
      </div>

      <div className="form-full">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default JobForm;
