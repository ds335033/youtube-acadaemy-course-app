import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import AIYouTubeCoach from '../components/AIYouTubeCoach';
import { 
  CheckCircle2, Circle, Trophy, Wrench, BookOpen, Calendar, Award, 
  Video, Mic, Camera, Monitor, Cpu, Sparkles, DollarSign, Layers, Shield
} from 'lucide-react';

const missionsData = [
  {
    id: 'm1',
    title: 'MISSION 01 — CREATE YOUR CHANNEL',
    desc: 'Establish your brand identity, channel keywords, and visual branding.',
    tasks: [
      'Choose your hyper-specific niche',
      'Choose your channel name',
      'Create your Google & YouTube channel account',
      'Upload high-contrast profile picture',
      'Design & upload YouTube banner',
      'Write SEO-optimized channel description'
    ]
  },
  {
    id: 'm2',
    title: 'MISSION 02 — BUILD YOUR CREATOR STUDIO',
    desc: 'Assemble your hardware studio and software video editing suite.',
    tasks: [
      'Select camera or smartphone setup',
      'Set up lavalier or USB microphone',
      'Position key lighting or window natural light',
      'Install OBS Studio & configure recording settings',
      'Install video editor (CapCut / Premiere Pro / DaVinci)'
    ]
  },
  {
    id: 'm3',
    title: 'MISSION 03 — CREATE YOUR FIRST VIDEO',
    desc: 'Execute the end-to-end production workflow.',
    tasks: [
      'Craft high-curiosity video topic & title',
      'Write 5-second attention-grabbing hook',
      'Script / outline core video value points',
      'Record A-roll footage and audio',
      'Edit video: trim dead air, add B-roll & captions',
      'Design high-contrast thumbnail in Canva/Photoshop',
      'Publish video to YouTube Studio'
    ]
  },
  {
    id: 'm4',
    title: 'MISSION 04 — GET DISCOVERED',
    desc: 'Master YouTube SEO, click-through rate, and retention tactics.',
    tasks: [
      'Perform keyword research via YouTube search auto-complete',
      'Optimize video title with primary search intent keywords',
      'A/B test thumbnail contrast and expression',
      'Analyze Average View Duration (AVD) retention graph',
      'Implement open loops to increase watch time'
    ]
  },
  {
    id: 'm5',
    title: 'MISSION 05 — MONETISE YOUR CHANNEL',
    desc: 'Turn views into income streams across ads, affiliates, and products.',
    tasks: [
      'Reach YPP milestone (1k subs & 4k watch hours)',
      'Link AdSense account & submit tax forms',
      'Apply to affiliate programs (Amazon / Software ref links)',
      'Set up digital lead magnet or digital course product',
      'Pitch first brand sponsorship'
    ]
  },
  {
    id: 'm6',
    title: 'MISSION 06 — BECOME A YOUTUBE DEVELOPER 🚀',
    desc: 'Scale your channel to 100k subscribers & automate your business.',
    tasks: [
      'Systemize weekly content production calendar',
      'Hire thumbnail designer or video editor',
      'Launch YouTube Shorts vertical video funnel',
      'Host first live stream event',
      'Graduate from YouTube Developer Academy!'
    ]
  }
];

const hardwareHandbook = [
  { name: 'Smartphone / Camera', type: 'Hardware', cost: 'Free - $1,500', freeAlt: 'Smartphone you already own', why: 'Visual quality anchor for viewer retention', setup: 'Set to 4K 30fps / 1080p 60fps, clean lens', tips: 'Clean your lens with a microfiber cloth before every shoot!' },
  { name: 'Microphone', type: 'Hardware', cost: '$20 - $250', freeAlt: 'Phone voice memo / headset mic', why: 'Audio quality is 50% of the video experience', setup: 'Place 6-12 inches from mouth, use pop filter', tips: 'Sit in a furnished room with curtains/rugs to eliminate echo.' },
  { name: 'Lighting (Key Light)', type: 'Hardware', cost: '$0 - $120', freeAlt: 'Face a sunny window', why: 'Good lighting makes cheap cameras look professional', setup: 'Place light at 45-degree angle to face', tips: 'Soft diffuse lighting prevents harsh facial shadows.' },
  { name: 'Tripod / Mount', type: 'Hardware', cost: '$15 - $60', freeAlt: 'Stack of books', why: 'Ensures rock-solid camera stability', setup: 'Position camera at eye level', tips: 'Never shoot pointing up your nose!' },
  { name: 'OBS Studio', type: 'Software', cost: '100% FREE', freeAlt: 'OBS Studio (Open Source)', why: 'Industry standard for screen recording & live streaming', setup: 'Set canvas to 1920x1080, bitrate to 8000 Kbps', tips: 'Use NVENC / QuickSync hardware encoder to save CPU.' },
  { name: 'CapCut / Premiere / DaVinci', type: 'Software', cost: 'Free - $20/mo', freeAlt: 'CapCut Free / DaVinci Resolve Free', why: 'Trim dead air, add captions & music', setup: 'Use auto-captions and cut all long pauses', tips: 'Zoom in 10% on key statements to create visual pacing.' }
];

const MissionsTab = () => {
  const [completed, setCompleted] = useState(() => {
    return JSON.parse(localStorage.getItem('completedMissions') || '[]');
  });

  const toggleTask = (taskId) => {
    let updated;
    if (completed.includes(taskId)) {
      updated = completed.filter(id => id !== taskId);
    } else {
      updated = [...completed, taskId];
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    }
    setCompleted(updated);
    localStorage.setItem('completedMissions', JSON.stringify(updated));
  };

  const totalTasks = missionsData.reduce((acc, m) => acc + m.tasks.length, 0);
  const progressPct = Math.round((completed.length / totalTasks) * 100);

  return (
    <div className="animate-fade-in">
      <div className="glass-card" style={{ marginBottom: '2rem', padding: '1.8rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
          <div>
            <h3 className="title-display text-gradient-gold" style={{ fontSize: '1.8rem' }}>ACADEMY XP & MISSION PROGRESS</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Complete mission tasks to earn XP and level up your Creator Badge!</p>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--gold-accent)' }}>
            {progressPct}%
          </div>
        </div>

        <div className="xp-bar-container">
          <div className="xp-bar-fill" style={{ width: `${progressPct}%` }}></div>
        </div>
      </div>

      {missionsData.map((mission) => {
        const isMissionDone = mission.tasks.every(t => completed.includes(`${mission.id}-${t}`));
        return (
          <div key={mission.id} className={`mission-card ${isMissionDone ? 'completed' : ''}`}>
            <h3 style={{ color: isMissionDone ? 'var(--gold-accent)' : 'var(--yt-red)', fontSize: '1.3rem' }}>
              {mission.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>{mission.desc}</p>
            
            {mission.tasks.map((task, idx) => {
              const taskId = `${mission.id}-${task}`;
              const isChecked = completed.includes(taskId);
              return (
                <div 
                  key={idx} 
                  className={`mission-task ${isChecked ? 'checked' : ''}`}
                  onClick={() => toggleTask(taskId)}
                >
                  {isChecked ? <CheckCircle2 size={18} color="var(--gold-accent)" /> : <Circle size={18} color="var(--text-secondary)" />}
                  <span style={{ fontSize: '0.95rem' }}>{task}</span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

const EquipmentHandbookTab = () => (
  <div className="animate-fade-in">
    <h2 className="title-display text-gradient-red" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
      EQUIPMENT & SOFTWARE HANDBOOK
    </h2>
    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
      Comprehensive breakdown of essential creator hardware and software tools.
    </p>

    {hardwareHandbook.map((item, idx) => (
      <div key={idx} className="handbook-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ color: 'white', fontSize: '1.4rem' }}>{item.name}</h3>
          <div>
            <span className={`handbook-tag ${item.cost.includes('Free') ? 'tag-free' : 'tag-paid'}`}>{item.cost}</span>
            <span className="handbook-tag tag-hardware">{item.type}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
          <div><strong>WHY YOU NEED IT:</strong> <span style={{ color: 'var(--text-secondary)' }}>{item.why}</span></div>
          <div><strong>FREE ALTERNATIVE:</strong> <span style={{ color: 'var(--cyan-accent)' }}>{item.freeAlt}</span></div>
          <div><strong>SETUP GUIDE:</strong> <span style={{ color: 'var(--text-secondary)' }}>{item.setup}</span></div>
          <div><strong>PRO TIP:</strong> <span style={{ color: 'var(--gold-accent)' }}>{item.tips}</span></div>
        </div>
      </div>
    ))}
  </div>
);

const ModulesTab = () => (
  <div className="animate-fade-in prose">
    <h2 className="title-display text-gradient-gold" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
      27 UNIVERSITY-GRADE CURRICULUM MODULES
    </h2>

    <h3>1. YouTube Fundamentals & Creator Mindset</h3>
    <p>Consistency, retention, and clarity beat perfectionism every single time.</p>

    <h3>2. Hardware Studio & OBS Recording</h3>
    <p>Configure OBS Studio, NVENC hardware encoder, and dual-track audio so your voice and game/screen audio remain separate.</p>

    <h3>3. Video Editing & Thumbnail Science</h3>
    <p>High-contrast thumbnail design, expressive facial cuts, and first 5-second attention hooks.</p>

    <h3>4. YouTube SEO & Monetization (YPP)</h3>
    <p>Search intent optimization, tag strategy, AdSense configuration, affiliate links, and digital course products.</p>
  </div>
);

const GraduationTab = () => {
  const [passed, setPassed] = useState(() => localStorage.getItem('graduated') === 'true');

  const handleGraduation = () => {
    setPassed(true);
    localStorage.setItem('graduated', 'true');
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } });
  };

  return (
    <div className="animate-fade-in" style={{ textAlign: 'center' }}>
      {!passed ? (
        <div className="glass-card" style={{ padding: '3rem', maxWidth: '600px', margin: '0 auto' }}>
          <Trophy size={50} color="var(--gold-accent)" style={{ marginBottom: '1rem' }} />
          <h2 className="title-display text-gradient-gold" style={{ fontSize: '2.8rem' }}>CREATOR GRADUATION CHALLENGE</h2>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 2rem 0' }}>
            Have you completed your channel setup, published your first video, and mastered your studio tools?
          </p>
          <button onClick={handleGraduation} className="btn-gold" style={{ width: '100%' }}>
            CLAIM OFFICIAL CREATOR CERTIFICATE 🎓
          </button>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: '4rem', border: '3px solid var(--gold-accent)', background: 'linear-gradient(135deg, #0d0d1a 0%, #1a1a33 100%)' }}>
          <Award size={60} color="var(--gold-accent)" style={{ marginBottom: '1rem' }} />
          <h1 className="title-display text-gradient-gold" style={{ fontSize: '3.5rem' }}>CERTIFICATE OF GRADUATION</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>This certifies that you have successfully graduated from</p>
          <h2 style={{ fontSize: '2.4rem', color: 'white', margin: '1rem 0' }}>YOUTUBE DEVELOPER ACADEMY</h2>
          <p style={{ color: 'var(--cyan-accent)', fontWeight: 'bold' }}>Official Certified Creator • Level 10 Master</p>
        </div>
      )}
    </div>
  );
};

const AcademyDashboard = () => {
  return (
    <div className="container academy-layout">
      <aside className="sidebar glass-card" style={{ padding: '1.5rem' }}>
        <h3 className="title-display" style={{ color: 'var(--gold-accent)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>ACADEMY NAV</h3>
        <nav>
          <NavLink to="missions" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Trophy size={18} /> Missions (01-06)
          </NavLink>
          <NavLink to="handbook" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Wrench size={18} /> Equipment Handbook
          </NavLink>
          <NavLink to="modules" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <BookOpen size={18} /> 27 Modules
          </NavLink>
          <NavLink to="graduation" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Award size={18} /> Graduation
          </NavLink>
        </nav>
      </aside>

      <div className="content-section glass-card">
        <Routes>
          <Route path="/" element={<Navigate to="missions" replace />} />
          <Route path="missions" element={<MissionsTab />} />
          <Route path="handbook" element={<EquipmentHandbookTab />} />
          <Route path="modules" element={<ModulesTab />} />
          <Route path="graduation" element={<GraduationTab />} />
        </Routes>
      </div>

      <AIYouTubeCoach />
    </div>
  );
};

export default AcademyDashboard;
