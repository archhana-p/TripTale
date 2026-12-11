import React, { useState } from 'react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [view, setView] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (view === 'login' || view === 'signup') {
      const username = formData.name || formData.email.split('@')[0] || 'Archana';
      onLoginSuccess(username);
      onClose();
    } else if (view === 'forgot') {
      alert(`Password reset link sent to ${formData.email}`);
      setView('login');
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 4000
    }}>
      <div style={{
        background: '#ffffff', width: '100%', maxWidth: '420px', borderRadius: '24px',
        padding: '2.5rem', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', position: 'relative',
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose} 
          style={{
            position: 'absolute', top: '20px', right: '20px', background: '#f1f5f9',
            border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer',
            color: '#64748b', fontWeight: '700'
          }}
        >
          ✕
        </button>

        {/* Form Titles */}
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.6rem', color: '#0f172a', fontWeight: '800' }}>
          {view === 'login' && 'Welcome Back'}
          {view === 'signup' && 'Create Explorer Account'}
          {view === 'forgot' && 'Reset Password'}
        </h2>
        <p style={{ margin: '0 0 1.5rem 0', color: '#64748b', fontSize: '0.9rem' }}>
          {view === 'login' && 'Sign in to access TripSnap Hub and publish field reviews.'}
          {view === 'signup' && 'Join the verified global community of world travelers.'}
          {view === 'forgot' && 'Enter your account email to receive a recovery link.'}
        </p>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {view === 'signup' && (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#334155', marginBottom: '4px' }}>Full Name</label>
              <input 
                placeholder="e.g., Archana" 
                value={formData.name} 
                onChange={e => setFormData({ ...formData, name: e.target.value })} 
                required 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', color: '#0f172a' }} 
              />
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#334155', marginBottom: '4px' }}>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              value={formData.email} 
              onChange={e => setFormData({ ...formData, email: e.target.value })} 
              required 
              style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', color: '#0f172a' }} 
            />
          </div>

          {view !== 'forgot' && (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#334155', marginBottom: '4px' }}>Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={formData.password} 
                onChange={e => setFormData({ ...formData, password: e.target.value })} 
                required 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', color: '#0f172a' }} 
              />
            </div>
          )}

          {view === 'login' && (
            <div style={{ textAlign: 'right' }}>
              <button 
                type="button" 
                onClick={() => setView('forgot')} 
                style={{ background: 'none', border: 'none', color: '#475569', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}
              >
                Forgot password?
              </button>
            </div>
          )}

          <button 
            type="submit" 
            style={{
              background: '#0f172a', 
              color: '#ffffff',
              border: 'none', 
              padding: '12px', 
              borderRadius: '12px', 
              fontWeight: '700', 
              fontSize: '1rem', 
              cursor: 'pointer', 
              marginTop: '8px',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.2)'
            }}
          >
            {view === 'login' && 'Sign In'}
            {view === 'signup' && 'Create Account'}
            {view === 'forgot' && 'Send Reset Link'}
          </button>
        </form>

        {/* Footer Navigation */}
        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: '#64748b' }}>
          {view === 'login' ? (
            <>Don't have an account? <button onClick={() => setView('signup')} style={{ background: 'none', border: 'none', color: '#0f172a', fontWeight: '700', cursor: 'pointer' }}>Sign Up</button></>
          ) : (
            <>Already have an account? <button onClick={() => setView('login')} style={{ background: 'none', border: 'none', color: '#0f172a', fontWeight: '700', cursor: 'pointer' }}>Sign In</button></>
          )}
        </div>
      </div>
    </div>
  );
}