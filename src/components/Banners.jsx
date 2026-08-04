import React from 'react';

export default function Banners({ onRGClick }) {
  const banners = [
    { id: 134246, img: '/assets/banners/134246_r1768522255_16_9_425.png', title: 'Welcome Offer' },
    { id: 187574, img: '/assets/banners/187574_r1781252554_16_9_425.png', title: 'Daily Acca Boost' },
    { id: 138711, img: '/assets/banners/138711_r1760702031_16_9_425.png', title: 'Set Your Limits' },
    { id: 159000, img: '/assets/banners/159000_r1783502558_16_9_425.png', title: 'Stay in Control' }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '12px',
      width: '100%',
      marginBottom: '4px'
    }}>
      {banners.map((banner) => (
        <div 
          key={banner.id}
          onClick={() => {
            if (banner.id === 138711 || banner.id === 159000) {
              onRGClick && onRGClick();
            }
          }}
          style={{
            position: 'relative',
            height: '110px',
            borderRadius: 'var(--emw--border-radius)',
            overflow: 'hidden',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
            backgroundColor: '#020931',
            border: '1.5px solid rgba(255,255,255,0.05)',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <img 
            src={banner.img} 
            alt={banner.title} 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
        </div>
      ))}
    </div>
  );
}
