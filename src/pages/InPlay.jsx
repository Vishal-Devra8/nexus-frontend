import React, { useState } from 'react';
import LiveSportsTabs from '../components/IN-PLAY/LiveSportsTabs';
import LiveRegionFilters from '../components/IN-PLAY/LiveRegionFilters';
import LiveMatchList from '../components/IN-PLAY/LiveMatchList';

export default function InPlay({ selections = [], onOddsSelect }) {
  const [activeSport, setActiveSport] = useState('Football');
  const [activeRegion, setActiveRegion] = useState('All');

  return (
    <div className="nexus-inplay-container">
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.3; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 0.3; transform: scale(0.95); }
        }
      `}</style>

      {/* Header Row */}
      <div className="nexus-inplay-header">
        <div className="title-wrapper">
          <h1>
            In-Play (Live Sports)
          </h1>
          <div className="nexus-live-pulse-badge">
            <span className="dot" />
            <span className="label">
              Live
            </span>
          </div>
        </div>
      </div>

      {/* Primary Sports horizontal tabs */}
      <LiveSportsTabs
        activeSport={activeSport}
        onSportSelect={setActiveSport}
      />

      {/* Secondary Region filters */}
      <LiveRegionFilters
        activeRegion={activeRegion}
        onRegionSelect={setActiveRegion}
      />

      {/* Live Match List Odds Tables */}
      <LiveMatchList
        activeSport={activeSport}
        selections={selections}
        onOddsSelect={onOddsSelect}
      />
    </div>
  );
}
