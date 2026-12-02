import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    setMenuOpen(false);
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          JobPortal
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/jobs" onClick={closeMenu}>
            Jobs
          </NavLink>

          {!isAuthenticated && (
            <>
              <NavLink to="/login" onClick={closeMenu}>
                Login
              </NavLink>
              <NavLink to="/register" className="btn btn-primary btn-sm" onClick={closeMenu}>
                Register
              </NavLink>
            </>
          )}

          {isAuthenticated && user?.role === 'jobseeker' && (
            <>
              <NavLink to="/jobseeker/dashboard" onClick={closeMenu}>
                Dashboard
              </NavLink>
              <NavLink to="/jobseeker/applications" onClick={closeMenu}>
                My Applications
              </NavLink>
              <NavLink to="/profile" onClick={closeMenu}>
                Profile
              </NavLink>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}

          {isAuthenticated && user?.role === 'recruiter' && (
            <>
              <NavLink to="/recruiter/dashboard" onClick={closeMenu}>
                Dashboard
              </NavLink>
              <NavLink to="/recruiter/post-job" onClick={closeMenu}>
                Post Job
              </NavLink>
              <NavLink to="/recruiter/jobs" onClick={closeMenu}>
                My Jobs
              </NavLink>
              <NavLink to="/profile" onClick={closeMenu}>
                Profile
              </NavLink>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
