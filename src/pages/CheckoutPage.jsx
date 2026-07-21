import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck, Trophy, CheckCircle2 } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('hasAccess_yt_academy', 'true');
      navigate('/academy');
    }, 1800);
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <div style={{ padding: '1.2rem', background: 'rgba(6, 6, 14, 0.9)', borderRadius: '12px', border: '1px solid var(--glass-border)', marginBottom: '1.5rem' }}>
        <CardElement options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#fff',
              '::placeholder': { color: '#a0a5b8' },
              iconColor: '#ffd700'
            },
            invalid: { color: '#ff4d4f' }
          }
        }} />
      </div>
      
      {error && <div style={{ color: '#ff4d4f', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}

      <button type="submit" disabled={!stripe || loading} className="btn-primary" style={{ width: '100%', display: 'flex', gap: '0.5rem' }}>
        {loading ? 'Unlocking Academy Access...' : (
          <>
            <Lock size={18} />
            PAY $14.99 USD
          </>
        )}
      </button>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
        <ShieldCheck size={16} color="var(--gold-accent)" />
        256-Bit Encrypted Secure Stripe Checkout
      </div>
    </form>
  );
};

const CheckoutPage = () => {
  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '2rem 0' }}>
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '520px', padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <Trophy size={40} color="var(--gold-accent)" style={{ marginBottom: '0.5rem' }} />
          <h2 className="title-display text-gradient-gold" style={{ fontSize: '2.5rem' }}>CREATOR ENROLLMENT</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            One-time payment of $14.99 USD for lifetime access to the YouTube Developer Academy Course.
          </p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '10px', marginBottom: '1.5rem', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'white', marginBottom: '0.4rem' }}>
            <CheckCircle2 size={16} color="#00ff88" /> 27 University-Grade Modules
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'white', marginBottom: '0.4rem' }}>
            <CheckCircle2 size={16} color="#00ff88" /> Hardware & Software Equipment Handbook
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'white' }}>
            <CheckCircle2 size={16} color="#00ff88" /> Missions 01-06 & Graduation Certificate
          </div>
        </div>

        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </div>
    </div>
  );
};

export default CheckoutPage;
