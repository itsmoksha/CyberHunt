import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const res = await axios.post(`http://localhost:5000${endpoint}`, { username, password });

      // Store token and user data for both Login AND Register
      localStorage.setItem('token', res.data.token);
      onLogin(res.data.user);
      navigate('/dashboard');

    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <div className="card glass-card p-4" style={{ width: '100%', maxWidth: '400px', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="card-body text-white">
          <h2 className="text-center mb-4 fw-bold">{isRegister ? 'JOIN THE HUNT' : 'SYSTEM ACCESS'}</h2>
          {error && (
            <div className={`alert ${error.includes('successful') ? 'alert-success' : 'alert-danger'} text-center`} style={{ background: 'rgba(255,0,0,0.1)', border: '1px solid red', color: 'white' }}>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="text-muted small mb-1">USERNAME</label>
              <input 
                type="text" 
                required 
                className="form-control"
                style={{ 
                  background: 'rgba(255,255,255,0.9)', 
                  border: '1px solid var(--cyber-blue)', 
                  color: 'black',
                  fontWeight: '600'
                }}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="text-muted small mb-1">PASSWORD</label>
              <input 
                type="password" 
                required 
                className="form-control"
                style={{ 
                  background: 'rgba(255,255,255,0.9)', 
                  border: '1px solid var(--cyber-blue)', 
                  color: 'black',
                  fontWeight: '600'
                }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="cyber-btn w-100 mb-3" disabled={loading}>
              {loading ? 'PROCESSING...' : isRegister ? 'REGISTER' : 'AUTHORIZE'}
            </button>
            <div className="text-center">
              <span className="text-muted small">
                {isRegister ? 'Already have access?' : "Don't have an account?"}
              </span>
              <button type="button" className="btn btn-link btn-sm text-info text-decoration-none ms-1" onClick={() => setIsRegister(!isRegister)}>
                {isRegister ? 'Login Here' : 'Register Here'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
