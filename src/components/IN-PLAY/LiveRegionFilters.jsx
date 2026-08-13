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
    <div className="nexus-live-regions-scroll">
      {regionsData.map((region) => {
        const isActive = activeRegion === region.id;
        const isAll = region.id === 'All';
        
        return (
          <button
            key={region.id}
            onClick={() => onRegionSelect && onRegionSelect(region.id)}
            className={`nexus-region-tab ${isActive ? 'active' : ''}`}
          >
            {!isAll && region.flag && (
              <img
                src={region.flag}
                alt={`${region.label} flag`}
                className="nexus-region-tab-flag"
              />
            )}
            <span>{region.label}</span>
          </button>
        );
      })}
    </div>
  );
}
