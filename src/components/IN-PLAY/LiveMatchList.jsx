import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

const sportLeagues = {
  Football: [
    { leagueName: 'English Premier League', teams: [['Man City', 'Liverpool'], ['Arsenal', 'Chelsea'], ['Man United', 'Tottenham'], ['Aston Villa', 'Newcastle'], ['West Ham', 'Everton']] },
    { leagueName: 'Spanish La Liga', teams: [['Real Madrid', 'Barcelona'], ['Atletico Madrid', 'Real Sociedad'], ['Sevilla', 'Real Betis'], ['Valencia', 'Villarreal']] },
    { leagueName: 'Italian Serie A', teams: [['Inter Milan', 'AC Milan'], ['Juventus', 'Napoli'], ['AS Roma', 'Lazio'], ['Fiorentina', 'Atalanta']] },
    { leagueName: 'UEFA Champions League', teams: [['Bayern Munich', 'Paris SG'], ['Leverkusen', 'RB Leipzig'], ['Benfica', 'Atletico Madrid']] }
  ],
  Basketball: [
    { leagueName: 'NBA', teams: [['Lakers', 'Celtics'], ['Warriors', 'Clippers'], ['Bucks', 'Nets'], ['Suns', 'Mavericks']] },
    { leagueName: 'EuroLeague', teams: [['Real Madrid Baloncesto', 'FC Barcelona'], ['Olympiacos', 'Monaco']] }
  ],
  Tennis: [
    { leagueName: 'ATP Wimbledon Live', teams: [['Alcaraz', 'Djokovic'], ['Sinner', 'Medvedev'], ['Zverev', 'Ruud']] }
  ],
  Cricket: [
    { leagueName: 'Indian Premier League', teams: [['RCB', 'CSK'], ['MI', 'KKR'], ['DC', 'RR']] },
    { leagueName: 'Big Bash League', teams: [['Sydney Sixers', 'Perth Scorchers'], ['Melbourne Stars', 'Brisbane Heat']] }
  ],
  Golf: [
    { leagueName: 'PGA Championship', teams: [['Scottie Scheffler', 'Rory McIlroy'], ['Jon Rahm', 'Brooks Koepka']] }
  ],
  'Aussie Rules': [
    { leagueName: 'AFL', teams: [['Collingwood', 'Richmond'], ['Geelong', 'Sydney Swans']] }
  ],
  Badminton: [
    { leagueName: 'BWF World Tour', teams: [['Viktor Axelsen', 'Shi Yuqi'], ['An Se-young', 'Chen Yufei']] }
  ],
  Baseball: [
    { leagueName: 'Major League Baseball', teams: [['Yankees', 'Red Sox'], ['Dodgers', 'Giants'], ['Cubs', 'White Sox'], ['Astros', 'Rangers']] }
  ],
  eSports: [
    { leagueName: 'CS:GO Major Championship', teams: [['NaVi', 'FaZe'], ['Vitality', 'G2'], ['Heroic', 'Liquid'], ['Astralis', 'Fnatic']] },
    { leagueName: 'League of Legends Worlds', teams: [['T1', 'Weibo Gaming'], ['Gen.G', 'JDG'], ['G2 Esports', 'Fnatic']] }
  ],
  'Table Tennis': [
    { leagueName: 'WTT Champions', teams: [['Fan Zhendong', 'Ma Long'], ['Wang Chuqin', 'Tomokazu Harimoto']] }
  ],
  Volleyball: [
    { leagueName: 'FIVB Nations League', teams: [['Poland', 'USA'], ['Italy', 'Brazil'], ['Japan', 'France']] }
  ]
};

const sportCounts = {
  Football: 20,
  Basketball: 3,
  Tennis: 1,
  Cricket: 2,
  Golf: 1,
  'Aussie Rules': 2,
  Badminton: 1,
  Baseball: 4,
  eSports: 23,
  'Table Tennis': 12,
  Volleyball: 1
};

// Generates matches based on activeSport and counts
const generateMatchesForSport = (sport) => {
  const count = sportCounts[sport] || 0;
  if (count === 0) return [];

  const leaguesForSport = sportLeagues[sport] || [
    { leagueName: `${sport} Championship`, teams: [['Competitor A', 'Competitor B']] }
  ];

  const matches = [];

  for (let i = 0; i < count; i++) {
    const leagueIdx = i % leaguesForSport.length;
    const leagueConfig = leaguesForSport[leagueIdx];
    const teamIdx = Math.floor(i / leaguesForSport.length) % leagueConfig.teams.length;
    const teamPair = leagueConfig.teams[teamIdx];
    
    // Append index offset to make duplicate team matchings look distinct
    const duplicateRound = Math.floor(i / (leaguesForSport.length * leagueConfig.teams.length));
    const suffix = duplicateRound > 0 ? ` ${String.fromCharCode(64 + duplicateRound)}` : '';
    
    const homeTeam = teamPair[0] + suffix;
    const awayTeam = teamPair[1] + suffix;

    let time = "Live";
    let period = "1st Half";
    let homeScore = "0";
    let awayScore = "0";
    let odds1x2 = { home: '1/1', draw: '2/1', away: '1/1' };
    let oddsOU = { val: '2.5', over: '5/6', under: '5/6' };
    let oddsBTTS = { yes: '4/5', no: '10/11' };

    // Sport specific rendering logic
    switch (sport) {
      case 'Football':
        time = `${15 + (i * 3.5) % 75}'`;
        period = (i % 2 === 0) ? '1st Half' : '2nd Half';
        homeScore = String((i + 1) % 3);
        awayScore = String((i * 2) % 3);
        odds1x2 = { 
          home: `${1 + i % 3}/${2 + i % 2}`, 
          draw: `${2 + i % 2}/${1 + i % 3}`, 
          away: `${2 + i % 3}/${1 + i % 2}` 
        };
        oddsOU = { val: String(1.5 + (i % 2)), over: '4/5', under: '10/11' };
        oddsBTTS = { yes: '6/4', no: '4/9' };
        break;

      case 'Basketball':
        time = `Q${1 + i % 4} ${(11 - (i * 3) % 11)}:25`;
        period = 'Live';
        homeScore = String(82 + (i * 7) % 25);
        awayScore = String(80 + (i * 5) % 27);
        odds1x2 = { home: '1/3', draw: '—', away: '12/5' };
        oddsOU = { val: String(202.5 + (i * 5) % 15), over: '10/11', under: '4/5' };
        oddsBTTS = { yes: '—', no: '—' };
        break;

      case 'Tennis':
        time = `Set ${1 + i % 3}`;
        period = 'Live';
        homeScore = `${(i + 1) % 2} (30)`;
        awayScore = `${i % 2} (15)`;
        odds1x2 = { home: '2/7', draw: '—', away: '5/2' };
        oddsOU = { val: '21.5', over: '5/6', under: '5/6' };
        oddsBTTS = { yes: '—', no: '—' };
        break;

      case 'Cricket':
        time = `Innings ${1 + i % 2}`;
        period = 'Live';
        homeScore = `${155 + i * 20}/${i % 3 + 2} (${16 + i % 4}.1 Ov)`;
        awayScore = `${148 + i * 10}/${(i + 1) % 4 + 1} (${18 + i % 3}.0 Ov)`;
        odds1x2 = { home: '4/7', draw: '—', away: '5/4' };
        oddsOU = { val: '322.5', over: '1/1', under: '8/11' };
        oddsBTTS = { yes: '—', no: '—' };
        break;

      case 'Golf':
        time = `Round ${1 + i % 4}`;
        period = 'Live';
        homeScore = `-${i % 4 + 2} (16)`;
        awayScore = `-${i % 3 + 3} (16)`;
        odds1x2 = { home: '1/2', draw: '—', away: '7/4' };
        oddsOU = { val: '71.5', over: '4/5', under: '10/11' };
        oddsBTTS = { yes: '—', no: '—' };
        break;

      case 'Aussie Rules':
        time = `Q${1 + i % 4} ${(10 - i % 9)}:15`;
        period = 'Live';
        homeScore = String(55 + i * 15);
        awayScore = String(58 + i * 10);
        odds1x2 = { home: '4/9', draw: '30/1', away: '13/8' };
        oddsOU = { val: '152.5', over: '5/6', under: '5/6' };
        oddsBTTS = { yes: '5/6', no: '5/6' };
        break;

      case 'Badminton':
        time = `Game ${1 + i % 3}`;
        period = 'Live';
        homeScore = String(15 + (i * 2) % 6);
        awayScore = String(14 + (i * 3) % 7);
        odds1x2 = { home: '8/11', draw: '—', away: '1/1' };
        oddsOU = { val: '76.5', over: '4/5', under: '10/11' };
        oddsBTTS = { yes: '—', no: '—' };
        break;

      case 'Baseball':
        time = `Inning ${1 + i % 9}`;
        period = 'Live';
        homeScore = String((i + 2) % 4);
        awayScore = String(i % 3);
        odds1x2 = { home: '10/11', draw: '—', away: '4/5' };
        oddsOU = { val: '7.5', over: '5/6', under: '5/6' };
        oddsBTTS = { yes: '—', no: '—' };
        break;

      case 'eSports':
        time = `Map ${1 + i % 3}`;
        period = 'Live';
        homeScore = String(10 + (i * 2) % 6);
        awayScore = String(9 + (i * 3) % 7);
        odds1x2 = { home: '1/3', draw: '—', away: '12/5' };
        oddsOU = { val: '26.5', over: '5/6', under: '5/6' };
        oddsBTTS = { yes: '—', no: '—' };
        break;

      case 'Table Tennis':
        time = `Game ${1 + i % 5}`;
        period = 'Live';
        homeScore = String(8 + i % 3);
        awayScore = String(7 + i % 4);
        odds1x2 = { home: '4/7', draw: '—', away: '5/4' };
        oddsOU = { val: '76.5', over: '4/5', under: '10/11' };
        oddsBTTS = { yes: '—', no: '—' };
        break;

      case 'Volleyball':
        time = `Set ${1 + i % 5}`;
        period = 'Live';
        homeScore = String(20 + i % 5);
        awayScore = String(18 + i % 7);
        odds1x2 = { home: '1/2', draw: '—', away: '7/4' };
        oddsOU = { val: '138.5', over: '5/6', under: '5/6' };
        oddsBTTS = { yes: '—', no: '—' };
        break;
      default:
        break;
    }

    matches.push({
      id: i + 1,
      leagueName: leagueConfig.leagueName,
      homeTeam,
      awayTeam,
      homeScore,
      awayScore,
      time,
      period,
      odds1x2,
      oddsOU,
      oddsBTTS,
      extraMarkets: 22 + i * 3
    });
  }

  // Group by league Name
  const grouped = {};
  matches.forEach(m => {
    if (!grouped[m.leagueName]) {
      grouped[m.leagueName] = [];
    }
    grouped[m.leagueName].push(m);
  });

  return Object.keys(grouped).map(name => ({
    leagueName: name,
    matches: grouped[name]
  }));
};

export default function LiveMatchList({ activeSport = 'Football', selections = [], onOddsSelect }) {
  const [collapsedLeagues, setCollapsedLeagues] = useState({});

  const toggleCollapse = (leagueName) => {
    setCollapsedLeagues((prev) => ({
      ...prev,
      [leagueName]: !prev[leagueName]
    }));
  };

  const isSelected = (matchId, marketType, selectionName) => {
    return selections.some(
      (sel) =>
        sel.matchId === matchId &&
        sel.marketType === marketType &&
        sel.selectionName === selectionName
    );
  };

  const handleSelect = (match, marketType, selectionName, oddsValue) => {
    if (!onOddsSelect) return;
    const matchObj = {
      _id: match.id,
      sport: activeSport,
      homeTeam: match.homeTeam,
      awayTeam: match.awayTeam
    };
    onOddsSelect(matchObj, marketType, selectionName, oddsValue);
  };

  // Generate leagues dynamically depending on selected activeSport
  const leagues = useMemo(() => generateMatchesForSport(activeSport), [activeSport]);

  if (leagues.length === 0) {
    return (
      <div style={{
        backgroundColor: '#ffffff',
        padding: '36px',
        textAlign: 'center',
        borderRadius: '8px',
        color: 'var(--emw--color-gray-150, #828282)',
        border: '1.5px dashed var(--emw--color-gray-100, #E6E6E6)',
        fontSize: '13px',
        fontWeight: '700',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        marginTop: '12px'
      }}>
        <span style={{ fontSize: '24px' }}>📡</span>
        <span>No live matches currently available for this sport.</span>
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      width: '100%',
      fontFamily: 'var(--emw--font-family, sans-serif)',
      color: 'var(--emw--color-gray-400, #2C3136)'
    }}>
      {leagues.map((league) => {
        const isCollapsed = collapsedLeagues[league.leagueName];
        return (
          <div
            key={league.leagueName}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              border: '1px solid var(--emw--color-gray-100, #e6e6e6)',
              overflow: 'hidden',
              boxShadow: '0 2px 5px rgba(0,0,0,0.03)'
            }}
          >
            {/* League Header */}
            <div
              onClick={() => toggleCollapse(league.leagueName)}
              style={{
                backgroundColor: 'var(--emw--color-gray-50, #F9F8F8)',
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                borderBottom: isCollapsed ? 'none' : '1px solid var(--emw--color-gray-100, #e6e6e6)',
                userSelect: 'none',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f1f1f1'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--emw--color-gray-50, #F9F8F8)'}
            >
              <span style={{
                fontSize: '13px',
                fontWeight: '900',
                color: 'var(--emw--color-navy, #020931)',
                textTransform: 'uppercase',
                letterSpacing: '0.3px'
              }}>
                {league.leagueName}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', color: 'var(--emw--color-gray-150, #828282)' }}>
                {isCollapsed ? <ChevronRight size={18} /> : <ChevronDown size={18} />}
              </div>
            </div>

            {/* Match Rows */}
            {!isCollapsed && (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Column Headers for alignment */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(220px, 2fr) 1.2fr 0.9fr 0.9fr 80px',
                  gap: '12px',
                  padding: '8px 16px 4px 16px',
                  borderBottom: '1px solid var(--emw--color-gray-100, #e6e6e6)',
                  backgroundColor: '#fafafa',
                  fontSize: '9px',
                  fontWeight: '900',
                  color: 'var(--emw--color-gray-150, #828282)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  textAlign: 'center'
                }}>
                  <div style={{ textAlign: 'left' }}>Event / Live Scores</div>
                  <div>Match Odds (1X2)</div>
                  <div>Over/Under</div>
                  <div>BTTS</div>
                  <div>More</div>
                </div>

                {/* Matches loop */}
                {league.matches.map((match, idx) => {
                  const borderBottom = idx === league.matches.length - 1 ? 'none' : '1px solid var(--emw--color-background, #E8E8E8)';
                  return (
                    <div
                      key={match.id}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(220px, 2fr) 1.2fr 0.9fr 0.9fr 80px',
                        gap: '12px',
                        padding: '12px 16px',
                        alignItems: 'center',
                        borderBottom,
                        transition: 'background-color 0.15s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fdfdfd'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      {/* Left Column: Match Info */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        justifyContent: 'space-between'
                      }}>
                        {/* Time & Period */}
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          minWidth: '60px',
                          fontSize: '11px',
                          fontWeight: '900',
                          color: 'var(--emw--color-secondary, #FF2925)',
                          lineHeight: '1.2'
                        }}>
                          <span>{match.time}</span>
                          <span style={{ fontSize: '9px', fontWeight: '700', color: 'var(--emw--color-gray-300, #636363)', marginTop: '2px' }}>{match.period}</span>
                        </div>

                        {/* Team Names and Scores */}
                        <div style={{
                          display: 'flex',
                          flex: 1,
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '12px'
                        }}>
                          <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px'
                          }}>
                            <span style={{ fontSize: '13px', fontWeight: '800', color: '#111827' }}>
                              {match.homeTeam}
                            </span>
                            <span style={{ fontSize: '13px', fontWeight: '800', color: '#111827' }}>
                              {match.awayTeam}
                            </span>
                          </div>

                          <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-end',
                            gap: '4px',
                            marginRight: '8px'
                          }}>
                            <span style={{ fontSize: '13px', fontWeight: '900', color: 'var(--emw--color-secondary, #FF2925)' }}>
                              {match.homeScore}
                            </span>
                            <span style={{ fontSize: '13px', fontWeight: '900', color: 'var(--emw--color-secondary, #FF2925)' }}>
                              {match.awayScore}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: 1X2 Odds */}
                      <div style={{
                        display: 'flex',
                        gap: '4px',
                        justifyContent: 'center'
                      }}>
                        {/* Home Button */}
                        {(() => {
                          const isSel = isSelected(match.id, '1x2', 'Home');
                          return (
                            <button
                              onClick={() => handleSelect(match, '1x2', 'Home', match.odds1x2.home)}
                              disabled={match.odds1x2.home === '—'}
                              style={{
                                flex: 1,
                                height: '38px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: isSel ? 'var(--odds-btn-active-bg, #fdc615)' : '#f9f8f8',
                                border: isSel ? '1px solid var(--odds-btn-active-bg, #fdc615)' : '1px solid #e6e6e6',
                                borderRadius: '4px',
                                cursor: match.odds1x2.home === '—' ? 'not-allowed' : 'pointer',
                                opacity: match.odds1x2.home === '—' ? 0.5 : 1,
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => {
                                if (!isSel && match.odds1x2.home !== '—') {
                                  e.currentTarget.style.backgroundColor = '#f1f1f1';
                                  e.currentTarget.style.borderColor = '#d1d1d1';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSel && match.odds1x2.home !== '—') {
                                  e.currentTarget.style.backgroundColor = '#f9f8f8';
                                  e.currentTarget.style.borderColor = '#e6e6e6';
                                }
                              }}
                            >
                              <span style={{ fontSize: '8px', color: 'var(--emw--color-gray-150, #828282)', fontWeight: '700', textTransform: 'uppercase' }}>1</span>
                              <span style={{ fontSize: '11px', color: '#111827', fontWeight: '900', marginTop: '1px' }}>{match.odds1x2.home}</span>
                            </button>
                          );
                        })()}

                        {/* Draw Button */}
                        {(() => {
                          const isSel = isSelected(match.id, '1x2', 'Draw');
                          const isDisabled = match.odds1x2.draw === '—';
                          return (
                            <button
                              onClick={() => handleSelect(match, '1x2', 'Draw', match.odds1x2.draw)}
                              disabled={isDisabled}
                              style={{
                                flex: 1,
                                height: '38px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: isSel ? 'var(--odds-btn-active-bg, #fdc615)' : '#f9f8f8',
                                border: isSel ? '1px solid var(--odds-btn-active-bg, #fdc615)' : '1px solid #e6e6e6',
                                borderRadius: '4px',
                                cursor: isDisabled ? 'not-allowed' : 'pointer',
                                opacity: isDisabled ? 0.5 : 1,
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f1f1f1';
                                  e.currentTarget.style.borderColor = '#d1d1d1';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f9f8f8';
                                  e.currentTarget.style.borderColor = '#e6e6e6';
                                }
                              }}
                            >
                              <span style={{ fontSize: '8px', color: 'var(--emw--color-gray-150, #828282)', fontWeight: '700', textTransform: 'uppercase' }}>X</span>
                              <span style={{ fontSize: '11px', color: '#111827', fontWeight: '900', marginTop: '1px' }}>{match.odds1x2.draw}</span>
                            </button>
                          );
                        })()}

                        {/* Away Button */}
                        {(() => {
                          const isSel = isSelected(match.id, '1x2', 'Away');
                          const isDisabled = match.odds1x2.away === '—';
                          return (
                            <button
                              onClick={() => handleSelect(match, '1x2', 'Away', match.odds1x2.away)}
                              disabled={isDisabled}
                              style={{
                                flex: 1,
                                height: '38px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: isSel ? 'var(--odds-btn-active-bg, #fdc615)' : '#f9f8f8',
                                border: isSel ? '1px solid var(--odds-btn-active-bg, #fdc615)' : '1px solid #e6e6e6',
                                borderRadius: '4px',
                                cursor: isDisabled ? 'not-allowed' : 'pointer',
                                opacity: isDisabled ? 0.5 : 1,
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f1f1f1';
                                  e.currentTarget.style.borderColor = '#d1d1d1';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f9f8f8';
                                  e.currentTarget.style.borderColor = '#e6e6e6';
                                }
                              }}
                            >
                              <span style={{ fontSize: '8px', color: 'var(--emw--color-gray-150, #828282)', fontWeight: '700', textTransform: 'uppercase' }}>2</span>
                              <span style={{ fontSize: '11px', color: '#111827', fontWeight: '900', marginTop: '1px' }}>{match.odds1x2.away}</span>
                            </button>
                          );
                        })()}
                      </div>

                      {/* Column 3: Over/Under */}
                      <div style={{
                        display: 'flex',
                        gap: '4px',
                        justifyContent: 'center'
                      }}>
                        {/* Over Button */}
                        {(() => {
                          const outcomeName = `Over ${match.oddsOU.val}`;
                          const isSel = isSelected(match.id, 'OU', outcomeName);
                          const isDisabled = match.oddsOU.over === '—';
                          return (
                            <button
                              onClick={() => handleSelect(match, 'OU', outcomeName, match.oddsOU.over)}
                              disabled={isDisabled}
                              style={{
                                flex: 1,
                                height: '38px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: isSel ? 'var(--odds-btn-active-bg, #fdc615)' : '#f9f8f8',
                                border: isSel ? '1px solid var(--odds-btn-active-bg, #fdc615)' : '1px solid #e6e6e6',
                                borderRadius: '4px',
                                cursor: isDisabled ? 'not-allowed' : 'pointer',
                                opacity: isDisabled ? 0.5 : 1,
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f1f1f1';
                                  e.currentTarget.style.borderColor = '#d1d1d1';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f9f8f8';
                                  e.currentTarget.style.borderColor = '#e6e6e6';
                                }
                              }}
                            >
                              <span style={{ fontSize: '8px', color: 'var(--emw--color-gray-150, #828282)', fontWeight: '700', textTransform: 'uppercase' }}>O {match.oddsOU.val}</span>
                              <span style={{ fontSize: '11px', color: '#111827', fontWeight: '900', marginTop: '1px' }}>{match.oddsOU.over}</span>
                            </button>
                          );
                        })()}

                        {/* Under Button */}
                        {(() => {
                          const outcomeName = `Under ${match.oddsOU.val}`;
                          const isSel = isSelected(match.id, 'OU', outcomeName);
                          const isDisabled = match.oddsOU.under === '—';
                          return (
                            <button
                              onClick={() => handleSelect(match, 'OU', outcomeName, match.oddsOU.under)}
                              disabled={isDisabled}
                              style={{
                                flex: 1,
                                height: '38px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: isSel ? 'var(--odds-btn-active-bg, #fdc615)' : '#f9f8f8',
                                border: isSel ? '1px solid var(--odds-btn-active-bg, #fdc615)' : '1px solid #e6e6e6',
                                borderRadius: '4px',
                                cursor: isDisabled ? 'not-allowed' : 'pointer',
                                opacity: isDisabled ? 0.5 : 1,
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f1f1f1';
                                  e.currentTarget.style.borderColor = '#d1d1d1';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f9f8f8';
                                  e.currentTarget.style.borderColor = '#e6e6e6';
                                }
                              }}
                            >
                              <span style={{ fontSize: '8px', color: 'var(--emw--color-gray-150, #828282)', fontWeight: '700', textTransform: 'uppercase' }}>U {match.oddsOU.val}</span>
                              <span style={{ fontSize: '11px', color: '#111827', fontWeight: '900', marginTop: '1px' }}>{match.oddsOU.under}</span>
                            </button>
                          );
                        })()}
                      </div>

                      {/* Column 4: BTTS */}
                      <div style={{
                        display: 'flex',
                        gap: '4px',
                        justifyContent: 'center'
                      }}>
                        {/* Yes Button */}
                        {(() => {
                          const isSel = isSelected(match.id, 'BTTS', 'Yes');
                          const isDisabled = match.oddsBTTS.yes === '—';
                          return (
                            <button
                              onClick={() => handleSelect(match, 'BTTS', 'Yes', match.oddsBTTS.yes)}
                              disabled={isDisabled}
                              style={{
                                flex: 1,
                                height: '38px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: isSel ? 'var(--odds-btn-active-bg, #fdc615)' : '#f9f8f8',
                                border: isSel ? '1px solid var(--odds-btn-active-bg, #fdc615)' : '1px solid #e6e6e6',
                                borderRadius: '4px',
                                cursor: isDisabled ? 'not-allowed' : 'pointer',
                                opacity: isDisabled ? 0.5 : 1,
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f1f1f1';
                                  e.currentTarget.style.borderColor = '#d1d1d1';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f9f8f8';
                                  e.currentTarget.style.borderColor = '#e6e6e6';
                                }
                              }}
                            >
                              <span style={{ fontSize: '8px', color: 'var(--emw--color-gray-150, #828282)', fontWeight: '700', textTransform: 'uppercase' }}>Yes</span>
                              <span style={{ fontSize: '11px', color: '#111827', fontWeight: '900', marginTop: '1px' }}>{match.oddsBTTS.yes}</span>
                            </button>
                          );
                        })()}

                        {/* No Button */}
                        {(() => {
                          const isSel = isSelected(match.id, 'BTTS', 'No');
                          const isDisabled = match.oddsBTTS.no === '—';
                          return (
                            <button
                              onClick={() => handleSelect(match, 'BTTS', 'No', match.oddsBTTS.no)}
                              disabled={isDisabled}
                              style={{
                                flex: 1,
                                height: '38px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: isSel ? 'var(--odds-btn-active-bg, #fdc615)' : '#f9f8f8',
                                border: isSel ? '1px solid var(--odds-btn-active-bg, #fdc615)' : '1px solid #e6e6e6',
                                borderRadius: '4px',
                                cursor: isDisabled ? 'not-allowed' : 'pointer',
                                opacity: isDisabled ? 0.5 : 1,
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f1f1f1';
                                  e.currentTarget.style.borderColor = '#d1d1d1';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSel && !isDisabled) {
                                  e.currentTarget.style.backgroundColor = '#f9f8f8';
                                  e.currentTarget.style.borderColor = '#e6e6e6';
                                }
                              }}
                            >
                              <span style={{ fontSize: '8px', color: 'var(--emw--color-gray-150, #828282)', fontWeight: '700', textTransform: 'uppercase' }}>No</span>
                              <span style={{ fontSize: '11px', color: '#111827', fontWeight: '900', marginTop: '1px' }}>{match.oddsBTTS.no}</span>
                            </button>
                          );
                        })()}
                      </div>

                      {/* Far Right: extraMarkets count and Chevron */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: '4px',
                        fontSize: '11px',
                        fontWeight: '800',
                        color: 'var(--emw--color-gray-150, #828282)',
                        cursor: 'pointer',
                        paddingRight: '4px'
                      }}>
                        <span>+{match.extraMarkets}</span>
                        <ChevronRight size={14} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
