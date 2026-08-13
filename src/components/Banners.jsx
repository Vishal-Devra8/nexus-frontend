import React from 'react';

export default function Banners({ onRGClick }) {
  const banners = [
    { id: 134246, img: '/assets/banners/134246_r1768522255_16_9_425.png', title: 'Welcome Offer' },
    { id: 187574, img: '/assets/banners/187574_r1781252554_16_9_425.png', title: 'Daily Acca Boost' },
    { id: 138711, img: '/assets/banners/138711_r1760702031_16_9_425.png', title: 'Set Your Limits' },
    { id: 159000, img: '/assets/banners/159000_r1783502558_16_9_425.png', title: 'Stay in Control' }
  ];

  return (
    <div className="nexus-grid-banners">
      {banners.map((banner) => (
        <div 
          key={banner.id}
          onClick={() => {
            if (banner.id === 138711 || banner.id === 159000) {
              onRGClick && onRGClick();
            }
          }}
          className="nexus-banner-item"
        >
          <img 
            src={banner.img} 
            alt={banner.title} 
          />
        </div>
      ))}
    </div>
  );
}
