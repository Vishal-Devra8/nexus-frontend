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

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Left Scroll Arrow */}
      {showLeftArrow && (
        <button
          onClick={scrollLeftFn}
          aria-label="Scroll left"
          style={{
            position: 'absolute',
            left: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: '#FF2925',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: 'none',
            boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(-50%)'}
        >
          <ChevronLeft color="#ffffff" size={16} strokeWidth={3} />
        </button>
      )}

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '12px',
          overflowX: 'auto',
          padding: '12px 4px',
          scrollBehavior: 'smooth',
          msOverflowStyle: 'none',  /* IE and Edge */
          scrollbarWidth: 'none',   /* Firefox */
          width: '100%',
        }}
      >
        <style>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        {sports.map((sport) => {
          const isActive = activeSport === sport.id;
          return (
            <button
              key={sport.id}
              onClick={() => onSportSelect && onSportSelect(sport.id)}
              style={{
                flexShrink: 0,
                width: '85px',
                height: '85px',
                backgroundColor: isActive 
                  ? 'var(--emw--color-secondary, #FF2925)' 
                  : 'var(--emw--color-primary, #031A9A)',
                color: '#ffffff',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                cursor: 'pointer',
                border: 'none',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: isActive 
                  ? '0 4px 12px rgba(255, 41, 37, 0.4)' 
                  : '0 2px 6px rgba(0, 0, 0, 0.15)',
                transform: isActive ? 'scale(1.02)' : 'none',
                padding: '8px',
                gap: '8px'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.backgroundColor = 'var(--emw--color-primary-dark, #031473)';
                  e.currentTarget.style.boxShadow = '0 6px 12px rgba(3, 20, 115, 0.3)';
                } else {
                  e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.backgroundColor = 'var(--emw--color-primary, #031A9A)';
                  e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.15)';
                } else {
                  e.currentTarget.style.transform = 'scale(1.02)';
                }
              }}
            >
              {/* Count Badge */}
              <span
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  background: '#FF2925',
                  color: '#ffffff',
                  fontSize: '9px',
                  fontWeight: '900',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  pointerEvents: 'none'
                }}
              >
                {sport.count}
              </span>

              {/* Sport Icon */}
              <img
                src={sport.icon}
                alt={`${sport.label} icon`}
                draggable="false"
                style={{
                  width: '22px',
                  height: '22px',
                  filter: 'brightness(0) invert(1)',
                  display: 'block'
                }}
              />

              {/* Sport Label */}
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: '900',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  textAlign: 'center',
                  lineHeight: '1.2',
                  whiteSpace: 'normal',
                  wordWrap: 'break-word',
                  maxWidth: '100%',
                  userSelect: 'none'
                }}
              >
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
          style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: '#FF2925',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: 'none',
            boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(-50%)'}
        >
          <ChevronRight color="#ffffff" size={16} strokeWidth={3} />
        </button>
      )}
    </div>
  );
}
