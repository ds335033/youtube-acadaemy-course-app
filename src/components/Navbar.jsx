import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Trophy, Award } from 'lucide-react';

const Navbar = () => {
  const [xp, setXp] = useState(0);

  useEffect(() => {
    const updateXP = () => {
      const storedTasks = JSON.parse(localStorage.getItem('completedMissions') || '[]');
      setXp(storedTasks.length * 50);
    };

    updateXP();
    window.addEventListener('storage', updateXP);
    const interval = setInterval(updateXP, 1000);
    return () => {
      window.removeEventListener('storage', updateXP);
      clearInterval(interval);
    };
  }, []);

  const level = Math.floor(xp / 150) + 1;

  return (
    <nav className="container navbar animate-fade-in">
      <Link to="/" className="logo">
        <div style={{ background: '#ff0000', padding: '0.4rem 0.6rem', borderRadius: '10px', display: 'flex', alignItems: 'center', boxShadow: '0 0 15px rgba(255,0,0,0.5)' }}>
          <Play size={22} color="white" fill="white" />
        </div>
        <div>
          <span style={{ fontSize: '1.3rem', fontWeight: '800', letterSpacing: '0.5px' }}>YOUTUBE DEVELOPER</span>
          <span style={{ fontSize: '0.75rem', display: 'block', color: 'var(--gold-accent)', letterSpacing: '2px', fontWeight: 'bold' }}>ACADEMY COURSE</span>
        </div>
      </Link>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <div className="level-badge" style={{ cursor: 'pointer' }}>
          <Trophy size={16} />
          <span>LVL {level}</span>
          <span style={{ color: 'white', fontSize: '0.8rem', opacity: 0.8 }}>({xp} XP)</span>
        </div>

        <Link to="/academy" className="btn-gold" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
          Academy Hub
        </Link>
        <Link to="/checkout" className="btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
          Enroll ($14.99 USD)
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
