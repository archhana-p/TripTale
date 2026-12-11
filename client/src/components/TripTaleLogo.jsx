import React from 'react';

export default function TripTaleLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
      {/* Modern Minimalist Compass Mark */}
      <div style={{
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        border: '2px solid #0f172a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0f172a',
        color: '#ffffff',
        fontWeight: '800',
        fontSize: '0.85rem',
        letterSpacing: '1px',
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.15)'
      }}>
        TT
      </div>

      {/* Styled Brand Typography */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.4rem',
          fontWeight: '700',
          color: '#0f172a',
          letterSpacing: '-0.5px',
          lineHeight: '1'
        }}>
          TripTale
        </span>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '0.65rem',
          fontWeight: '700',
          color: '#64748b',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginTop: '2px'
        }}>
          Explore & Share
        </span>
      </div>
    </div>
  );
}