import React from 'react';
import { Trophy } from 'lucide-react';

const formatCommenceTime = (commenceTime) => {
  if (!commenceTime) return { time: '', date: '' };
  const dateObj = new Date(commenceTime);
  if (isNaN(dateObj.getTime())) return { time: '', date: '' };
  const timeStr = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  const dateStr = dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });
  return { time: timeStr, date: dateStr };
};

export default function MatchesList({ matches, selections, onOddsSelect }) {

  // 1. Fallback if no matches are active for the specific filter
  if (!matches || matches.length === 0) {
    return (
      <div className="nexus-matches-empty">
        <Trophy size={48} opacity={0.2} style={{ marginBottom: '16px' }} />
        <h3 className="title">No Matches Found</h3>
        <p className="desc">Try selecting a different sport or checking the "Later" tab.</p>
      </div>
    );
  }

  // Group matches by league
  const grouped = matches.reduce((acc, m) => {
    const leagueName = m.league || 'Other';
    if (!acc[leagueName]) acc[leagueName] = [];
    acc[leagueName].push(m);
    return acc;
  }, {});

  return (
    <div className="nexus-matches-container">
      {Object.entries(grouped).map(([leagueName, leagueMatches]) => (
        <div key={leagueName} className="nexus-league-card">
          {/* League Header */}
          <div className="nexus-league-header">
            <h3>{leagueName}</h3>
          </div>

          {/* Match Rows */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {leagueMatches.map((match, idx) => {
              const isLast = idx === leagueMatches.length - 1;

              // Racing check to omit live football stats for races
              const isRacing = match.sport === 'Horse Racing' || match.sport === 'Greyhounds';

              // Time and Status calculations
              let timeText = '';
              let periodText = '';
              if (match.status === 'Live' && !isRacing) {
                timeText = match.time || "45'";
                periodText = '1st Half';
              } else {
                const { time: tStr, date: dStr } = formatCommenceTime(match.commenceTime);
                timeText = tStr;
                periodText = dStr;
              }

              const hasScores = match.status === 'Live' && match.liveScore && !isRacing;
              const homeScore = hasScores ? match.liveScore.home : '';
              const awayScore = hasScores ? match.liveScore.away : '';

              return (
                <div
                  key={match._id}
                  className={`nexus-match-row ${isLast ? 'last' : ''}`}
                >
                  {/* Column 1: Time & Period */}
                  <div className="nexus-match-time-col">
                    <span className="time">{timeText}</span>
                    <span className="period">{periodText}</span>
                  </div>

                  {/* Column 2: Teams */}
                  <div className="nexus-match-teams-col">
                    {match.awayTeam ? (
                      <>
                        <div className="team-row">
                          <span>{match.homeTeam}</span>
                          {hasScores && <span className="score">{homeScore}</span>}
                        </div>
                        <div className="team-row">
                          <span>{match.awayTeam}</span>
                          {hasScores && <span className="score">{awayScore}</span>}
                        </div>
                      </>
                    ) : (
                      <div className="team-row">
                        <span>{match.homeTeam || match.league}</span>
                      </div>
                    )}
                  </div>

                  {/* Column 3: Odds / Runners */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {match.runners ? (
                      /* Runners (Horse Racing / Greyhounds) - Styled as a clean vertical list of uniform buttons */
                      <div className="nexus-runners-col">
                        {match.runners.map((runner) => {
                          const isSelected = selections.some((s) => s.matchId === match._id && s.selectionName === runner.name);
                          return (
                            <button
                              key={runner.name}
                              onClick={() => onOddsSelect(match, 'winner', runner.name, runner.odds)}
                              className={`nexus-runner-btn ${isSelected ? 'active' : ''}`}
                            >
                              {runner.name} • {runner.odds}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      /* Standard 1x2 odds */
                      match.markets && match.markets.odds1x2 && (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          {['home', 'draw', 'away'].map((type) => {
                            if (!match.markets.odds1x2[type]) return null;
                            const oddsVal = match.markets.odds1x2[type];
                            const isSelected = selections.some((s) => s.matchId === match._id && s.selectionName === type);

                            return (
                              <button
                                key={type}
                                onClick={() => onOddsSelect(match, 'odds1x2', type, oddsVal)}
                                className={`nexus-odds-btn ${isSelected ? 'active' : ''}`}
                              >
                                {oddsVal}
                              </button>
                            );
                          })}
                        </div>
                      )
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}