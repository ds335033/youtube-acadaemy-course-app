import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Rocket, ShieldCheck, Trophy, Sparkles, BookOpen, Cpu, DollarSign, CheckCircle2 } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="container">
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '4rem 0 2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ background: 'rgba(255,0,0,0.15)', border: '1px solid var(--yt-red)', padding: '0.4rem 1.2rem', borderRadius: '30px', color: 'var(--yt-red)', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={16} /> THE ULTIMATE CREATOR LAUNCHPAD • $14.99 USD
        </div>

        <h1 className="title-display text-gradient-red" style={{ fontSize: '4.8rem', lineHeight: '1.05', maxWidth: '950px' }}>
          YOUTUBE DEVELOPER ACADEMY COURSE
        </h1>
        <p style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', maxWidth: '700px', marginTop: '1rem', marginBottom: '2.5rem' }}>
          Learn. Build. Launch. Grow. Monetise. A university-grade, gamified creator video game and command center to take you from beginner to top 1% creator.
        </p>

        <div>
          <Link to="/checkout" className="btn-primary">
            ENROLL NOW FOR $14.99 USD
          </Link>
        </div>

        {/* Hero Video Embed */}
        <div style={{ marginTop: '3.5rem', width: '100%', maxWidth: '1000px', aspectRatio: '16/9', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(255,0,0,0.35)', border: '1px solid var(--glass-border)' }}>
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/Sj4r28PR84E?autoplay=0&rel=0" 
            title="Welcome to YouTube Developer Academy" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* 4 Core Creator Visual Pillars */}
      <section style={{ margin: '5rem 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="title-display text-gradient-gold" style={{ fontSize: '3.2rem' }}>THE 4 CREATOR PILLARS</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Built on real-world creator frameworks, equipment, and production strategies.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '1rem' }}>
            <img src="/phd_academy.jpg" alt="Pillar 1: Learn" style={{ width: '100%', borderRadius: '12px', marginBottom: '1rem' }} />
            <h3 style={{ color: 'var(--gold-accent)' }}>1. LEARN</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Channel foundations, niche selection, mindset, and creator frameworks.</p>
          </div>

          <div className="glass-card" style={{ padding: '1rem' }}>
            <img src="/camera.jpg" alt="Pillar 2: Create" style={{ width: '100%', borderRadius: '12px', marginBottom: '1rem' }} />
            <h3 style={{ color: 'var(--yt-red)' }}>2. CREATE</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Cameras, mics, OBS studio, CapCut, Premiere, lighting, and thumbnail design.</p>
          </div>

          <div className="glass-card" style={{ padding: '1rem' }}>
            <img src="/avatar.jpg" alt="Pillar 3: Grow" style={{ width: '100%', borderRadius: '12px', marginBottom: '1rem' }} />
            <h3 style={{ color: 'var(--cyan-accent)' }}>3. GROW</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>YouTube SEO, algorithm hacks, CTR optimization, and retention science.</p>
          </div>

          <div className="glass-card" style={{ padding: '1rem' }}>
            <img src="/ai_course_thumb.jpg" alt="Pillar 4: Monetise" style={{ width: '100%', borderRadius: '12px', marginBottom: '1rem' }} />
            <h3 style={{ color: '#00ff88' }}>4. MONETISE</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>YPP revenue, affiliate marketing, sponsorships, and digital product creation.</p>
          </div>
        </div>
      </section>

      {/* Gamified Mission System Preview */}
      <section className="glass-card" style={{ margin: '4rem 0', padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{ background: 'rgba(255,215,0,0.15)', color: 'var(--gold-accent)', border: '1px solid var(--gold-accent)', padding: '0.3rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
            MISSION CONTROL ENGINE
          </span>
          <h2 className="title-display" style={{ fontSize: '3rem', marginTop: '0.5rem' }}>GAMIFIED CREATOR MISSIONS</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ color: 'var(--yt-red)', fontSize: '1.2rem' }}>MISSION 01 — CREATE CHANNEL</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Setup niche, branding, banner, profile, and channel keywords.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ color: 'var(--gold-accent)', fontSize: '1.2rem' }}>MISSION 02 — BUILD STUDIO</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Hardware & Software selection: mics, lighting, camera, editing tools.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ color: 'var(--cyan-accent)', fontSize: '1.2rem' }}>MISSION 03 — FIRST VIDEO</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Hook, scriptwriting, recording, editing, thumbnail & publishing.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ color: '#00ff88', fontSize: '1.2rem' }}>MISSION 04 — GET DISCOVERED</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>SEO, keywords, search intent, CTR, and retention optimization.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ color: '#ff7700', fontSize: '1.2rem' }}>MISSION 05 — MONETISE</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>YPP 1k/4k thresholds, AdSense, affiliate links, and digital courses.</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ color: '#cc66ff', fontSize: '1.2rem' }}>MISSION 06 — YOUTUBE DEVELOPER 🚀</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Scale to 100k subscribers, build automated team, and graduate!</p>
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section style={{ textAlign: 'center', margin: '5rem 0 3rem 0' }}>
        <div className="glass-card" style={{ maxWidth: '650px', margin: '0 auto', padding: '3.5rem' }}>
          <h2 className="title-display text-gradient-gold" style={{ fontSize: '3.5rem' }}>LIFETIME ACADEMY ACCESS</h2>
          <div style={{ fontSize: '3.5rem', fontWeight: '800', margin: '1rem 0', color: 'white' }}>
            $14.99 <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>USD</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Includes 27 Modules, Hardware & Software Handbooks, 6 Missions, 30/90-Day Game Plans, AI Coach & Graduation Certificate.
          </p>
          <Link to="/checkout" className="btn-primary" style={{ width: '100%' }}>
            JOIN THE ACADEMY NOW
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
