import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      background: 'radial-gradient(circle at 50% 50%, #1a1a2e 0%, #0a0b10 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative elements */}
      <div style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', height: '300px', background: 'var(--cyber-blue)', filter: 'blur(150px)', opacity: 0.1, pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '300px', height: '300px', background: 'var(--cyber-pink)', filter: 'blur(150px)', opacity: 0.1, pointerEvents: 'none' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="row align-items-center">
          <div className="col-lg-7 text-center text-lg-start">
            <div className="badge rounded-pill mb-3 px-3 py-2" style={{ background: 'rgba(0, 242, 255, 0.1)', border: '1px solid var(--cyber-blue)', color: 'var(--cyber-blue)', letterSpacing: '2px', fontSize: '0.8rem' }}>
              SYSTEM STATUS: ONLINE
            </div>
            <h1 className="display-1 fw-bold mb-4" style={{ letterSpacing: '-2px', lineHeight: 0.9 }}>
              EVOLVE INTO A <br/>
              <span style={{ 
                color: 'var(--cyber-blue)', 
                textShadow: '0 0 20px rgba(0, 242, 255, 0.5)',
                background: 'linear-gradient(90deg, #00f2ff, #0099ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>CYBER ELITE</span>
            </h1>
            <p className="lead mb-5 fs-4 text-light" style={{ opacity: 0.8, maxWidth: '600px' }}>
              The ultimate CTF platform for the next generation of security researchers. Decode, exploit, and dominate the leaderboard.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-4">
              <Link to="/login" className="cyber-btn fs-5 px-5 py-3 text-decoration-none d-inline-block text-center" style={{ minWidth: '220px' }}>
                INITIALIZE ACCESS
              </Link>
              <button className="btn btn-outline-light fs-5 px-5 py-3" style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '5px', backdropFilter: 'blur(5px)' }}>
                DATABASE
              </button>
            </div>
          </div>
          <div className="col-lg-5 d-none d-lg-block text-center">
             <div className="hero-visual" style={{ 
               position: 'relative',
               width: '100%', 
               height: '500px', 
               display: 'flex',
               justifyContent: 'center',
               alignItems: 'center'
             }}>
               {/* Animated rings or visual */}
               <div style={{ 
                 width: '400px', 
                 height: '400px', 
                 border: '2px solid rgba(0, 242, 255, 0.1)', 
                 borderRadius: '50%',
                 position: 'absolute',
                 animation: 'pulse 4s infinite'
               }}></div>
               <div style={{ 
                 width: '300px', 
                 height: '300px', 
                 border: '1px dashed rgba(0, 242, 255, 0.2)', 
                 borderRadius: '50%',
                 position: 'absolute'
               }}></div>
               <h1 style={{ fontSize: '180px', color: 'var(--cyber-blue)', filter: 'drop-shadow(0 0 30px rgba(0, 242, 255, 0.3))', opacity: 0.4 }}>
                 {`</>`}
               </h1>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
