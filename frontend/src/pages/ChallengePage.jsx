import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import MockTerminal from '../components/MockTerminal';

const ChallengePage = ({ user, onUserUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [flag, setFlag] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [vmLaunched, setVmLaunched] = useState(false);
  const [commandHistory, setCommandHistory] = useState([]);
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    fetchChallenge();
  }, [id]);

  const fetchChallenge = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/challenges/${id}`);
      setChallenge(res.data);
    } catch (err) {
      console.error('Error fetching challenge:', err);
      setMessage({ 
        text: `Failed to load mission data: ${err.response?.data?.message || err.message}`, 
        type: 'danger' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCommand = (cmd) => {
    if (cmd.trim()) {
      setCommandHistory(prev => [...prev, cmd.trim()]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    try {
      const res = await axios.post('http://localhost:5000/api/challenges/submit', {
        userId: user.id || user._id,
        challengeId: challenge._id,
        flag
      });
      
      setMessage({ text: res.data.message, type: 'success' });
      
      onUserUpdate({
        points: res.data.points,
        completedChallenges: [...(user.completedChallenges || []), challenge._id]
      });

      setTimeout(() => {
        setShowSummary(true);
      }, 1000);

    } catch (err) {
      setMessage({ 
        text: err.response?.data?.message || 'Incorrect flag. Try again!', 
        type: 'danger' 
      });
    }
  };

  if (loading) return (
    <div className="container py-5 text-center">
      <div className="spinner-border text-info" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  if (!challenge) return (
    <div className="container py-5 text-center">
      <h3 className="text-danger">Mission Not Found</h3>
      <button className="btn btn-outline-info mt-3" onClick={() => navigate('/dashboard')}>Back to Ops Center</button>
    </div>
  );

  if (showSummary) {
    return (
      <div className="container py-5 animate__animated animate__fadeIn">
        <div className="glass-card p-5 text-center mx-auto" style={{ maxWidth: '800px' }}>
          <h2 className="text-success fw-bold mb-4">MISSION ACCOMPLISHED</h2>
          <p className="fs-5 mb-5">You've successfully retrieved the flag and earned <span className="text-warning fw-bold">{challenge.points} PTS</span>.</p>
          
          <div className="text-start mb-5">
            <h5 className="text-info mb-3 small fw-bold" style={{ letterSpacing: '2px' }}>COMMAND LOGS</h5>
            <div className="p-3 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid rgba(0,255,255,0.1)' }}>
              {commandHistory.length > 0 ? (
                commandHistory.map((cmd, i) => (
                  <div key={i} className="mb-1 text-light font-monospace small">
                    <span className="text-muted">[{i + 1}]</span> {cmd}
                  </div>
                ))
              ) : (
                <p className="text-muted mb-0 small">No commands recorded.</p>
              )}
            </div>
          </div>

          <button className="cyber-btn px-5" onClick={() => navigate('/dashboard')}>RETURN TO OPS CENTER</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid vh-100 py-3 animate__animated animate__fadeIn" style={{ backgroundColor: '#050505', overflow: 'hidden' }}>
      <div className="row h-100 g-3">
        {/* Left Side: Mission Info & Submission */}
        <div className="col-lg-5 h-100">
          <div className="glass-card h-100 d-flex flex-column p-4 overflow-y-auto custom-scrollbar">
            <button className="btn btn-link text-info text-decoration-none mb-4 p-0 text-start" onClick={() => navigate('/dashboard')}>
              &larr; EXIT TO OPS CENTER
            </button>
            
            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <h2 className="fw-bold mb-0 text-white" style={{ letterSpacing: '-1px' }}>{challenge.title}</h2>
                <span className="text-success fs-5 fw-bold">{challenge.points} PTS</span>
              </div>
              <div className="d-flex gap-2 align-items-center">
                <span className="badge bg-secondary">{challenge.category}</span>
                <span className={`badge ${challenge.level === 'Basic' ? 'bg-success' : challenge.level === 'Medium' ? 'bg-warning' : 'bg-danger'}`}>
                  {challenge.level}
                </span>
              </div>
            </div>

            <hr className="border-secondary opacity-25 mb-4" />

            <div className="problem-statement flex-grow-1 mb-4">
              <h6 className="text-info small fw-bold mb-3" style={{ letterSpacing: '2px' }}>MISSION BRIEFING</h6>
              <p className="text-light-emphasis" style={{ lineHeight: '1.7', fontSize: '1.1rem' }}>
                {challenge.description}
              </p>
              
              <div className="mt-4 p-3 rounded" style={{ backgroundColor: 'rgba(0,242,255,0.05)', border: '1px solid rgba(0,242,255,0.1)' }}>
                <h6 className="text-info small fw-bold mb-2">OBJECTIVE</h6>
                <p className="small text-white-50 mb-0">Find the hidden secret message within the virtual filesystem and submit it as the flag below.</p>
              </div>

              {challenge.hints && challenge.hints.length > 0 && (
                <div className="mt-4">
                  <h6 className="text-warning small fw-bold mb-3" style={{ letterSpacing: '2px' }}>HINTS</h6>
                  <ul className="list-unstyled">
                    {challenge.hints.map((hint, i) => (
                      <li key={i} className="small text-muted mb-2 d-flex gap-2">
                        <span className="text-warning">▹</span> {hint}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="submission-section mt-auto pt-4 border-top border-secondary border-opacity-25">
              <h6 className="text-info small fw-bold mb-3" style={{ letterSpacing: '2px' }}>SUBMIT FLAG</h6>
              
              {message.text && (
                <div className={`alert alert-${message.type} py-2 mb-3 border-0`} style={{ background: message.type === 'success' ? 'rgba(25, 135, 84, 0.2)' : 'rgba(220, 53, 69, 0.2)', color: 'white', fontSize: '0.9rem' }}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="d-flex gap-2">
                <input 
                  type="text" 
                  className="form-control form-control-lg" 
                  placeholder="cyberhunt{...}"
                  style={{ 
                    background: 'rgba(0,0,0,0.5)', 
                    color: '#fff', 
                    border: '1px solid rgba(0, 255, 255, 0.2)',
                    fontSize: '1rem'
                  }}
                  value={flag}
                  onChange={(e) => setFlag(e.target.value)}
                  required
                />
                <button type="submit" className="cyber-btn px-4">SUBMIT</button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Side: Virtual Machine / Terminal */}
        <div className="col-lg-7 h-100">
          <div className="h-100 rounded-3 overflow-hidden border border-secondary border-opacity-25 shadow-lg position-relative" style={{ backgroundColor: '#0a0a0a' }}>
            {!vmLaunched ? (
              <div className="h-100 d-flex flex-column align-items-center justify-content-center p-5 text-center bg-black">
                <div className="mb-4" style={{ fontSize: '4rem', opacity: '0.5' }}>💻</div>
                <h3 className="text-white fw-bold mb-3">VIRTUAL INSTANCE READY</h3>
                <p className="text-muted mb-5 max-width-400 mx-auto">This mission requires an active virtual environment. Click below to boot the system.</p>
                <button 
                  className="cyber-btn px-5 py-3" 
                  style={{ fontSize: '1.2rem' }}
                  onClick={() => setVmLaunched(true)}
                >
                  🚀 LAUNCH MACHINE
                </button>
              </div>
            ) : (
              <div className="h-100 d-flex flex-column animate__animated animate__fadeIn">
                <div className="d-flex justify-content-between align-items-center bg-dark p-2 px-3 border-bottom border-secondary border-opacity-25">
                  <div className="d-flex align-items-center gap-2">
                    <span className="text-success fs-5 animate__animated animate__pulse animate__infinite">●</span>
                    <span className="text-white-50 small fw-bold">VIRTUAL MACHINE ACTIVE</span>
                  </div>
                  <button className="btn btn-sm btn-outline-danger border-0" onClick={() => setVmLaunched(false)}>TERMINATE SESSION</button>
                </div>
                <div className="flex-grow-1 p-0">
                  <MockTerminal 
                    initialFileSystem={challenge.config?.fileSystem || {}} 
                    onCommand={handleCommand}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengePage;
