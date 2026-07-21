import React, { useState } from 'react';
import { Bot, X, Send } from 'lucide-react';

const AIYouTubeCoach = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Welcome to YouTube Developer Academy! I'm your AI YouTube Coach. Ask me about cameras, mics, thumbnail hooks, or SEO keywords!" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: input }]);
    const currentInput = input;
    setInput('');

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: `Great question regarding "${currentInput}". For maximum CTR and retention, focus on your 5-second hook and high-contrast thumbnail faces. Check out Mission 03 and the Hardware Handbook in your Academy dashboard!` 
      }]);
    }, 1200);
  };

  return (
    <>
      <div className="coach-fab" onClick={() => setIsOpen(true)}>
        <img src="/avatar.jpg" alt="AI Coach" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      <div className={`coach-widget ${isOpen ? 'open' : ''}`}>
        <div className="coach-header" onClick={() => setIsOpen(false)}>
          <span style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img src="/avatar.jpg" alt="Avatar" style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid white' }} />
            <span>AI YouTube Coach</span>
          </span>
          <X size={18} />
        </div>

        <div style={{ height: '350px', padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              style={{
                padding: '0.8rem 1rem',
                borderRadius: '12px',
                maxWidth: '85%',
                fontSize: '0.9rem',
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                background: msg.role === 'user' ? 'var(--yt-red)' : 'rgba(255,255,255,0.08)',
                border: msg.role === 'user' ? 'none' : '1px solid var(--glass-border)',
                color: 'white'
              }}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} style={{ display: 'flex', padding: '0.75rem', borderTop: '1px solid var(--glass-border)' }}>
          <input 
            type="text" 
            placeholder="Ask your AI Coach..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            style={{ flex: 1, background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '0.6rem 0.8rem', color: 'white', outline: 'none' }}
          />
          <button type="submit" style={{ background: 'transparent', border: 'none', color: 'var(--gold-accent)', marginLeft: '0.5rem', cursor: 'pointer' }}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </>
  );
};

export default AIYouTubeCoach;
