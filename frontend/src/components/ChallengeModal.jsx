import React, { useState } from 'react';
import axios from 'axios';
import MockTerminal from './MockTerminal';

const ChallengeModal = ({ challenge, userId, onClose, onSuccess }) => {
  const [flag, setFlag] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [vmLaunched, setVmLaunched] = useState(false);

  if (!challenge) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const res = await axios.post('http://localhost:5000/api/challenges/submit', {
        userId,
        challengeId: challenge._id,
        flag
      });
      setMessage({ text: res.data.message, type: 'success' });
      setTimeout(() => {
        onSuccess(challenge._id, res.data.points);
        onClose();
      }, 1500);
    } catch (err) {
      setMessage({ 
        text: err.response?.data?.message || 'Incorrect flag. Try again!', 
        type: 'danger' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content glass-card text-white border-0 p-4" style={{ background: 'rgba(20, 20, 25, 0.95)', border: '1px solid rgba(0, 255, 255, 0.1) !important' }}>
          <div className="modal-header border-0 pb-0">
            <div>
              <h5 className="modal-title fw-bold text-info fs-3">{challenge.title}</h5>
              <div className="mt-1">
                <span className="badge bg-secondary me-2">{challenge.category}</span>
                <span className={`badge ${challenge.level === 'Basic' ? 'bg-success' : challenge.level === 'Medium' ? 'bg-warning' : 'bg-danger'}`}>
                  {challenge.level}
                </span>
                <span className="ms-2 text-muted small">{challenge.points} PTS</span>
              </div>
            </div>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p className="fs-5 mb-4 text-light" style={{ lineHeight: '1.6' }}>{challenge.description}</p>
            
            {challenge.type === 'terminal' && (
              <div className="mb-4">
                {!vmLaunched ? (
                  <button 
                    className="cyber-btn w-100 py-3" 
                    onClick={() => setVmLaunched(true)}
                    style={{ letterSpacing: '2px' }}
                  >
                    🚀 LAUNCH VIRTUAL MACHINE
                  </button>
                ) : (
                  <div className="vm-instance animate__animated animate__fadeIn">
                    <div className="d-flex justify-content-between align-items-center mb-2 px-1">
                      <span className="text-info small fw-bold">VIRTUAL INSTANCE ACTIVE</span>
                      <button className="btn btn-sm btn-outline-danger border-0" onClick={() => setVmLaunched(false)}>SHUTDOWN</button>
                    </div>
                    <MockTerminal initialFileSystem={challenge.config?.fileSystem || {}} />
                  </div>
                )}
              </div>
            )}

            {message.text && (
              <div className={`alert alert-${message.type} text-center py-2 mb-3 border-0`} style={{ background: message.type === 'success' ? 'rgba(25, 135, 84, 0.2)' : 'rgba(220, 53, 69, 0.2)', color: 'white' }}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="text-info small mb-1 fw-bold" style={{ letterSpacing: '1px' }}>ENTER FLAG</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="cyberhunt{...}"
                  style={{ 
                    background: 'rgba(0,0,0,0.3)', 
                    color: '#fff', 
                    border: '1px solid rgba(0, 255, 255, 0.2)',
                    padding: '12px'
                  }}
                  value={flag}
                  onChange={(e) => setFlag(e.target.value)}
                  required
                />
              </div>
              <button 
                type="submit" 
                className="cyber-btn w-100 py-2" 
                disabled={loading}
              >
                {loading ? 'VALIDATING...' : 'SUBMIT FLAG'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeModal;
