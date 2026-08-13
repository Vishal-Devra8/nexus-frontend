import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Trophy } from 'lucide-react';

// Custom Blue Globe Icon for INT, SOA, ASI, AFR, CAR
const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', flexShrink: 0, fill: 'var(--accent-cyan)' }}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
  </svg>
);

// Custom inline SVGs for sports with missing local assets
const BoxingIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <path d="M12 3c-4.4 0-8 3.6-8 8v4a3 3 0 0 0 3 3h3v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2h2a3 3 0 0 0 3-3v-4c0-4.4-3.6-8-8-8z" />
    <path d="M8 12c.5-1.5 1.5-2 3-2" />
  </svg>
);

const GamepadIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <rect x="2" y="6" width="20" height="12" rx="3" />
    <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" />
  </svg>
);

const FutsalIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: '24px', height: '24px', display: 'block' }}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    <path d="M2 12h20" />
  </svg>
);

const GaelicIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <path d="M6 4v16M18 4v16M6 10h12M9 10v6a3 3 0 0 0 6 0v-6" />
  </svg>
);

const HandballIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <circle cx="18" cy="6" r="2" />
    <path d="M6 12a3 3 0 0 1 3-3h3M4 16a4 4 0 0 1 4-4h6M8 20a5 5 0 0 1 5-5h5" />
  </svg>
);

const HurlingIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <path d="M5 19L17 7M15 5l4 4M4 20c.5-1.5 2-2.5 3.5-2M18 4a2 2 0 1 1 2 2 2 2 0 0 1-2-2Z" />
  </svg>
);

const IceHockeyIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <path d="M6 4v12l4 2h8" />
    <rect x="14" y="6" width="6" height="4" rx="2" />
  </svg>
);

const MmaIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <path d="M12 2l7 3v7l-7 10-7-10V5l7-3z" />
    <path d="M12 6v10" />
  </svg>
);

const PadelIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <circle cx="12" cy="9" r="6" />
    <path d="M12 15v6M10 21h4M9 9h6M12 6v6" />
  </svg>
);

const PesapalloIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <path d="M18 6l-12 12M5 19l2-2" />
    <circle cx="19" cy="3.5" r="1.5" />
  </svg>
);

const RugbyIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <path d="M12 2C6.5 6.5 6.5 17.5 12 22c5.5-4.5 5.5-15.5 0-20z" />
    <path d="M8 12h8M10 9h4M10 15h4" />
  </svg>
);

const SnookerIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <circle cx="8" cy="8" r="3" />
    <circle cx="16" cy="8" r="3" />
    <circle cx="12" cy="15" r="3" />
    <path d="M3 21l6-6" />
  </svg>
);

const TableTennisIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <circle cx="10" cy="10" r="6" />
    <path d="M14 14l5 5M10 10h.01" />
    <circle cx="18" cy="8" r="1.5" />
  </svg>
);

const VolleyballIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', display: 'block' }}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a12 12 0 0 0-6.2 1.8M12 22a12 12 0 0 0 6.2-1.8M2.2 10a12 12 0 0 0 9.8 2M21.8 14a12 12 0 0 0-9.8-2" />
  </svg>
);

const SportIcon = ({ src, alt }) => {
  if (src && typeof src !== 'string') {
    return React.cloneElement(src, { className: 'nexus-sport-tab-icon' });
  }
  const [hasError, setHasError] = useState(false);
  if (hasError) return <Trophy size={24} className="nexus-sport-tab-icon" color="currentColor" strokeWidth={1.5} />;
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      draggable="false"
      className="nexus-sport-tab-icon"
      style={{ width: '24px', height: '24px', display: 'block' }}
    />
  );
};

export default function SportsTabs({
  activeSport,
  onSportSelect,
  activeTimeFilter,
  onTimeFilterSelect,
  activeCountry,
  onCountrySelect
}) {
  const sportsScrollRef = useRef(null);
  const categoryScrollRef = useRef(null);

  const [showSportsLeft, setShowSportsLeft] = useState(false);
  const [showSportsRight, setShowSportsRight] = useState(true);
  const [showCatLeft, setShowCatLeft] = useState(false);
  const [showCatRight, setShowCatRight] = useState(true);

  const [isDraggingSports, setIsDraggingSports] = useState(false);
  const [startXSports, setStartXSports] = useState(0);
  const [scrollLeftSports, setScrollLeftSports] = useState(0);
  const [dragDistSports, setDragDistSports] = useState(0);

  const [isDraggingCat, setIsDraggingCat] = useState(false);
  const [startXCat, setStartXCat] = useState(0);
  const [scrollLeftCat, setScrollLeftCat] = useState(0);
  const [dragDistCat, setDragDistCat] = useState(0);

  const sports = [
    { id: 'Horse Racing', label: 'Horse Racing', icon: '/assets/discipline/2.svg' },
    { id: 'Football', label: 'Football', icon: '/assets/discipline/1.svg' },
    { id: 'Greyhounds', label: 'Greyhounds', icon: '/assets/discipline/14.svg' },
    { id: 'Basketball', label: 'Basketball', icon: '/assets/discipline/3.svg' },
    { id: 'Tennis', label: 'Tennis', icon: '/assets/discipline/5.svg' },
    { id: 'Darts', label: 'Darts', icon: '/assets/discipline/26.svg' },
    { id: 'Cricket', label: 'Cricket', icon: '/assets/discipline/8.svg' },
    { id: 'Golf', label: 'Golf', icon: '/assets/discipline/9.svg' },
    { id: 'American Football', label: 'Am. Football', icon: '/assets/discipline/28.svg' },
    { id: 'Aussie Rules', label: 'Aussie Rules', icon: '/assets/discipline/174.svg' },
    { id: 'Badminton', label: 'Badminton', icon: '/assets/discipline/45.svg' },
    { id: 'Baseball', label: 'Baseball', icon: '/assets/discipline/20.svg' },
    { id: 'Beach Volleyball', label: 'Beach Volley', icon: '/assets/discipline/46.svg' },
    { id: 'Boxing', label: 'Boxing', icon: <BoxingIcon /> },
    { id: 'E-Sports', label: 'eSports', icon: <GamepadIcon /> },
    { id: 'Futsal', label: 'Futsal', icon: <FutsalIcon /> },
    { id: 'Gaelic Football', label: 'Gaelic FB', icon: <GaelicIcon /> },
    { id: 'Handball', label: 'Handball', icon: <HandballIcon /> },
    { id: 'Hurling', label: 'Hurling', icon: <HurlingIcon /> },
    { id: 'Ice Hockey', label: 'Ice Hockey', icon: <IceHockeyIcon /> },
    { id: 'MMA', label: 'MMA', icon: <MmaIcon /> },
    { id: 'Padel', label: 'Padel', icon: <PadelIcon /> },
    { id: 'Pesapallo', label: 'Pesapallo', icon: <PesapalloIcon /> },
    { id: 'Rugby League', label: 'Rugby League', icon: <RugbyIcon /> },
    { id: 'Rugby Union', label: 'Rugby Union', icon: <RugbyIcon /> },
    { id: 'Snooker', label: 'Snooker', icon: <SnookerIcon /> },
    { id: 'Table Tennis', label: 'Table Tennis', icon: <TableTennisIcon /> },
    { id: 'Volleyball', label: 'Volleyball', icon: <VolleyballIcon /> },
    { id: 'Beach Football', label: 'Beach FB', icon: '/assets/discipline/47.svg' }
  ];

  const categories = [
    { id: 'Popular', label: 'Popular' },
    { id: 'All', label: 'All' },
    { id: 'ENG', label: 'ENG', flagImg: 'https://flagcdn.com/gb-eng.svg' },
    { id: 'EUR', label: 'EUR', flagImg: 'https://flagcdn.com/eu.svg' },
    { id: 'INT', label: 'INT', isGlobe: true },
    { id: 'SCO', label: 'SCO', flagImg: 'https://flagcdn.com/gb-sct.svg' },
    { id: 'ESP', label: 'ESP', flagImg: 'https://flagcdn.com/es.svg' },
    { id: 'GER', label: 'GER', flagImg: 'https://flagcdn.com/de.svg' },
    { id: 'ITA', label: 'ITA', flagImg: 'https://flagcdn.com/it.svg' },
    { id: 'FRA', label: 'FRA', flagImg: 'https://flagcdn.com/fr.svg' },
    { id: 'POR', label: 'POR', flagImg: 'https://flagcdn.com/pt.svg' },
    { id: 'TUR', label: 'TUR', flagImg: 'https://flagcdn.com/tr.svg' },
    { id: 'NED', label: 'NED', flagImg: 'https://flagcdn.com/nl.svg' },
    { id: 'BEL', label: 'BEL', flagImg: 'https://flagcdn.com/be.svg' },
    { id: 'ARG', label: 'ARG', flagImg: 'https://flagcdn.com/ar.svg' },
    { id: 'BRA', label: 'BRA', flagImg: 'https://flagcdn.com/br.svg' },
    { id: 'AUT', label: 'AUT', flagImg: 'https://flagcdn.com/at.svg' },
    { id: 'SUI', label: 'SUI', flagImg: 'https://flagcdn.com/ch.svg' },
    { id: 'DEN', label: 'DEN', flagImg: 'https://flagcdn.com/dk.svg' },
    { id: 'NOR', label: 'NOR', flagImg: 'https://flagcdn.com/no.svg' },
    { id: 'SWE', label: 'SWE', flagImg: 'https://flagcdn.com/se.svg' },
    { id: 'CRO', label: 'CRO', flagImg: 'https://flagcdn.com/hr.svg' },
    { id: 'USA', label: 'USA', flagImg: 'https://flagcdn.com/us.svg' },
    { id: 'CZE', label: 'CZE', flagImg: 'https://flagcdn.com/cz.svg' },
    { id: 'POL', label: 'POL', flagImg: 'https://flagcdn.com/pl.svg' },
    { id: 'HUN', label: 'HUN', flagImg: 'https://flagcdn.com/hu.svg' },
    { id: 'IRL', label: 'IRL', flagImg: 'https://flagcdn.com/ie.svg' },
    { id: 'ROU', label: 'ROU', flagImg: 'https://flagcdn.com/ro.svg' },
    { id: 'UKR', label: 'UKR', flagImg: 'https://flagcdn.com/ua.svg' },
    { id: 'SLO', label: 'SLO', flagImg: 'https://flagcdn.com/si.svg' },
    { id: 'SVK', label: 'SVK', flagImg: 'https://flagcdn.com/sk.svg' },
    { id: 'SRB', label: 'SRB', flagImg: 'https://flagcdn.com/rs.svg' },
    { id: 'ISR', label: 'ISR', flagImg: 'https://flagcdn.com/il.svg' },
    { id: 'SOA', label: 'SOA', isGlobe: true },
    { id: 'BLR', label: 'BLR', flagImg: 'https://flagcdn.com/by.svg' },
    { id: 'LAT', label: 'LAT', flagImg: 'https://flagcdn.com/lv.svg' },
    { id: 'COL', label: 'COL', flagImg: 'https://flagcdn.com/co.svg' },
    { id: 'ECU', label: 'ECU', flagImg: 'https://flagcdn.com/ec.svg' },
    { id: 'ISL', label: 'ISL', flagImg: 'https://flagcdn.com/is.svg' },
    { id: 'EST', label: 'EST', flagImg: 'https://flagcdn.com/ee.svg' },
    { id: 'PAR', label: 'PAR', flagImg: 'https://flagcdn.com/py.svg' },
    { id: 'FRO', label: 'FRO', flagImg: 'https://flagcdn.com/fo.svg' },
    { id: 'LTU', label: 'LTU', flagImg: 'https://flagcdn.com/lt.svg' },
    { id: 'KOR', label: 'KOR', flagImg: 'https://flagcdn.com/kr.svg' },
    { id: 'CHN', label: 'CHN', flagImg: 'https://flagcdn.com/cn.svg' },
    { id: 'NZL', label: 'NZL', flagImg: 'https://flagcdn.com/nz.svg' },
    { id: 'FIN', label: 'FIN', flagImg: 'https://flagcdn.com/fi.svg' },
    { id: 'PAN', label: 'PAN', flagImg: 'https://flagcdn.com/pa.svg' },
    { id: 'URU', label: 'URU', flagImg: 'https://flagcdn.com/uy.svg' },
    { id: 'AUS', label: 'AUS', flagImg: 'https://flagcdn.com/au.svg' },
    { id: 'CHI', label: 'CHI', flagImg: 'https://flagcdn.com/cl.svg' },
    { id: 'PER', label: 'PER', flagImg: 'https://flagcdn.com/pe.svg' },
    { id: 'BHU', label: 'BHU', flagImg: 'https://flagcdn.com/bt.svg' },
    { id: 'UZB', label: 'UZB', flagImg: 'https://flagcdn.com/uz.svg' },
    { id: 'KAZ', label: 'KAZ', flagImg: 'https://flagcdn.com/kz.svg' },
    { id: 'IND', label: 'IND', flagImg: 'https://flagcdn.com/in.svg' },
    { id: 'KGZ', label: 'KGZ', flagImg: 'https://flagcdn.com/kg.svg' },
    { id: 'MYA', label: 'MYA', flagImg: 'https://flagcdn.com/mm.svg' },
    { id: 'CRC', label: 'CRC', flagImg: 'https://flagcdn.com/cr.svg' },
    { id: 'BUL', label: 'BUL', flagImg: 'https://flagcdn.com/bg.svg' },
    { id: 'DMA', label: 'DMA', flagImg: 'https://flagcdn.com/dm.svg' },
    { id: 'MEX', label: 'MEX', flagImg: 'https://flagcdn.com/mx.svg' },
    { id: 'ESA', label: 'ESA', flagImg: 'https://flagcdn.com/sv.svg' },
    { id: 'ASI', label: 'ASI', isGlobe: true },
    { id: 'CAN', label: 'CAN', flagImg: 'https://flagcdn.com/ca.svg' },
    { id: 'MAS', label: 'MAS', flagImg: 'https://flagcdn.com/my.svg' },
    { id: 'MAC', label: 'MAC', flagImg: 'https://flagcdn.com/mo.svg' },
    { id: 'AFR', label: 'AFR', isGlobe: true },
    { id: 'NCA', label: 'NCA', flagImg: 'https://flagcdn.com/ni.svg' },
    { id: 'IDN', label: 'IDN', flagImg: 'https://flagcdn.com/id.svg' },
    { id: 'GRE', label: 'GRE', flagImg: 'https://flagcdn.com/gr.svg' },
    { id: 'CAR', label: 'CAR', isGlobe: true },
    { id: 'RSA', label: 'RSA', flagImg: 'https://flagcdn.com/za.svg' },
    { id: 'MNE', label: 'MNE', flagImg: 'https://flagcdn.com/me.svg' },
    { id: 'ARM', label: 'ARM', flagImg: 'https://flagcdn.com/am.svg' }
  ];

  const timeFilters = [
    { id: 'live', label: 'Live', isLive: true },
    { id: '60min', label: '60 Min' },
    { id: '2hr', label: '2 Hrs' },
    { id: 'today', label: 'Today' },
    { id: 'tomorrow', label: 'Tomorrow' },
    { id: '7days', label: 'In 7 Days' },
    { id: 'later', label: 'Later' }
  ];

  const handleSportsScrollCheck = () => {
    if (!sportsScrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sportsScrollRef.current;
    setShowSportsLeft(scrollLeft > 0);
    setShowSportsRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
  };

  const handleCatScrollCheck = () => {
    if (!categoryScrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = categoryScrollRef.current;
    setShowCatLeft(scrollLeft > 0);
    setShowCatRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
  };

  useEffect(() => {
    handleSportsScrollCheck();
    handleCatScrollCheck();
    window.addEventListener('resize', handleSportsScrollCheck);
    window.addEventListener('resize', handleCatScrollCheck);
    return () => {
      window.removeEventListener('resize', handleSportsScrollCheck);
      window.removeEventListener('resize', handleCatScrollCheck);
    };
  }, []);

  const scrollContainer = (ref, direction) => {
    if (ref.current) {
      const amount = direction === 'left' ? -300 : 300;
      ref.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const handleSportsMouseDown = (e) => {
    setIsDraggingSports(true);
    setStartXSports(e.pageX - sportsScrollRef.current.offsetLeft);
    setScrollLeftSports(sportsScrollRef.current.scrollLeft);
    setDragDistSports(0);
  };
  const handleSportsMouseMove = (e) => {
    if (!isDraggingSports) return;
    e.preventDefault();
    const x = e.pageX - sportsScrollRef.current.offsetLeft;
    setDragDistSports(Math.abs(x - startXSports));
    const walk = (x - startXSports) * 2;
    sportsScrollRef.current.scrollLeft = scrollLeftSports - walk;
  };

  const handleCatMouseDown = (e) => {
    setIsDraggingCat(true);
    setStartXCat(e.pageX - categoryScrollRef.current.offsetLeft);
    setScrollLeftCat(categoryScrollRef.current.scrollLeft);
    setDragDistCat(0);
  };
  const handleCatMouseMove = (e) => {
    if (!isDraggingCat) return;
    e.preventDefault();
    const x = e.pageX - categoryScrollRef.current.offsetLeft;
    setDragDistCat(Math.abs(x - startXCat));
    const walk = (x - startXCat) * 2;
    categoryScrollRef.current.scrollLeft = scrollLeftCat - walk;
  };

  const arrowBtnStyle = {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-main)',
    border: '1px solid var(--glass-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    pointerEvents: 'auto'
  };

  return (
    <div className="nexus-sportstabs-container">

      {/* 1. SPORTS ROW */}
      <div className="nexus-sportstabs-row">
        {showSportsLeft && (
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', paddingLeft: '8px', paddingRight: '16px', zIndex: 10, pointerEvents: 'none', background: 'linear-gradient(to right, var(--bg-base) 40%, transparent)' }}>
            <button onClick={() => scrollContainer(sportsScrollRef, 'left')} className="nexus-carousel-btn nexus-carousel-btn-left" style={arrowBtnStyle}><ChevronLeft size={16} /></button>
          </div>
        )}
        <div
          ref={sportsScrollRef}
          onScroll={handleSportsScrollCheck}
          onMouseDown={handleSportsMouseDown}
          onMouseLeave={() => setIsDraggingSports(false)}
          onMouseUp={() => setIsDraggingSports(false)}
          onMouseMove={handleSportsMouseMove}
          className="nexus-sportstabs-scroll"
          style={{ cursor: isDraggingSports ? 'grabbing' : 'grab' }}
        >
          {sports.map((sport) => {
            const isActive = activeSport === sport.id;
            return (
              <button
                key={sport.id}
                onClick={(e) => {
                  if (dragDistSports > 5) { e.preventDefault(); e.stopPropagation(); return; }
                  onSportSelect(sport.id);
                }}
                className={`nexus-sport-tab ${isActive ? 'active' : ''}`}
              >
                <div className="nexus-sport-tab-icon">
                  <SportIcon src={sport.icon} alt={sport.label} />
                </div>
                <span className="nexus-sport-tab-label">{sport.label}</span>
              </button>
            );
          })}
        </div>
        {showSportsRight && (
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', paddingRight: '8px', paddingLeft: '16px', zIndex: 10, pointerEvents: 'none', background: 'linear-gradient(to left, var(--bg-base) 40%, transparent)' }}>
            <button onClick={() => scrollContainer(sportsScrollRef, 'right')} className="nexus-carousel-btn nexus-carousel-btn-right" style={arrowBtnStyle}><ChevronRight size={16} /></button>
          </div>
        )}
      </div>

      {/* 2. COUNTRIES ROW */}
      <div className="nexus-countries-row">
        {showCatLeft && (
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', paddingLeft: '8px', paddingRight: '16px', zIndex: 10, pointerEvents: 'none', background: 'linear-gradient(to right, var(--bg-card) 40%, transparent)' }}>
            <button onClick={() => scrollContainer(categoryScrollRef, 'left')} className="nexus-carousel-btn nexus-carousel-btn-left" style={arrowBtnStyle}><ChevronLeft size={16} /></button>
          </div>
        )}
        <div
          ref={categoryScrollRef}
          onScroll={handleCatScrollCheck}
          onMouseDown={handleCatMouseDown}
          onMouseLeave={() => setIsDraggingCat(false)}
          onMouseUp={() => setIsDraggingCat(false)}
          onMouseMove={handleCatMouseMove}
          className="nexus-countries-scroll"
          style={{ cursor: isDraggingCat ? 'grabbing' : 'grab' }}
        >
          {categories.map((cat) => {
            const isActive = activeCountry === cat.id;
            return (
              <button
                key={cat.id}
                onClick={(e) => {
                  if (dragDistCat > 5) { e.preventDefault(); e.stopPropagation(); return; }
                  onCountrySelect(cat.id);
                }}
                className={`nexus-country-tab ${isActive ? 'active' : ''}`}
              >
                {cat.isGlobe && <GlobeIcon />}
                {cat.flagImg && <img src={cat.flagImg} alt={cat.label} draggable="false" style={{ width: '16px', height: '16px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />}
                {cat.label}
              </button>
            );
          })}
        </div>
        {showCatRight && (
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', paddingRight: '8px', paddingLeft: '16px', zIndex: 10, pointerEvents: 'none', background: 'linear-gradient(to left, var(--bg-card) 40%, transparent)' }}>
            <button onClick={() => scrollContainer(categoryScrollRef, 'right')} className="nexus-carousel-btn nexus-carousel-btn-right" style={arrowBtnStyle}><ChevronRight size={14} /></button>
          </div>
        )}
      </div>

      {/* 3. TIME STRIPS */}
      <div className="nexus-time-strips">
        {timeFilters.map((tf) => {
          const isActive = activeTimeFilter === tf.id;
          return (
            <button
              key={tf.id}
              onClick={() => onTimeFilterSelect(tf.id)}
              className={`nexus-time-tab ${isActive ? 'active' : ''}`}
            >
              {tf.label}
              {tf.isLive && <span className="nexus-live-dot" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}