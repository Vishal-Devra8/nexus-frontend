import React, { useState } from 'react';
import LiveSportsTabs from '../components/IN-PLAY/LiveSportsTabs';
import LiveRegionFilters from '../components/IN-PLAY/LiveRegionFilters';
import LiveMatchList from '../components/IN-PLAY/LiveMatchList';

export default function InPlay({ selections = [], onOddsSelect }) {
  const [activeSport, setActiveSport] = useState('Football');
  const [activeRegion, setActiveRegion] = useState('All');

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      width: '100%',
      color: 'var(--emw--color-gray-400, #2C3136)',
      fontFamily: 'var(--emw--font-family, sans-serif)'
    }}>
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.3; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 0.3; transform: scale(0.95); }
        }
      `}</style>

      {/* Header Row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '2.5px solid var(--emw--color-gray-100, #E6E6E6)',
        paddingBottom: '8px',
        marginTop: '8px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h1 style={{
            fontSize: '18px',
            fontWeight: '900',
            color: 'var(--emw--color-primary-dark, #031473)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            margin: 0
          }}>
            In-Play (Live Sports)
          </h1>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            backgroundColor: 'rgba(255, 41, 37, 0.1)',
            padding: '3px 8px',
            borderRadius: '4px',
            border: '1px solid rgba(255, 41, 37, 0.2)'
          }}>
            <span style={{
              width: '6px',
              height: '6px',
              backgroundColor: 'var(--emw--color-secondary, #FF2925)',
              borderRadius: '50%',
              display: 'inline-block',
              animation: 'pulse 1.8s infinite ease-in-out'
            }} />
            <span style={{
              color: 'var(--emw--color-secondary, #FF2925)',
              fontSize: '10px',
              fontWeight: '900',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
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
