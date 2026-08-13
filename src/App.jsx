import React, { useState, useEffect } from 'react';
import axios from 'axios';
axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import { mockMatches } from './data/mockMatches';
import Header from './components/Header';
import SidebarLeft from './components/SidebarLeft';
import Banners from './components/Banners';
import SportsTabs from './components/SportsTabs';
import MatchesList from './components/MatchesList';
import Betslip from './components/Betslip';
import Footer from './components/Footer';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Join from './pages/Join';
import ForgotPassword from './pages/ForgotPassword';
import RGModal from './components/RGModal';
import InPlay from './pages/InPlay';
import Casino from './pages/Casino';
import LiveCasino from './pages/LiveCasino';
import Virtuals from './pages/Virtuals';
import Tournaments from './pages/Tournaments';
import Promotions from './pages/Promotions';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [isAppLoading, setIsAppLoading] = useState(true);

  // Match and Filter State
  const [matches, setMatches] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeLeague, setActiveLeague] = useState(null);
  const [activeSport, setActiveSport] = useState('Football');
  const [activeTimeFilter, setActiveTimeFilter] = useState('today');
  const [activeMainTab, setActiveMainTab] = useState('Sports');

  // NEW: Added state for the country filter
  const [activeCountry, setActiveCountry] = useState('All');

  const [selections, setSelections] = useState([]);
  const [userBets, setUserBets] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();
  const hideHeaderPaths = ['/login', '/join', '/forgot-password'];
  const shouldShowHeader = !hideHeaderPaths.includes(location.pathname);
  const [isRGModalOpen, setIsRGModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBetslipMobileOpen, setIsBetslipMobileOpen] = useState(false);

  useEffect(() => {
    if (token) {
      axios.get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('token');
          setToken(null);
        })
        .finally(() => {
          setTimeout(() => setIsAppLoading(false), 1200);
        });
    } else {
      setTimeout(() => setIsAppLoading(false), 1200);
    }
  }, [token]);

  // CRASH FIX: Properly mapping Horse Racing to avoid undefined errors
  const mapMockMatch = (m) => {
    let commenceTime = new Date(m.time);

    const mapped = {
      _id: m.id,
      sport: m.sport,
      league: m.league,
      country: m.country || 'INT',
      homeTeam: m.homeTeam,
      awayTeam: m.awayTeam,
      commenceTime: commenceTime,
      status: m.status || 'Upcoming',
      liveScore: m.liveScore || null,
      // CRUCIAL FIX: Always attach markets to prevent React from crashing!
      markets: {
        odds1x2: {
          home: m.odds?.home || '1.00',
          draw: m.odds?.draw || '1.00',
          away: m.odds?.away || '1.00'
        },
        overUnder25: { over: '1.90', under: '1.90' },
        btts: { yes: '1.85', no: '1.85' }
      }
    };



    return mapped;
  };

  // CLIENT-SIDE FILTERING LOGIC
  useEffect(() => {
    let filtered = mockMatches.map(mapMockMatch);

    // 1. COUNTRY FILTER
    if (activeCountry && activeCountry !== 'All' && activeCountry !== 'Popular') {
      const targetCountry = activeCountry.toUpperCase().replace(/[^A-Z]/g, '');
      filtered = filtered.filter(m => m.country && m.country.toUpperCase() === targetCountry);
    }
    // 2. LEAGUE FILTER 
    else if (activeLeague && activeLeague !== 'All') {
      const targetLeague = activeLeague.toLowerCase().replace(/[^a-z0-9]/g, '');
      filtered = filtered.filter(m => m.league && m.league.toLowerCase().replace(/[^a-z0-9]/g, '').includes(targetLeague));
    }
    // 3. SPORT FILTER 
    else if (activeSport && activeSport !== 'All' && activeSport !== 'Popular') {
      const targetSport = activeSport.toLowerCase().replace(/[^a-z0-9]/g, '');
      filtered = filtered.filter(m => {
        if (!m.sport) return false;
        const dbSport = m.sport.toLowerCase().replace(/[^a-z0-9]/g, '');
        return dbSport === targetSport || dbSport.includes(targetSport) || targetSport.includes(dbSport);
      });
    }

    // 4. SEARCH FILTER
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(m =>
        (m.homeTeam && m.homeTeam.toLowerCase().includes(term)) ||
        (m.awayTeam && m.awayTeam.toLowerCase().includes(term)) ||
        (m.league && m.league.toLowerCase().includes(term))
      );
    }

    // 5. TIME FILTER (Case-insensitive fix for 'today' vs 'Today')
    if (activeTimeFilter && activeTimeFilter.toLowerCase() !== 'all') {
      const now = new Date();
      const currentFilter = activeTimeFilter.toLowerCase();

      const startOfDay = new Date(now); startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(now); endOfDay.setHours(23, 59, 59, 999);

      const startOfTomorrow = new Date(now); startOfTomorrow.setDate(now.getDate() + 1); startOfTomorrow.setHours(0, 0, 0, 0);
      const endOfTomorrow = new Date(now); endOfTomorrow.setDate(now.getDate() + 1); endOfTomorrow.setHours(23, 59, 59, 999);

      const sevenDaysLater = new Date(now); sevenDaysLater.setDate(now.getDate() + 7); sevenDaysLater.setHours(23, 59, 59, 999);

      if (currentFilter === 'live') {
        filtered = filtered.filter(m => m.status === 'Live' || m.commenceTime <= now);
      } else if (currentFilter === '60 min') {
        const sixtyMin = new Date(now.getTime() + 60 * 60 * 1000);
        filtered = filtered.filter(m => m.commenceTime > now && m.commenceTime <= sixtyMin);
      } else if (currentFilter === '2 hrs') {
        const twoHrs = new Date(now.getTime() + 2 * 60 * 60 * 1000);
        filtered = filtered.filter(m => m.commenceTime > now && m.commenceTime <= twoHrs);
      } else if (currentFilter === 'today') {
        filtered = filtered.filter(m => m.commenceTime >= startOfDay && m.commenceTime <= endOfDay);
      } else if (currentFilter === 'tomorrow') {
        filtered = filtered.filter(m => m.commenceTime >= startOfTomorrow && m.commenceTime <= endOfTomorrow);
      } else if (currentFilter === 'in 7 days') {
        filtered = filtered.filter(m => m.commenceTime >= startOfDay && m.commenceTime <= sevenDaysLater);
      } else if (currentFilter === 'later') {
        filtered = filtered.filter(m => m.commenceTime > sevenDaysLater);
      }
    }

    filtered.sort((a, b) => a.commenceTime - b.commenceTime);
    setMatches(filtered);

  }, [activeSport, activeTimeFilter, searchTerm, activeLeague, activeCountry]);

  // Handle Bets and specific UI rendering logic...
  useEffect(() => {
    if (user && token) {
      axios.get('/api/bets', { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => setUserBets(res.data))
        .catch((err) => console.error('Error fetching user bets', err));
    } else {
      setUserBets([]);
    }
  }, [user, token]);

  const handleAuthSuccess = (data) => {
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
  };

  const handleTabSelect = (tab) => {
    if (tab && tab.toLowerCase() === 'e-sports') {
      alert('E-Sports features are coming soon!');
      if (activeMainTab !== 'Sports') {
        setActiveMainTab('Sports');
      }
      return;
    }

    if (activeMainTab === tab) {
      navigate('/');
      const centerArea = document.querySelector('.center-area');
      if (centerArea) {
        centerArea.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    setIsAppLoading(true);
    setTimeout(() => {
      setActiveMainTab(tab);
      navigate('/');
      const centerArea = document.querySelector('.center-area');
      if (centerArea) {
        centerArea.scrollTo({ top: 0 });
      }
      setIsAppLoading(false);
    }, 500);
  };

  const handleLogout = () => {
    setIsAppLoading(true);
    setTimeout(() => {
      setToken(null);
      setUser(null);
      localStorage.removeItem('token');
      navigate('/');
      const centerArea = document.querySelector('.center-area');
      if (centerArea) {
        centerArea.scrollTo({ top: 0 });
      }
      setIsAppLoading(false);
    }, 500);
  };

  const esportsMatches = [
    {
      _id: 'esport1', sport: 'E-Sports', league: 'CS:GO Major', homeTeam: 'NaVi', awayTeam: 'G2', commenceTime: new Date(), status: 'Live',
      liveScore: { home: 12, away: 10 }, markets: { odds1x2: { home: '1.66', draw: '21.00', away: '2.20' }, overUnder25: { over: '1.80', under: '1.90' }, btts: { yes: '2.00', no: '2.00' } }
    }
  ];

  const displayMatches = activeMainTab === 'E-Sports'
    ? esportsMatches
    : (activeMainTab === 'In-Play'
      ? matches.map((m, idx) => ({ ...m, status: 'Live', liveScore: m.liveScore || { home: idx % 3, away: idx % 2 } }))
      : matches);

  const handleOddsSelect = (match, marketType, selectionName, odds) => {
    setSelections((prev) => {
      const existingIdx = prev.findIndex((sel) => sel.matchId === match._id && sel.marketType === marketType);
      if (existingIdx > -1) {
        if (prev[existingIdx].selectionName === selectionName) {
          return prev.filter((_, idx) => idx !== existingIdx);
        }
        const updated = [...prev];
        updated[existingIdx] = { matchId: match._id, sport: match.sport, homeTeam: match.homeTeam, awayTeam: match.awayTeam, marketType, selectionName, odds };
        return updated;
      } else {
        return [...prev, { matchId: match._id, sport: match.sport, homeTeam: match.homeTeam, awayTeam: match.awayTeam, marketType, selectionName, odds }];
      }
    });
  };

  const handleSelectionRemove = (matchId, marketType) => {
    setSelections((prev) => prev.filter((sel) => !(sel.matchId === matchId && sel.marketType === marketType)));
  };

  const handlePlaceBet = async (stake) => {
    if (!token) return;
    try {
      const res = await axios.post('/api/bets', { selections, stake }, { headers: { Authorization: `Bearer ${token}` } });
      setUser((prev) => ({ ...prev, balance: res.data.balance }));
      const betsRes = await axios.get('/api/bets', { headers: { Authorization: `Bearer ${token}` } });
      setUserBets(betsRes.data);
      setSelections([]);
      setIsBetslipMobileOpen(false);
      return res.data;
    } catch (err) { throw err; }
  };





  return (
    <div className="app-container">
      {isAppLoading && <LoadingScreen />}
      {shouldShowHeader && (
        <Header
          user={user}
          onLoginClick={() => navigate('/login')}
          onRegisterClick={() => navigate('/join')}
          onLogout={handleLogout}
          activeMainTab={activeMainTab}
          onMainTabSelect={handleTabSelect}
          onMenuClick={() => setIsMobileMenuOpen(prev => !prev)}
        />
      )}

      {/* Mobile Drawer (visible on mobile only) */}
      <div className={`nexus-mobile-drawer-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
        <div className="nexus-mobile-drawer-content" onClick={(e) => e.stopPropagation()}>
          <div className="nexus-mobile-drawer-header">
            <span className="nexus-mobile-drawer-title">Menu</span>
            <button className="nexus-mobile-drawer-close" onClick={() => setIsMobileMenuOpen(false)}>&times;</button>
          </div>
          <SidebarLeft
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            activeLeague={activeLeague}
            onLeagueSelect={(league) => {
              setActiveLeague(league);
              setActiveCountry('All');
              if (league) setActiveSport(league === 'NBA' ? 'Basketball' : 'Football');
              handleTabSelect('Sports');
              setIsMobileMenuOpen(false);
            }}
            activeSport={activeSport}
            onSportSelect={(sport) => {
              setActiveSport(sport);
              setIsMobileMenuOpen(false);
            }}
            onTabSelect={(tab) => {
              handleTabSelect(tab);
              setIsMobileMenuOpen(false);
            }}
          />
        </div>
      </div>

      <Routes>
        <Route path="/login" element={
          <Login onAuthSuccess={handleAuthSuccess} setIsAppLoading={setIsAppLoading} />
        } />
        <Route path="/join" element={
          <Join setIsAppLoading={setIsAppLoading} />
        } />
        <Route path="/forgot-password" element={
          <ForgotPassword />
        } />
        <Route path="/*" element={
          <main className="main-content">
            {activeMainTab === 'Sports' && (
              <SidebarLeft
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                activeLeague={activeLeague}
                onLeagueSelect={(league) => {
                  setActiveLeague(league);
                  setActiveCountry('All');
                  if (league) setActiveSport(league === 'NBA' ? 'Basketball' : 'Football');
                  handleTabSelect('Sports');
                }}
                activeSport={activeSport}
                onSportSelect={setActiveSport}
                activeMainTab={activeMainTab}
                onMainTabSelect={handleTabSelect}
                onTabSelect={handleTabSelect}
              />
            )}

            <section className="center-area">
              {(activeMainTab === 'Sports' || activeMainTab === 'E-Sports') && (
                <>
                  <Banners onRGClick={() => {
                    if (!token) { navigate('/login'); }
                    else { setIsRGModalOpen(true); }
                  }} />

                  <SportsTabs
                    activeSport={activeSport}
                    onSportSelect={(sport) => {
                      setActiveSport(sport);
                      setActiveLeague(null);
                      setActiveCountry('All');
                    }}
                    activeTimeFilter={activeTimeFilter}
                    onTimeFilterSelect={setActiveTimeFilter}
                    activeCountry={activeCountry}
                    onCountrySelect={(country) => {
                      setActiveCountry(country);
                      setActiveLeague(null);
                    }}
                  />

                  <MatchesList
                    matches={displayMatches.slice(0, 6)}
                    selections={selections}
                    onOddsSelect={handleOddsSelect}
                  />
                </>
              )}

              {activeMainTab === 'In-Play' && <InPlay selections={selections} onOddsSelect={handleOddsSelect} />}
              {activeMainTab === 'Casino' && <Casino />}
              {activeMainTab === 'Live Casino' && <LiveCasino />}
              {activeMainTab === 'Virtuals' && <Virtuals />}
              {activeMainTab === 'Tournaments' && <Tournaments />}
              {activeMainTab === 'Promotions' && <Promotions />}

              <Footer onRGClick={() => {
                if (!token) { navigate('/login'); }
                else { setIsRGModalOpen(true); }
              }} />
            </section>

            {(activeMainTab === 'Sports' || activeMainTab === 'In-Play') && (
              <Betslip
                selections={selections}
                onSelectionRemove={handleSelectionRemove}
                onPlaceBet={handlePlaceBet}
                user={user}
                userBets={userBets}
                onLoginPrompt={() => navigate('/login')}
                isMobileOpen={isBetslipMobileOpen}
                onCloseMobile={() => setIsBetslipMobileOpen(false)}
              />
            )}
          </main>
        } />
      </Routes>

      <RGModal
        isOpen={isRGModalOpen}
        onClose={() => setIsRGModalOpen(false)}
        user={user}
        token={token}
        onUpdateSuccess={(updatedUser) => setUser((prev) => ({ ...prev, ...updatedUser }))}
      />

      {/* Floating Betslip FAB (Mobile Only) */}
      {(activeMainTab === 'Sports' || activeMainTab === 'In-Play') && (
        <button 
          className="nexus-mobile-betslip-fab"
          onClick={() => setIsBetslipMobileOpen(true)}
          aria-label="Open betslip"
        >
          <span>Betslip</span>
          {selections.length > 0 && (
            <span className="fab-counter">{selections.length}</span>
          )}
        </button>
      )}

      {/* Mobile Betslip Backdrop */}
      {isBetslipMobileOpen && (
        <div 
          className="nexus-betslip-backdrop"
          onClick={() => setIsBetslipMobileOpen(false)}
        />
      )}
    </div>
  );
}