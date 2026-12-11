import React, { useEffect } from 'react';

export default function LogoSplashPage({ onEnterWebsite }) {
  useEffect(() => {
    // Automatically enter the main website after exactly 3 seconds (3000ms)
    const timer = setTimeout(() => {
      onEnterWebsite();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onEnterWebsite]);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#0f172a', // Clean dark background
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 9999,
      overflow: 'hidden'
    }}>

      {/* Keyframe Animations */}
      <style>{`
        @keyframes logoScalePulse {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          30% {
            opacity: 1;
            transform: scale(1);
          }
          80% {
            opacity: 1;
            transform: scale(1.05);
          }
          100% {
            opacity: 0;
            transform: scale(1.15);
          }
        }

        @keyframes textFadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          50% { opacity: 1; transform: translateY(0); }
          85% { opacity: 1; }
          100% { opacity: 0; }
        }

        @keyframes progressLine {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        .anim-container {
          animation: logoScalePulse 3s ease-in-out forwards;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.2rem;
        }

        .anim-text {
          animation: textFadeIn 3s ease-in-out forwards;
        }
      `}</style>

      {/* Animated Logo Container */}
      <div className="anim-container">
        
        {/* Minimalist White Circle Emblem */}
        <div style={{
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          color: '#0f172a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '800',
          fontSize: '2.2rem',
          letterSpacing: '1px',
          boxShadow: '0 0 40px rgba(255, 255, 255, 0.2)'
        }}>
          TT
        </div>

        {/* Brand Name & Tagline */}
        <div className="anim-text" style={{ textAlign: 'center' }}>
          <h1 style={{
            fontSize: '3.4rem',
            fontWeight: '800',
            color: '#ffffff',
            letterSpacing: '-1.5px',
            margin: 0,
            lineHeight: '1'
          }}>
            TripTale
          </h1>
          <p style={{
            color: '#94a3b8',
            fontSize: '0.85rem',
            fontWeight: '700',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginTop: '10px'
          }}>
            Explore & Share
          </p>
        </div>

        {/* Minimalist 3-Second Progress Bar */}
        <div style={{
          width: '140px',
          height: '2px',
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          borderRadius: '2px',
          overflow: 'hidden',
          marginTop: '1.5rem'
        }}>
          <div style={{
            height: '100%',
            backgroundColor: '#ffffff',
            animation: 'progressLine 3s linear forwards'
          }} />
        </div>

      </div>

    </div>
  );
}