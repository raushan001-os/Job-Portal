import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  const skills = Array.isArray(job.skills) ? job.skills : [];

  return (
    <div className="card job-card">
      <div className="job-card-header">
        <div>
          <h3 className="job-title">{job.title}</h3>
          <p className="job-company">{job.company}</p>
        </div>
        <span className="badge badge-blue">{job.jobType}</span>
      </div>

      <div className="job-meta">
        <span>Location: {job.location}</span>
        <span>Salary: {job.salary}</span>
        <span>Experience: {job.experience}</span>
      </div>

      {skills.length > 0 && (
        <div className="skills-list">
          {skills.slice(0, 4).map((skill, idx) => (
            <span key={idx} className="skill-tag">
              {skill}
            </span>
          ))}
          {skills.length > 4 && <span className="skill-tag">+{skills.length - 4} more</span>}
        </div>
      )}

      <div className="job-card-footer">
        <span className="text-muted">
          Posted {new Date(job.createdAt).toLocaleDateString()}
        </span>
        <Link to={`/jobs/${job._id}`} className="btn btn-primary btn-sm">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
