import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Trophy } from 'lucide-react';

// Custom Blue Globe Icon for INT, SOA, ASI, AFR, CAR
const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', flexShrink: 0, fill: '#1d4ed8' }}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
  </svg>
);

const SportIcon = ({ src, alt }) => {
  const [hasError, setHasError] = useState(false);
  if (hasError) return <Trophy size={24} color="#ffffff" strokeWidth={1.5} />;
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      draggable="false"
      style={{ width: '24px', height: '24px', filter: 'brightness(0) invert(1)', display: 'block' }}
    />
  );
};

export default function SportsTabs({
  activeSport,
  onSportSelect,
  activeTimeFilter,
  onTimeFilterSelect,
  activeCountry, // <--- ADDED PROP
  onCountrySelect // <--- ADDED PROP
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
    { id: 'Boxing', label: 'Boxing', icon: '/assets/discipline/24.svg' },
    { id: 'E-Sports', label: 'eSports', icon: '/assets/discipline/154.svg' },
    { id: 'Futsal', label: 'Futsal', icon: '/assets/discipline/29.svg' },
    { id: 'Gaelic Football', label: 'Gaelic FB', icon: '/assets/discipline/135.svg' },
    { id: 'Handball', label: 'Handball', icon: '/assets/discipline/16.svg' },
    { id: 'Hurling', label: 'Hurling', icon: '/assets/discipline/136.svg' },
    { id: 'Ice Hockey', label: 'Ice Hockey', icon: '/assets/discipline/4.svg' },
    { id: 'MMA', label: 'MMA', icon: '/assets/discipline/117.svg' },
    { id: 'Padel', label: 'Padel', icon: '/assets/discipline/201.svg' },
    { id: 'Pesapallo', label: 'Pesapallo', icon: '/assets/discipline/44.svg' },
    { id: 'Rugby League', label: 'Rugby League', icon: '/assets/discipline/12.svg' },
    { id: 'Rugby Union', label: 'Rugby Union', icon: '/assets/discipline/11.svg' },
    { id: 'Snooker', label: 'Snooker', icon: '/assets/discipline/19.svg' },
    { id: 'Table Tennis', label: 'Table Tennis', icon: '/assets/discipline/30.svg' },
    { id: 'Volleyball', label: 'Volleyball', icon: '/assets/discipline/23.svg' },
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
    width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#FF2925', border: '2px solid #ffffff',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.3)', pointerEvents: 'auto'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', overflow: 'hidden' }}>

      {/* SPORTS */}
      <div style={{ position: 'relative', backgroundColor: '#ffffff', padding: '12px 0 16px 0' }}>
        {showSportsLeft && (
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', paddingLeft: '8px', paddingRight: '8px', zIndex: 10, pointerEvents: 'none' }}>
            <button onClick={() => scrollContainer(sportsScrollRef, 'left')} style={arrowBtnStyle}><ChevronLeft size={16} color="#ffffff" style={{ marginRight: '2px' }} /></button>
          </div>
        )}
        <div
          ref={sportsScrollRef}
          onScroll={handleSportsScrollCheck}
          onMouseDown={handleSportsMouseDown}
          onMouseLeave={() => setIsDraggingSports(false)}
          onMouseUp={() => setIsDraggingSports(false)}
          onMouseMove={handleSportsMouseMove}
          style={{ display: 'flex', gap: '6px', overflowX: 'auto', scrollbarWidth: 'none', msOverflowStyle: 'none', padding: '0 16px', cursor: isDraggingSports ? 'grabbing' : 'grab' }}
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
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', minWidth: '72px', maxWidth: '72px', height: '72px', borderRadius: '6px',
                  backgroundColor: isActive ? 'var(--emw--color-secondary)' : 'var(--emw--color-primary)', border: 'none', flexShrink: 0, transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 4px 8px rgba(255,41,37,0.3)' : '0 2px 4px rgba(0,0,0,0.1)', cursor: 'pointer', transform: isActive ? 'translateY(-2px)' : 'none'
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'var(--emw--color-primary-dark)'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'var(--emw--color-primary)'; }}
              >
                <SportIcon src={sport.icon} alt={sport.label} />
                <span style={{ fontSize: '9px', fontWeight: '700', color: '#ffffff', width: '90%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'center' }}>{sport.label}</span>
              </button>
            );
          })}
        </div>
        {showSportsRight && (
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', paddingRight: '8px', paddingLeft: '8px', zIndex: 10, pointerEvents: 'none' }}>
            <button onClick={() => scrollContainer(sportsScrollRef, 'right')} style={arrowBtnStyle}><ChevronRight size={16} color="#ffffff" style={{ marginLeft: '2px' }} /></button>
          </div>
        )}
      </div>

      {/* COUNTRIES */}
      <div style={{ position: 'relative', backgroundColor: '#EAEAEA', borderTop: '1px solid var(--emw--color-gray-100)', borderBottom: '1px solid var(--emw--color-gray-100)' }}>
        {showCatLeft && (
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', paddingLeft: '8px', paddingRight: '8px', zIndex: 10, pointerEvents: 'none' }}>
            <button onClick={() => scrollContainer(categoryScrollRef, 'left')} style={arrowBtnStyle}><ChevronLeft size={16} color="#ffffff" style={{ marginRight: '2px' }} /></button>
          </div>
        )}
        <div
          ref={categoryScrollRef}
          onScroll={handleCatScrollCheck}
          onMouseDown={handleCatMouseDown}
          onMouseLeave={() => setIsDraggingCat(false)}
          onMouseUp={() => setIsDraggingCat(false)}
          onMouseMove={handleCatMouseMove}
          style={{ display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none', padding: '10px 16px', cursor: isDraggingCat ? 'grabbing' : 'grab' }}
        >
          {categories.map((cat) => {
            const isActive = activeCountry === cat.id; // Using the new prop from App.jsx!
            return (
              <button
                key={cat.id}
                onClick={(e) => {
                  if (dragDistCat > 5) { e.preventDefault(); e.stopPropagation(); return; }
                  onCountrySelect(cat.id); // Passing click back to App.jsx
                }}
                style={{
                  padding: '6px 16px', borderRadius: '20px', backgroundColor: isActive ? 'var(--emw--color-secondary)' : '#ffffff', color: isActive ? '#ffffff' : 'var(--emw--color-primary-dark)',
                  fontSize: '11px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '6px', border: 'none', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', whiteSpace: 'nowrap', flexShrink: 0, transition: 'all 0.2s', cursor: 'pointer'
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'var(--emw--color-gray-100)'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = '#ffffff'; }}
              >
                {cat.isGlobe && <GlobeIcon />}
                {cat.flagImg && <img src={cat.flagImg} alt={cat.label} draggable="false" style={{ width: '16px', height: '16px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0, boxShadow: '0 1px 2px rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.05)' }} />}
                {cat.label}
              </button>
            );
          })}
        </div>
        {showCatRight && (
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', paddingRight: '8px', paddingLeft: '8px', zIndex: 10, pointerEvents: 'none' }}>
            <button onClick={() => scrollContainer(categoryScrollRef, 'right')} style={arrowBtnStyle}><ChevronRight size={14} color="#ffffff" style={{ marginLeft: '1px' }} /></button>
          </div>
        )}
      </div>

      {/* TIME STRIPS */}
      <div style={{ display: 'flex', gap: '24px', backgroundColor: 'var(--emw--color-primary)', padding: '0 20px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {timeFilters.map((tf) => {
          const isActive = activeTimeFilter === tf.id;
          return (
            <button
              key={tf.id}
              onClick={() => onTimeFilterSelect(tf.id)}
              style={{
                padding: '14px 0', backgroundColor: 'transparent', color: '#ffffff', fontSize: '11px', fontWeight: isActive ? '900' : '500',
                borderBottom: isActive ? '3px solid var(--emw--color-secondary)' : '3px solid transparent', opacity: isActive ? 1 : 0.7,
                whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px', transition: 'all 0.2s', flexShrink: 0, cursor: 'pointer', borderTop: 'none', borderLeft: 'none', borderRight: 'none'
              }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.opacity = '1'; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.opacity = '0.7'; }}
            >
              {tf.label}
              {tf.isLive && <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--emw--color-secondary)', borderRadius: '50%', display: 'inline-block' }} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}