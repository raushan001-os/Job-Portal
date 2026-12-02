import React, { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '../services/userService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../services/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    bio: '',
    skills: '',
    experience: '',
    resumeLink: '',
    company: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        const u = data.user;
        setFormData({
          name: u.name || '',
          phone: u.phone || '',
          location: u.location || '',
          bio: u.bio || '',
          skills: Array.isArray(u.skills) ? u.skills.join(', ') : '',
          experience: u.experience || '',
          resumeLink: u.resumeLink || '',
          company: u.company || ''
        });
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load profile'));
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.name.trim().length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }

    setSaving(true);
    try {
      const data = await updateProfile(formData);
      updateUser(data.user);
      setSuccess(data.message || 'Profile updated successfully!');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update profile'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container page">
        <LoadingSpinner message="Loading profile..." />
      </div>
    );
  }

  return (
    <div className="container page">
      <div className="page-header">
        <h1>My Profile</h1>
        <p className="text-muted">Update your personal details and career information.</p>
      </div>

      <div className="card form-card">
        <AlertMessage type="success" message={success} />
        <AlertMessage type="error" message={error} />

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={user?.email || ''} disabled />
          </div>

          <div className="form-group">
            <label>Role</label>
            <input
              type="text"
              value={user?.role === 'recruiter' ? 'Recruiter' : 'Job Seeker'}
              disabled
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              type="text"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 9876543210"
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Bengaluru, India"
            />
          </div>

          {user?.role === 'recruiter' ? (
            <div className="form-group">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. TechNova Solutions"
              />
            </div>
          ) : (
            <>
              <div className="form-group">
                <label htmlFor="experience">Experience</label>
                <input
                  id="experience"
                  name="experience"
                  type="text"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. Fresher or 2 years"
                />
              </div>

              <div className="form-group form-full">
                <label htmlFor="skills">Skills (comma separated)</label>
                <input
                  id="skills"
                  name="skills"
                  type="text"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="e.g. JavaScript, React, Node.js, MongoDB"
                />
              </div>

              <div className="form-group form-full">
                <label htmlFor="resumeLink">Default Resume Link</label>
                <input
                  id="resumeLink"
                  name="resumeLink"
                  type="text"
                  value={formData.resumeLink}
                  onChange={handleChange}
                  placeholder="https://drive.google.com/your-resume.pdf"
                />
              </div>
            </>
          )}

          <div className="form-group form-full">
            <label htmlFor="bio">Bio / Summary</label>
            <textarea
              id="bio"
              name="bio"
              rows="3"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Write a short summary about yourself..."
            />
          </div>

          <div className="form-full">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Updating...' : 'Update Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
