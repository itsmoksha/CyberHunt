import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Onboarding from '../components/Onboarding';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ user, onUserUpdate }) => {
  const [currentUser, setCurrentUser] = useState(user);
  const [showOnboarding, setShowOnboarding] = useState(!user.onboarded);
  const [suggestions, setSuggestions] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [currentUser]);

  const fetchData = async () => {
    try {
      const sugRes = await axios.get(`http://localhost:5000/api/challenges/suggestions/${currentUser.id}`);
      setSuggestions(sugRes.data);
      
      const allRes = await axios.get('http://localhost:5000/api/challenges');
      setChallenges(allRes.data);
    } catch (err) {
      console.error('Error fetching dashboard data', err);
    }
  };

  const handleOnboardingComplete = (updatedUser) => {
    const normalizedUser = { 
      ...updatedUser, 
      id: updatedUser._id || updatedUser.id,
      completedChallenges: updatedUser.completedChallenges || []
    };
    setCurrentUser(normalizedUser);
    setShowOnboarding(false);
    onUserUpdate(normalizedUser);
  };

  const handleChallengeSuccess = (challengeId, newPoints) => {
    const updatedUser = {
      ...currentUser,
      points: newPoints,
      completedChallenges: [...(currentUser.completedChallenges || []), challengeId]
    };
    setCurrentUser(updatedUser);
    onUserUpdate(updatedUser);
  };

  return (
    <div className="container py-5">
      <Onboarding show={showOnboarding} userId={currentUser.id || currentUser._id} onComplete={handleOnboardingComplete} />

      <div className="row mb-5">
        <div className="col">
          <h2 className="fw-bold mb-0">OPERATIONS <span className="text-info">CENTER</span></h2>
          <p className="text-muted">Welcome back, Agent {currentUser.username}. Status: {currentUser.level}</p>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col">
          <h4 className="mb-4 text-warning">PERSONALIZED MISSIONS</h4>
          <div className="row">
            {suggestions.map(task => (
              <div className="col-md-4 mb-3" key={task._id}>
                <div className="card glass-card h-100 p-3 text-white border-0">
                  <span className="badge bg-info mb-2" style={{ width: 'fit-content' }}>{task.category}</span>
                  <h5 className="fw-bold">{task.title}</h5>
                  <p className="text-muted small flex-grow-1">{task.description}</p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="text-success fw-bold">{task.points} PTS</span>
                    <button className="btn btn-outline-info btn-sm" onClick={() => navigate(`/challenge/${task._id}`)}>INITIATE</button>
                  </div>
                </div>
              </div>
            ))}
            {suggestions.length === 0 && <p className="text-muted ps-3">Complete missions to see new suggestions!</p>}
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col">
          <h4 className="mb-4 text-info">CHALLENGE HISTORY</h4>
          <div className="glass-card p-4">
            {challenges.filter(c => (currentUser.completedChallenges || []).includes(c._id)).length > 0 ? (
              <div className="table-responsive">
                <table className="table table-dark table-hover mb-0">
                  <thead>
                    <tr>
                      <th className="border-0 text-muted small">MISSION</th>
                      <th className="border-0 text-muted small">CATEGORY</th>
                      <th className="border-0 text-muted small">LEVEL</th>
                      <th className="border-0 text-muted small text-end">REWARD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {challenges.filter(c => (currentUser.completedChallenges || []).includes(c._id)).map(c => (
                      <tr key={c._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td className="py-3 fw-bold">{c.title}</td>
                        <td className="py-3 text-info">{c.category}</td>
                        <td className="py-3">
                          <span className={`badge ${c.level === 'Basic' ? 'bg-success' : c.level === 'Medium' ? 'bg-warning' : 'bg-danger'}`}>{c.level}</span>
                        </td>
                        <td className="py-3 text-end text-success fw-bold">{c.points} PTS</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted mb-0">No missions completed yet. Time to start the hunt!</p>
            )}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col">
          <h4 className="mb-4 text-muted">AVAILABLE MISSIONS</h4>
          <div className="d-flex flex-wrap gap-3">
             {challenges.filter(c => !(currentUser.completedChallenges || []).includes(c._id)).map(task => (
               <div key={task._id} className="card glass-card p-3 text-white border-0" style={{ width: '250px' }}>
                 <div className="d-flex justify-content-between align-items-start mb-2">
                   <span className={`badge ${task.level === 'Basic' ? 'bg-success' : task.level === 'Medium' ? 'bg-warning' : 'bg-danger'}`}>{task.level}</span>
                   <span className="small text-muted">{task.category}</span>
                 </div>
                 <h6 className="fw-bold">{task.title}</h6>
                 <button className="btn btn-link p-0 text-info text-decoration-none text-start small" onClick={() => navigate(`/challenge/${task._id}`)}>View Details</button>
               </div>
             ))}
          </div>
        </div>
      </div>


    </div>
  );
};

export default Dashboard;
