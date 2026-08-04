import React from 'react';

const regionsData = [
  { id: 'All', label: 'All', flag: null },
  { id: 'INT', label: 'INT', flag: 'https://flagcdn.com/w40/un.png' },
  { id: 'UKR', label: 'UKR', flag: 'https://flagcdn.com/w40/ua.png' },
  { id: 'IND', label: 'IND', flag: 'https://flagcdn.com/w40/in.png' },
  { id: 'MAS', label: 'MAS', flag: 'https://flagcdn.com/w40/my.png' }
];

export default function LiveRegionFilters({ activeRegion = 'All', onRegionSelect }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      gap: '8px',
      overflowX: 'auto',
      padding: '8px 4px',
      scrollBehavior: 'smooth',
      msOverflowStyle: 'none',  /* IE and Edge */
      scrollbarWidth: 'none',   /* Firefox */
      width: '100%',
      alignItems: 'center'
    }}>
      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {regionsData.map((region) => {
        const isActive = activeRegion === region.id;
        const isAll = region.id === 'All';
        
        const backgroundColor = isActive ? 'var(--emw--color-secondary, #FF2925)' : '#ffffff';
        const color = isActive ? '#ffffff' : 'var(--emw--color-gray-400, #2C3136)';
        const borderColor = isActive ? 'var(--emw--color-secondary, #FF2925)' : 'var(--emw--color-gray-100, #E6E6E6)';
        
        return (
          <button
            key={region.id}
            onClick={() => onRegionSelect && onRegionSelect(region.id)}
            style={{
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px 14px',
              height: '32px',
              borderRadius: '20px',
              backgroundColor,
              color,
              border: `1.5px solid ${borderColor}`,
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: isActive ? '0 2px 6px rgba(255, 41, 37, 0.25)' : '0 1px 3px rgba(0,0,0,0.05)',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
                e.currentTarget.style.borderColor = 'var(--emw--color-gray-150, #828282)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = 'var(--emw--color-gray-100, #E6E6E6)';
              }
            }}
          >
            {!isAll && region.flag && (
              <img
                src={region.flag}
                alt={`${region.label} flag`}
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  marginRight: '6px',
                  border: isActive ? '1px solid #ffffff' : '1px solid #e0e0e0',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                }}
              />
            )}
            <span>{region.label}</span>
          </button>
        );
      })}
    </div>
  );
}
