import React, { useState } from 'react';
import { ChevronRight, HelpCircle } from 'lucide-react';

// Exact BetTOM / EveryMatrix Vector Football Icon from Inspect Code
const SoccerIcon = () => (
  <svg
    viewBox="12.98 13 100 100"
    style={{
      width: '12px',
      height: '12px',
      position: 'absolute',
      left: 0,
      zIndex: 2,
      flexShrink: 0,
      fill: '#031A9A'
    }}
  >
    <path d="M104.13 34.6A50 50 0 1063.05 113a50 50 0 0041.07-78.4zM21.29 58.78l6.36 2.58L35.41 76l-2.73 11h-4.06a42.19 42.19 0 01-7.33-28.22zm7.11-.93l-6.59-2.67A42 42 0 0135 31.83l6.53.84-1.6 11.81zm29.63-3l15.32-5.47a72.75 72.75 0 0112.47 9.88L83 76.1c-2.88 2.18-10.89 5.33-14.84 6.76L55.32 72.49zm-14.5-10.58l1.59-12.19c4.62-3.5 13.24-5.25 15.55-5.67l11.93 6.66-.73 13-15.26 5.5zm31.32-14l-12.17-6.79-.18-2.41h.56a42 42 0 0126.5 9.5l-1 1.46a42.77 42.77 0 00-13.71-1.76zM38.73 77.35l14.19-2.26L65.8 85.55 63.21 97.1l-13 2A70.61 70.61 0 0136 88.35zm12.61 25.11l13.2-2A41.11 41.11 0 0076.28 102h2.07a42 42 0 01-27.16 1.25zM83 99.83C89.77 94.1 92.7 89 93.56 87.22L99 84.41a41.73 41.73 0 01-16 15.42zm9.65-16.12l-6.18-7.19 2.89-17c3-2.74 6.71-6.07 8.42-7.59l6.46 3.6a41.75 41.75 0 01-2.52 23.51zM91.34 34.2l.88-1.26a41.86 41.86 0 0110.89 17.93l-4-2.26c-1.28-3.9-5.97-11.55-7.77-14.41z" />
  </svg>
);

// Custom Basketball Icon for NBA
const BasketballIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" style={{ position: 'absolute', left: 0, zIndex: 2, flexShrink: 0 }}>
    <circle cx="12" cy="12" r="11" fill="#ffffff" stroke="#031A9A" strokeWidth="1.5" />
    <line x1="1" y1="12" x2="23" y2="12" stroke="#031A9A" strokeWidth="1.5" />
    <line x1="12" y1="1" x2="12" y2="23" stroke="#031A9A" strokeWidth="1.5" />
    <path d="M 5,2 A 12,12 0 0,1 5,22" fill="none" stroke="#031A9A" strokeWidth="1.5" />
    <path d="M 19,2 A 12,12 0 0,1 19,22" fill="none" stroke="#031A9A" strokeWidth="1.5" />
  </svg>
);

export default function SidebarLeft({
  searchTerm,
  onSearchChange,
  activeLeague,
  onLeagueSelect,
  activeSport,
  onSportSelect,
  activeMainTab,
  onMainTabSelect
}) {
  const [azExpanded, setAzExpanded] = useState(true);

  const siteLinks = [
    { label: 'In-Play', icon: '/assets/general/play-circle.svg' },
    { label: 'Results page', icon: '/assets/general/rank.svg' },
    { label: 'Live calendar', icon: '/assets/general/calendar.svg' },
  ];

  const popularLeagues = [
    { id: 'UEFA Super Cup', name: 'UEFA Super Cup', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/67.webp' },
    { id: 'Community Shield', name: 'Community Shield', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/77.webp' },
    { id: 'Premier League', name: 'Premier League', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/77.webp' },
    { id: 'FA Cup', name: 'FA Cup', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/77.webp' },
    { id: 'EFL Cup', name: 'EFL Cup', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/77.webp' },
    { id: 'Championship', name: 'Championship', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/77.webp' },
    { id: 'Premiership', name: 'Premiership', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/78.webp' },
    { id: 'LaLiga', name: 'LaLiga', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/65.webp' },
    { id: 'Serie A', name: 'Serie A', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/111.webp' },
    { id: 'Bundesliga', name: 'Bundesliga', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/54.webp' },
    { id: 'Ligue 1', name: 'Ligue 1', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/73.webp' },
    { id: 'NBA', name: 'NBA', flag: 'https://static.glastcoper.com/omfe-widgets/p/assets/1.10.396/bettom/icons/flag/229.webp', isBasketball: true },
  ];

  const topSports = [
    { id: 'Football', name: 'Football', icon: '/assets/discipline/1.svg' },
    { id: 'Horse Racing', name: 'Horse Racing', icon: '/assets/discipline/2.svg' },
    { id: 'Greyhound', name: 'Greyhounds', icon: '/assets/discipline/14.svg' },
    { id: 'Tennis', name: 'Tennis', icon: '/assets/discipline/5.svg' },
    { id: 'Basketball', name: 'Basketball', icon: '/assets/discipline/3.svg' },
    { id: 'Darts', name: 'Darts', icon: '/assets/discipline/26.svg' },
  ];

  const azSports = [
    { id: 'Cricket', name: 'Cricket' },
    { id: 'Golf', name: 'Golf' },
    { id: 'American Football', name: 'Am. Football' },
    { id: 'Athletics', name: 'Athletics' },
    { id: 'Aussie Rules', name: 'Aussie Rules' },
    { id: 'Badminton', name: 'Badminton' },
    { id: 'Baseball', name: 'Baseball' },
    { id: 'Beach Volleyball', name: 'Beach Volleyball' },
    { id: 'Biathlon', name: 'Biathlon' },
    { id: 'Boxing', name: 'Boxing' },
    { id: 'Chess', name: 'Chess' },
    { id: 'Cycling', name: 'Cycling' },
    { id: 'E-Sports', name: 'eSports' },
    { id: 'Field Hockey', name: 'Field Hockey' },
    { id: 'Formula 1', name: 'Formula 1' },
    { id: 'Futsal', name: 'Futsal' },
    { id: 'Gaelic Football', name: 'Gaelic Football' },
    { id: 'Handball', name: 'Handball' },
    { id: 'Hurling', name: 'Hurling' },
    { id: 'Ice Hockey', name: 'Ice Hockey' },
    { id: 'MMA', name: 'MMA' },
    { id: 'Motor Racing', name: 'Motor Racing' },
    { id: 'Padel', name: 'Padel' },
    { id: 'Pesapallo', name: 'Pesapallo' },
    { id: 'Politics', name: 'Politics' },
    { id: 'Rugby League', name: 'Rugby League' },
    { id: 'Rugby Union', name: 'Rugby Union' },
    { id: 'Sailing', name: 'Sailing' },
    { id: 'Ski Jumping', name: 'Ski Jumping' },
    { id: 'Snooker', name: 'Snooker' },
    { id: 'Specials', name: 'Specials' },
    { id: 'Speedway', name: 'Speedway' },
    { id: 'Table Tennis', name: 'Table Tennis' },
    { id: 'Volleyball', name: 'Volleyball' },
  ];

  const helpSupport = [
    { label: 'Betting Rules', value: 'rules' },
    { label: 'Cashout', value: 'cashout' },
    { label: 'Bet Builder Rules', value: 'betbuilder' },
  ];

  const handleSiteLinkClick = (label) => {
    if (label === 'In-Play') onMainTabSelect('In-Play');
    else if (label === 'Results page') onMainTabSelect('Tournaments');
    else if (label === 'Live calendar') onMainTabSelect('Virtuals');
    else onMainTabSelect('Sports');
  };

  const handleSportClick = (sportId) => {
    if (sportId === 'E-Sports') {
      onMainTabSelect('E-Sports');
    } else {
      onSportSelect(sportId);
      onLeagueSelect(null);
      onMainTabSelect('Sports');
    }
  };

  const handleHelpClick = (val) => {
    if (val === 'rules') alert('Betting Rules: Access general sports and horse racing rules.');
    else if (val === 'cashout') alert('Cashout: Available on selected single and accumulator bet slips.');
    else alert('Bet Builder Rules: Combine up to 6 selections from the same event.');
  };

  const filterBlue = 'brightness(0) saturate(100%) invert(12%) sepia(98%) saturate(3504%) hue-rotate(231deg) brightness(81%) contrast(116%)';

  return (
    <aside className="left-sidebar" style={{ backgroundColor: '#F2F2F2', padding: '12px', boxSizing: 'border-box' }}>
      {/* Search Input Box */}
      <div style={{
        position: 'relative',
        backgroundColor: '#ffffff',
        borderRadius: '4px',
        padding: '6px 12px',
        display: 'flex',
        alignItems: 'center',
        border: '1px solid var(--emw--color-gray-100)',
        marginBottom: '16px'
      }}>
        <img
          src="/assets/general/search.svg"
          alt="Search"
          style={{ width: '12px', height: '12px', marginRight: '8px', opacity: 0.6 }}
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            onSearchChange(e.target.value);
            if (activeMainTab !== 'Sports') {
              onMainTabSelect('Sports');
            }
          }}
          placeholder="Search"
          style={{
            border: 'none',
            outline: 'none',
            fontSize: '11px',
            color: 'var(--emw--color-gray-400)',
            width: '100%',
            backgroundColor: 'transparent',
            padding: 0
          }}
        />
      </div>

      {/* Section: SITE LINKS */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '10px',
          fontWeight: '900',
          color: '#031A9A',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          padding: '0 4px',
          marginBottom: '8px'
        }}>
          <img src="/assets/general/link.svg" alt="Links" style={{ width: '12px', height: '12px', filter: filterBlue }} />
          SITE LINKS
        </h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {siteLinks.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => handleSiteLinkClick(item.label)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 8px',
                  borderRadius: '4px',
                  backgroundColor: 'transparent',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(3, 26, 154, 0.05)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <img src={item.icon} alt={item.label} style={{ width: '14px', height: '14px', filter: filterBlue }} />
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#031A9A' }}>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Section: POPULAR */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{
          fontSize: '10px',
          fontWeight: '900',
          color: '#031A9A',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          padding: '0 4px',
          marginBottom: '8px'
        }}>
          POPULAR
        </h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {popularLeagues.map((league) => (
            <li key={league.id}>
              <button
                onClick={() => {
                  onLeagueSelect(activeLeague === league.id ? null : league.id);
                  onMainTabSelect('Sports');
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '6px 8px',
                  borderRadius: '4px',
                  backgroundColor: activeLeague === league.id ? 'rgba(3, 26, 154, 0.08)' : 'transparent',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  if (activeLeague !== league.id) e.currentTarget.style.backgroundColor = 'rgba(3, 26, 154, 0.05)';
                }}
                onMouseLeave={(e) => {
                  if (activeLeague !== league.id) e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', overflow: 'hidden' }}>
                  {/* Soccer ball / Basketball overlayed with country flag */}
                  <div style={{ display: 'flex', alignItems: 'center', position: 'relative', width: '24px', height: '14px', flexShrink: 0 }}>
                    {league.isBasketball ? <BasketballIcon /> : <SoccerIcon />}
                    <span
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        border: '1px solid var(--emw--color-gray-100)',
                        position: 'absolute',
                        left: '8px',
                        zIndex: 1,
                        backgroundImage: `url("${league.flag}")`
                      }}
                    />
                  </div>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: activeLeague === league.id ? '800' : '700',
                    color: '#031A9A',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {league.name}
                  </span>
                </div>
                <ChevronRight size={12} style={{ color: '#031A9A', opacity: 0.6, flexShrink: 0 }} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Section: TOP SPORTS */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{
          fontSize: '10px',
          fontWeight: '900',
          color: '#031A9A',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          padding: '0 4px',
          marginBottom: '8px'
        }}>
          TOP SPORTS
        </h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {topSports.map((sport) => (
            <li key={sport.id}>
              <button
                onClick={() => handleSportClick(sport.id)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 8px',
                  borderRadius: '4px',
                  backgroundColor: activeSport === sport.id ? 'rgba(3, 26, 154, 0.08)' : 'transparent',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  if (activeSport !== sport.id) e.currentTarget.style.backgroundColor = 'rgba(3, 26, 154, 0.05)';
                }}
                onMouseLeave={(e) => {
                  if (activeSport !== sport.id) e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <img src={sport.icon} alt={sport.name} style={{ width: '14px', height: '14px', filter: filterBlue }} />
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#031A9A' }}>{sport.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Section: A-Z SPORTS */}
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setAzExpanded(!azExpanded)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'none',
            border: 'none',
            padding: '0 4px',
            marginBottom: '8px',
            cursor: 'pointer'
          }}
        >
          <span style={{ fontSize: '10px', fontWeight: '900', color: '#031A9A', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            A-Z sports
          </span>
          <ChevronRight size={12} style={{ color: '#031A9A', transition: 'transform 0.2s', transform: azExpanded ? 'rotate(90deg)' : 'none' }} />
        </button>
        {azExpanded && (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {azSports.map((sport) => (
              <li key={sport.id}>
                <button
                  onClick={() => handleSportClick(sport.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    backgroundColor: activeSport === sport.id ? 'rgba(3, 26, 154, 0.08)' : 'transparent',
                    transition: 'background-color 0.2s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    if (activeSport !== sport.id) e.currentTarget.style.backgroundColor = 'rgba(3, 26, 154, 0.05)';
                  }}
                  onMouseLeave={(e) => {
                    if (activeSport !== sport.id) e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <span style={{
                    fontSize: '11px',
                    fontWeight: activeSport === sport.id ? '700' : '500',
                    color: activeSport === sport.id ? '#031A9A' : 'var(--emw--color-gray-400)'
                  }}>
                    {sport.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Section: HELP & SUPPORT */}
      <div style={{ borderTop: '1px solid var(--emw--color-gray-100)', paddingTop: '12px' }}>
        <h3 style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '10px',
          fontWeight: '900',
          color: '#031A9A',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          padding: '0 4px',
          marginBottom: '8px'
        }}>
          <HelpCircle size={12} style={{ color: '#031A9A' }} />
          Help & Support
        </h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {helpSupport.map((h) => (
            <li key={h.label}>
              <button
                onClick={() => handleHelpClick(h.value)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  backgroundColor: 'transparent',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(3, 26, 154, 0.05)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <span style={{ fontSize: '11px', fontWeight: '500', color: 'var(--emw--color-gray-400)' }}>
                  {h.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}