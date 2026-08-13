import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const sports = [
  { id: 'Football', label: 'Football', count: 20, icon: '/assets/discipline/1.svg' },
  { id: 'Basketball', label: 'Basketball', count: 3, icon: '/assets/discipline/3.svg' },
  { id: 'Tennis', label: 'Tennis', count: 1, icon: '/assets/discipline/5.svg' },
  { id: 'Cricket', label: 'Cricket', count: 2, icon: '/assets/discipline/8.svg' },
  { id: 'Golf', label: 'Golf', count: 1, icon: '/assets/discipline/9.svg' },
  { id: 'Aussie Rules', label: 'Aussie Rules', count: 2, icon: '/assets/discipline/174.svg' },
  { id: 'Badminton', label: 'Badminton', count: 1, icon: '/assets/discipline/45.svg' },
  { id: 'Baseball', label: 'Baseball', count: 4, icon: '/assets/discipline/20.svg' },
  { id: 'eSports', label: 'ESPORTS', count: 23, icon: '/assets/discipline/154.svg' },
  { id: 'Table Tennis', label: 'Table Tennis', count: 12, icon: '/assets/discipline/26.svg' },
  { id: 'Volleyball', label: 'Volleyball', count: 1, icon: '/assets/discipline/46.svg' }
];

export default function LiveSportsTabs({ activeSport, onSportSelect }) {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth, scrollWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, []);

  const scrollLeftFn = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRightFn = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  const arrowBtnStyle = {
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-main)',
    border: '1px solid var(--glass-border)',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    pointerEvents: 'auto'
  };

  return (
    <div className="nexus-live-sports-wrapper">
      {/* Left Scroll Arrow */}
      {showLeftArrow && (
        <button
          onClick={scrollLeftFn}
          aria-label="Scroll left"
          className="nexus-carousel-btn nexus-live-sports-arrow left"
          style={arrowBtnStyle}
        >
          <ChevronLeft color="var(--text-main)" size={16} strokeWidth={3} />
        </button>
      )}

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="nexus-live-sports-scroll"
      >
        {sports.map((sport) => {
          const isActive = activeSport === sport.id;
          return (
            <button
              key={sport.id}
              onClick={() => onSportSelect && onSportSelect(sport.id)}
              className={`nexus-live-sport-tab ${isActive ? 'active' : ''}`}
            >
              {/* Count Badge */}
              <span className="badge">
                {sport.count}
              </span>

              {/* Sport Icon */}
              <img
                src={sport.icon}
                alt={`${sport.label} icon`}
                draggable="false"
              />

              {/* Sport Label */}
              <span className="label">
                {sport.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Scroll Arrow */}
      {showRightArrow && (
        <button
          onClick={scrollRightFn}
          aria-label="Scroll right"
          className="nexus-carousel-btn nexus-live-sports-arrow right"
          style={arrowBtnStyle}
        >
          <ChevronRight color="var(--text-main)" size={16} strokeWidth={3} />
        </button>
      )}
    </div>
  );
}
