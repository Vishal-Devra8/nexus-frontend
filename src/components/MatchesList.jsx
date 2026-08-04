import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function MatchesList({ matches, selections, onOddsSelect }) {
  // Helper to format commence date
  const formatTime = (timeString) => {
    const date = new Date(timeString);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: false };
    const formattedTime = date.toLocaleTimeString([], timeOptions);

    if (isToday) {
      return `Today ${formattedTime}`;
    } else {
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      return `${day}/${month} ${formattedTime}`;
    }
  };

  // Helper to check if a selection is active
  const isSelected = (matchId, marketType, selectionName) => {
    return selections.some(
      (sel) => 
        sel.matchId === matchId && 
        sel.marketType === marketType && 
        sel.selectionName === selectionName
    );
  };

  const hasRunners = matches.some(m => m.runners && m.runners.length > 0);

  if (matches.length === 0) {
    return (
      <div style={{
        backgroundColor: '#ffffff',
        padding: '30px',
        textAlign: 'center',
        borderRadius: 'var(--emw--border-radius)',
        color: 'var(--emw--color-gray-150)',
        border: '1px solid var(--emw--color-gray-100)',
        fontSize: '14px',
        fontWeight: '700'
      }}>
        No matches available for the selected filters.
      </div>
    );
  }

  // RENDER HORSE RACING / RUNNER GRID VIEW (Matching screenshot 1 exactly!)
  if (hasRunners) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Next Horse Races Header */}
        <div style={{
          fontSize: '13px',
          fontWeight: '900',
          color: 'var(--emw--color-secondary)',
          textTransform: 'uppercase',
          borderBottom: '2px solid var(--emw--color-gray-100)',
          paddingBottom: '6px',
          marginTop: '4px'
        }}>
          Next Horse Races
        </div>

        {/* Grid of Horse Racing Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
          width: '100%'
        }}>
          {matches.map((race) => (
            <div 
              key={race._id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--emw--color-gray-100)',
                borderRadius: '8px',
                padding: '16px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}
            >
              {/* Card Header: Time, Location, Flag, Post time, Runner Count */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--emw--color-background)',
                paddingBottom: '8px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '15px' }}>{race.countryFlag}</span>
                  <span style={{ fontSize: '13px', fontWeight: '900', color: 'var(--emw--color-black)' }}>
                    {race.homeTeam}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
                  <span style={{ fontSize: '10px', color: 'var(--emw--color-gray-150)', fontWeight: '700' }}>
                    {race.postTimeText}
                  </span>
                  <span style={{ fontSize: '9px', color: 'var(--emw--color-gray-300)' }}>
                    {race.awayTeam} -
                  </span>
                </div>
              </div>

              {/* Runners List inside card */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {race.runners?.map((runner, idx) => {
                  const active = isSelected(race._id, 'Winner', runner.name);
                  return (
                    <div 
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {/* Horse silhouette placeholder (using 🏇 emoji) */}
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--emw--color-gray-50)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '16px',
                          border: '1px solid var(--emw--color-gray-100)'
                        }}>
                          🏇
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '12px', fontWeight: '900', color: 'var(--emw--color-black)' }}>
                            {runner.name}
                          </span>
                          <span style={{ fontSize: '10px', color: 'var(--emw--color-gray-150)' }}>
                            {runner.jockey}
                          </span>
                        </div>
                      </div>

                      {/* Odds button (Royal blue background with white text) */}
                      <button
                        onClick={() => onOddsSelect(race, 'Winner', runner.name, runner.odds)}
                        style={{
                          backgroundColor: active ? 'var(--odds-btn-active-bg)' : 'var(--emw--color-primary)',
                          color: active ? 'var(--emw--color-black)' : '#ffffff',
                          border: active ? '1px solid #e5b204' : 'none',
                          borderRadius: '4px',
                          width: '56px',
                          height: '36px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: '900',
                          fontSize: '12px',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                          transition: 'all 0.2s'
                        }}
                      >
                        {runner.odds}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Lower country tags list */}
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '2px',
          marginTop: '8px'
        }}>
          <button style={{
            padding: '6px 14px',
            borderRadius: '16px',
            backgroundColor: 'var(--emw--color-secondary)',
            color: '#ffffff',
            fontSize: '11px',
            fontWeight: '700',
            border: 'none',
            whiteSpace: 'nowrap'
          }}>
            All
          </button>
          <button style={{
            padding: '6px 14px',
            borderRadius: '16px',
            backgroundColor: '#ffffff',
            color: 'var(--emw--color-gray-400)',
            fontSize: '11px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            border: '1px solid var(--emw--color-gray-100)',
            whiteSpace: 'nowrap'
          }}>
            🇬🇧 UK & Ireland
          </button>
          <button style={{
            padding: '6px 14px',
            borderRadius: '16px',
            backgroundColor: '#ffffff',
            color: 'var(--emw--color-gray-400)',
            fontSize: '11px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            border: '1px solid var(--emw--color-gray-100)',
            whiteSpace: 'nowrap'
          }}>
            🇺🇸 United States
          </button>
          <button style={{
            padding: '6px 14px',
            borderRadius: '16px',
            backgroundColor: '#ffffff',
            color: 'var(--emw--color-gray-400)',
            fontSize: '11px',
            fontWeight: '700',
            border: '1px solid var(--emw--color-gray-100)',
            whiteSpace: 'nowrap'
          }}>
            Future
          </button>
        </div>

        {/* Day selection and Accordions */}
        <div style={{
          backgroundColor: 'var(--emw--color-primary-dark)',
          borderRadius: 'var(--emw--border-radius)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Day Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {['Today', 'Tomorrow', 'Saturday'].map((day, idx) => (
              <button
                key={day}
                style={{
                  padding: '12px 24px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#ffffff',
                  borderBottom: idx === 0 ? '3px solid var(--emw--color-secondary)' : '3px solid transparent',
                  opacity: idx === 0 ? 1 : 0.7
                }}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Accordion List Header */}
          <div style={{
            backgroundColor: '#ffffff',
            padding: '12px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontWeight: '700',
            fontSize: '13px',
            color: 'var(--emw--color-primary)',
            borderBottom: '1px solid var(--emw--color-background)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>🇬🇧</span>
              <span>United Kingdom</span>
            </div>
            <ChevronDown size={16} />
          </div>
        </div>
      </div>
    );
  }

  // RENDER FOOTBALL / STANDARD TABLE VIEW (Matching the matches list format)
  const groupedMatches = matches.reduce((acc, match) => {
    if (!acc[match.league]) {
      acc[match.league] = [];
    }
    acc[match.league].push(match);
    return acc;
  }, {});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {Object.keys(groupedMatches).map((league) => (
        <div key={league} className="league-container">
          <div className="league-header">
            <span>{league}</span>
            <ChevronDown size={16} />
          </div>

          <table className="match-table">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Event Details</th>
                <th className="col-1x2">1X2</th>
                <th className="col-ou">Over/Under (2.5)</th>
                <th className="col-btts">BTTS</th>
              </tr>
            </thead>
            <tbody>
              {groupedMatches[league].map((match) => (
                <tr key={match._id} className="match-row">
                  {/* Event Details */}
                  <td className="match-info-td">
                    <div className="match-time">{formatTime(match.commenceTime)}</div>
                    <div className="match-teams">
                      <span>{match.homeTeam}</span>
                      <span>{match.awayTeam}</span>
                    </div>
                    <span className="match-market-count">
                      200+ &gt;
                    </span>
                  </td>

                  {/* 1X2 Odds */}
                  <td className="odds-cell">
                    <div className="odds-grid-1x2">
                      <button 
                        className={`odds-btn ${isSelected(match._id, '1x2', 'Home') ? 'active' : ''}`}
                        onClick={() => onOddsSelect(match, '1x2', 'Home', match.markets.odds1x2.home)}
                      >
                        <span className="odds-label">Home</span>
                        <span className="odds-value">{match.markets.odds1x2.home}</span>
                      </button>
                      <button 
                        className={`odds-btn ${isSelected(match._id, '1x2', 'Draw') ? 'active' : ''}`}
                        onClick={() => onOddsSelect(match, '1x2', 'Draw', match.markets.odds1x2.draw)}
                      >
                        <span className="odds-label">Draw</span>
                        <span className="odds-value">{match.markets.odds1x2.draw}</span>
                      </button>
                      <button 
                        className={`odds-btn ${isSelected(match._id, '1x2', 'Away') ? 'active' : ''}`}
                        onClick={() => onOddsSelect(match, '1x2', 'Away', match.markets.odds1x2.away)}
                      >
                        <span className="odds-label">Away</span>
                        <span className="odds-value">{match.markets.odds1x2.away}</span>
                      </button>
                    </div>
                  </td>

                  {/* Over/Under Odds */}
                  <td className="odds-cell">
                    <div className="odds-grid-ou">
                      <button 
                        className={`odds-btn ${isSelected(match._id, 'overUnder2.5', 'Over 2.5') ? 'active' : ''}`}
                        onClick={() => onOddsSelect(match, 'overUnder2.5', 'Over 2.5', match.markets.overUnder25.over)}
                      >
                        <span className="odds-label">Over</span>
                        <span className="odds-value">{match.markets.overUnder25.over}</span>
                      </button>
                      <button 
                        className={`odds-btn ${isSelected(match._id, 'overUnder2.5', 'Under 2.5') ? 'active' : ''}`}
                        onClick={() => onOddsSelect(match, 'overUnder2.5', 'Under 2.5', match.markets.overUnder25.under)}
                      >
                        <span className="odds-label">Under</span>
                        <span className="odds-value">{match.markets.overUnder25.under}</span>
                      </button>
                    </div>
                  </td>

                  {/* BTTS Odds */}
                  <td className="odds-cell">
                    <div className="odds-grid-btts">
                      <button 
                        className={`odds-btn ${isSelected(match._id, 'btts', 'Yes') ? 'active' : ''}`}
                        onClick={() => onOddsSelect(match, 'btts', 'Yes', match.markets.btts.yes)}
                      >
                        <span className="odds-label">Yes</span>
                        <span className="odds-value">{match.markets.btts.yes}</span>
                      </button>
                      <button 
                        className={`odds-btn ${isSelected(match._id, 'btts', 'No') ? 'active' : ''}`}
                        onClick={() => onOddsSelect(match, 'btts', 'No', match.markets.btts.no)}
                      >
                        <span className="odds-label">No</span>
                        <span className="odds-value">{match.markets.btts.no}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <button style={{
        width: '100%',
        backgroundColor: '#ffffff',
        padding: '12px',
        borderRadius: 'var(--emw--border-radius)',
        fontWeight: '700',
        fontSize: '12px',
        color: 'var(--emw--color-primary)',
        textTransform: 'uppercase',
        border: '1px solid var(--emw--color-gray-100)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        textAlign: 'center'
      }}>
        Show More
      </button>
    </div>
  );
}
