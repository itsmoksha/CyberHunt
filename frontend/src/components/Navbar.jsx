import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navigation = ({ user, logout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark py-3 sticky-top" style={{ background: 'rgba(10, 11, 16, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/" style={{ color: 'var(--cyber-blue)', letterSpacing: '2px' }}>
          CYBER<span style={{ color: 'var(--cyber-pink)' }}>HUNT</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">Dashboard</Link>
                </li>
                <span className="mx-3 text-muted d-none d-lg-inline">|</span>
                <li className="nav-item">
                  <span className="nav-link text-info">Hi, {user.username}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-danger btn-sm ms-lg-2" onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link to="/login" className="cyber-btn ms-lg-3 text-decoration-none d-inline-block">Join The Hunt</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
