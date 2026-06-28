import React, { useState } from 'react';
import axios from 'axios';

const Onboarding = ({ show, userId, onComplete }) => {
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState('Beginner');
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(false);

  const interestOptions = ['Web Hacking', 'Cryptography', 'Reverse Engineering', 'Network Security', 'Digital Forensics'];

  if (!show) return null;

  const toggleInterest = (interest) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/onboard', {
        userId,
        interests,
        level: level === 'Beginner' ? 'Beginner' : level === 'Intermediate' ? 'Intermediate' : 'Advanced'
      });
      onComplete(res.data.user);
    } catch (err) {
      console.error('Onboarding failed', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.8)' }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content glass-card text-white border-0 p-5">
          <div className="modal-body p-0">
            {step === 1 ? (
              <div className="onboarding-step text-center">
                <h2 className="fw-bold mb-4" style={{ color: 'var(--cyber-blue)' }}>WELCOME TO THE GRID</h2>
                <p className="mb-5 text-muted">To customize your training, tell us your current experience level.</p>
                <div className="row g-3">
                  {['Beginner', 'Intermediate', 'Advanced'].map(l => (
                    <div className="col-md-4" key={l}>
                      <div 
                        className={`p-4 glass-card cursor-pointer`}
                        style={{ 
                          cursor: 'pointer', 
                          border: level === l ? '2px solid var(--cyber-blue)' : '1px solid rgba(255,255,255,0.1)',
                          background: level === l ? 'rgba(0, 242, 255, 0.1)' : 'rgba(255,255,255,0.05)',
                          color: level === l ? 'var(--cyber-blue)' : '#fff',
                          boxShadow: level === l ? '0 0 15px rgba(0, 242, 255, 0.2)' : 'none'
                        }}
                        onClick={() => setLevel(l)}
                      >
                        <h5 className="mb-0 fw-bold">{l}</h5>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="cyber-btn mt-5 px-5" onClick={() => setStep(2)}>Next Step</button>
              </div>
            ) : (
              <div className="onboarding-step text-center">
                <h2 className="fw-bold mb-4" style={{ color: 'var(--cyber-pink)' }}>SPECIALIZATION</h2>
                <p className="mb-5 text-muted">What areas of cyber security interest you the most?</p>
                <div className="d-flex flex-wrap justify-content-center gap-3">
                  {interestOptions.map(opt => (
                    <button 
                      key={opt}
                      className={`btn rounded-pill px-4 ${interests.includes(opt) ? 'btn-info' : 'btn-outline-light'}`}
                      onClick={() => toggleInterest(opt)}
                      style={{ border: interests.includes(opt) ? 'none' : '1px solid rgba(255,255,255,0.2)' }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <div className="mt-5 d-flex justify-content-center gap-3">
                  <button className="btn btn-link text-white text-decoration-none" onClick={() => setStep(1)}>Back</button>
                  <button className="cyber-btn-pink px-5 btn" onClick={handleFinish} disabled={loading}>
                    {loading ? 'INITIALIZING...' : 'START THE HUNT'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
