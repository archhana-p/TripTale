import React, { useState } from 'react';

export default function DestinationCard({ destinationName, location, description, bestTime, weather }) {
  const [showMap, setShowMap] = useState(false);

  // Generates an uncached, high-res direct photo matching the destination name
  const query = encodeURIComponent(`${destinationName} travel landscape`);
  const imageSource = `https://images.unsplash.com/featured/?${query}`;
  const mapQuery = location ? `${destinationName} ${location}` : destinationName;

  return (
    <div 
      style={{ 
        backgroundColor: '#ffffff', 
        borderRadius: '16px', 
        overflow: 'hidden', 
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)', 
        border: '1px solid #e2e8f0', 
        display: 'flex', 
        flexDirection: 'column',
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}
    >
      {/* Destination Photo Box */}
      <div style={{ height: '210px', width: '100%', overflow: 'hidden', position: 'relative', backgroundColor: '#0f172a' }}>
        <img 
          src={imageSource} 
          alt={destinationName} 
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://source.unsplash.com/800x600/?${encodeURIComponent(destinationName)}`;
          }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />

        {weather && (
          <span style={{ 
            position: 'absolute', top: '12px', right: '12px', 
            background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(4px)', 
            color: '#ffffff', padding: '4px 10px', borderRadius: '12px', 
            fontSize: '0.75rem', fontWeight: '700' 
          }}>
            {weather}
          </span>
        )}

        {bestTime && (
          <span style={{ 
            position: 'absolute', bottom: '12px', left: '12px', 
            background: '#ffffff', color: '#0f172a', 
            padding: '3px 9px', borderRadius: '6px', 
            fontSize: '0.72rem', fontWeight: '800' 
          }}>
            Season: {bestTime}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#0f172a', fontWeight: '800' }}>
          {destinationName}
        </h3>

        {location && (
          <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>
            📍 {location}
          </div>
        )}
        
        <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155', lineHeight: '1.5' }}>
          {description}
        </p>

        {/* Map Toggle Button */}
        <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
          <button 
            onClick={() => setShowMap(!showMap)}
            style={{ 
              width: '100%',
              backgroundColor: showMap ? '#334155' : '#0f172a',
              color: '#ffffff',
              border: '1px solid #0f172a',
              padding: '9px 14px',
              borderRadius: '8px',
              fontWeight: '700',
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}
          >
            {showMap ? 'Hide Radar Map' : 'Launch Google Map Radar'}
          </button>
        </div>

        {/* Expandable Google Map */}
        {showMap && (
          <div style={{ 
            marginTop: '8px', 
            borderRadius: '10px', 
            overflow: 'hidden', 
            border: '1px solid #cbd5e1',
            backgroundColor: '#0f172a'
          }}>
            <iframe
              title={`Google Map - ${destinationName}`}
              width="100%"
              height="180"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
            />
          </div>
        )}
      </div>
    </div>
  );
}