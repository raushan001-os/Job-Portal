import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>JobPortal</strong> &mdash; Simple MERN Stack Job Portal
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Browse Jobs</Link>
          <Link to="/register">Get Started</Link>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
