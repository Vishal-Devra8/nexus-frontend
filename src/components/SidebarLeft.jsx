import React, { useState } from 'react';
import { Search, PlayCircle, Trophy, CalendarDays, ChevronRight, ChevronDown, HelpCircle, FileText, ShieldAlert } from 'lucide-react';

export default function SidebarLeft({
  searchTerm,
  onSearchChange,
  activeLeague,
  onLeagueSelect,
  activeSport,
  onSportSelect,
  onTabSelect
}) {
  const [isAZOpen, setIsAZOpen] = useState(true);

  const popularLeagues = [
    "UEFA Super Cup", "Community Shield", "Premier League", "FA Cup",
    "EFL Cup", "Championship", "Premiership", "LaLiga", "Serie A",
    "Bundesliga", "Ligue 1", "NBA"
  ];

  const allSportsAZ = [
    "Am. Football", "Athletics", "Aussie Rules", "Badminton", "Baseball", "Basketball",
    "Beach Volleyball", "Biathlon", "Boxing", "Chess", "Cricket", "Cycling", "Darts",
    "eSports", "Field Hockey", "Football", "Formula 1", "Futsal", "Gaelic Football",
    "Golf", "Greyhounds", "Handball", "Horse Racing", "Hurling", "Ice Hockey", "MMA",
    "Motor Racing", "Padel", "Pesapallo", "Politics", "Rugby League", "Rugby Union",
    "Sailing", "Ski Jumping", "Snooker", "Specials", "Speedway", "Table Tennis",
    "Tennis", "Volleyball"
  ];

  return (
    <aside className="nexus-sidebar">

      {/* 1. Search Bar */}
      <div style={{ padding: '16px' }}>
        <div className="nexus-search-bar">
          <Search size={16} color="var(--text-muted)" style={{ marginRight: '8px' }} />
          <input
            type="text"
            placeholder="Search matches..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="nexus-search-bar-input"
          />
        </div>
      </div>

      {/* 2. Site Links */}
      <div className="nexus-sidebar-section">
        <h3 className="nexus-sidebar-title">Site Links</h3>
        <div className="nexus-sidebar-list">
          {[
            { icon: PlayCircle, label: 'In-Play' },
            { icon: Trophy, label: 'Results page' },
            { icon: CalendarDays, label: 'Live calendar' }
          ].map((link, i) => (
            <button 
              key={i} 
              className="nexus-sidebar-btn"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                if (link.label === 'In-Play') {
                  onTabSelect('In-Play');
                } else {
                  alert('This feature is coming soon!');
                }
              }}
            >
              <link.icon size={16} color="var(--accent-cyan)" /> {link.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Popular Leagues */}
      <div className="nexus-sidebar-section">
        <h3 className="nexus-sidebar-title">Popular</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {popularLeagues.map((league, i) => {
            const isActive = activeLeague === league;
            return (
              <button
                key={i}
                onClick={() => onLeagueSelect(isActive ? null : league)}
                className={`nexus-sidebar-league-btn ${isActive ? 'active' : ''}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div className="nexus-sidebar-league-icon">
                    <span>⚽</span>
                  </div>
                  {league}
                </div>
                <ChevronRight size={14} opacity={0.5} />
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. A-Z Sports Section */}
      <div className="nexus-sidebar-section">
        <button
          onClick={() => setIsAZOpen(!isAZOpen)}
          className="nexus-sidebar-toggle"
        >
          A-Z Sports {isAZOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>

        {isAZOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {allSportsAZ.map((sport, i) => {
              const isActive = activeSport === sport;
              return (
                <button
                  key={i}
                  onClick={() => onSportSelect(isActive ? 'All' : sport)}
                  className={`nexus-sidebar-league-btn ${isActive ? 'active' : ''}`}
                >
                  {sport}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. Helpful Links / Support */}
      <div className="nexus-sidebar-help-section">
        <h3 style={{ fontSize: '11px', fontWeight: '900', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.5px' }}>Helpful Links</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button className="nexus-sidebar-help-btn">
            <HelpCircle size={14} /> Help & Support
          </button>
          <button className="nexus-sidebar-help-btn">
            <ShieldAlert size={14} /> Responsible Gambling
          </button>
          <button className="nexus-sidebar-help-btn">
            <FileText size={14} /> Terms & Conditions
          </button>
        </div>
      </div>

    </aside>
  );
}