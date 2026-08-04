import React, { useState } from 'react';
import { Search, Shuffle, ChevronRight, ChevronLeft } from 'lucide-react';

// VIRTUALS BANNERS
const promoBanners = [
  'https://assets.nwacdn.com/4243/176509/176509_r1784644871_4_3_425.png',
  'https://assets.nwacdn.com/4243/184236/184236_r1783502262_4_3_425.png',
  'https://assets.nwacdn.com/4243/184234/184234_r1783502330_4_3_425.png',
  'https://assets.nwacdn.com/4243/158453/158453_r1784798360_4_3_425.png',
  'https://assets.nwacdn.com/4243/171024/171024_r1769163582_4_3_425.png'
];

// VIRTUALS CATEGORIES
const categoriesData = [
  { id: 'Lobby', label: 'Lobby' },
  { id: 'Horse Racing', label: 'Horse Racing', count: 2 },
  { id: 'Greyhounds', label: 'Greyhounds', count: 1 },
  { id: 'Football', label: 'Football', count: 8 },
  { id: 'Motor Racing', label: 'Motor Racing', count: 1 },
  { id: 'Golf', label: 'Golf', count: 1 },
  { id: 'All', label: 'All', count: 24 }
];

// REAL GAME DATA (LEAP Virtuals)
const horseRacingGames = [
  { title: 'Horses Streak', img: 'https://static.everymatrix.com/cms2/base/_casino/1/1D671C981FF0DE0541ACD37946683A6C.jpg', provider: 'LEAP', isNew: true },
  { title: 'Horses Streak - The Jumps', img: 'https://static.everymatrix.com/cms2/unique/_casino/3/3A5A851BD95B7112EAAE532D53BD7F99.jpg', provider: 'LEAP', isNew: true }
];

const greyhoundGames = [
  { title: 'Greyhounds Streak', img: 'https://static.everymatrix.com/cms2/base/_casino/8/825244211EC2C5075B04827F10E72013.jpg', provider: 'LEAP', isNew: true }
];

const footballGames = [
  { title: 'Virtual Football League', img: 'https://static.everymatrix.com/cms2/unique/_casino/1/1C3181102B8DB8950FA50EF79B2F16B9.jpg', provider: 'LEAP', isNew: true },
  { title: 'Football Streak', img: 'https://static.everymatrix.com/cms2/unique/_casino/9/910338DB29C297B20843D3CB7F359BD3.jpg', provider: 'LEAP', isNew: true },
  { title: 'Football Cup Euro', img: 'https://static.everymatrix.com/cms2/unique/_casino/8/8A072A22428740D1.jpg', provider: 'LEAP', isNew: true },
  { title: 'Virtual English League', img: 'https://static.everymatrix.com/cms2/unique/_casino/E/E774EA55DE11EDB9468ED833FBC6794C.jpg', provider: 'LEAP', isNew: true },
  { title: 'Football Penalty Duel', img: 'https://static.everymatrix.com/cms2/unique/_casino/9/98E73BF96A254052B0163EB30384AF82.jpg', provider: 'LEAP' },
  { title: 'Football Streak Legends', img: 'https://static.everymatrix.com/cms2/unique/_casino/4/42AB1BF1CC1475D928F11FC6595BADA8.jpg', provider: 'LEAP' },
  { title: 'EuroLeague Instant Legends', img: 'https://static.everymatrix.com/cms2/unique/_casino/D/DAC804C1E381C8A9626FE5479E670175.jpg', provider: 'LEAP' },
  { title: 'Virtual Spanish League', img: 'https://static.everymatrix.com/cms2/unique/_casino/6/6C377E48BD55D659229A12B8D260EBBC.jpg', provider: 'LEAP' }
];

const motorRacingGames = [
  { title: 'Nascar Streak', img: 'https://static.everymatrix.com/cms2/base/_casino/1/1B8DA10929FCDD38071FD28790CEDAFC.jpg', provider: 'LEAP', isNew: true }
];

const golfGames = [
  { title: 'Virtual Golf', img: 'https://static.everymatrix.com/cms2/unique/_casino/7/7ACEAF6F46C3EA96DE48A173E2BE7F6A.jpg', provider: 'LEAP' }
];

export default function Virtuals() {
  const [activeCategory, setActiveCategory] = useState('Lobby');
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerIdx, setBannerIdx] = useState(0);

  const nextBanner = () => setBannerIdx((prev) => (prev + 1) % promoBanners.length);
  const prevBanner = () => setBannerIdx((prev) => (prev - 1 + promoBanners.length) % promoBanners.length);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
      
      {/* 1. TOP PROMO BANNER CAROUSEL */}
      <div style={{ position: 'relative', width: '100%', height: '220px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
        <img 
          src={promoBanners[bannerIdx]} 
          alt="Virtuals Offer" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        <button onClick={prevBanner} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' }}>
          <ChevronLeft size={20} />
        </button>
        <button onClick={nextBanner} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' }}>
          <ChevronRight size={20} />
        </button>
      </div>

      {/* 2. CATEGORIES FILTER BAR */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: '4px' }}>
        {categoriesData.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                backgroundColor: isActive ? 'var(--emw--color-secondary, #FF2925)' : '#020931',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: '900',
                border: '1px solid var(--emw--color-gray-100, #e6e6e6)',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.2s',
                flexShrink: 0
              }}
            >
              {cat.label} {cat.count && <span style={{ opacity: 0.8, fontSize: '10px', marginLeft: '4px', backgroundColor: 'rgba(255,255,255,0.2)', padding: '2px 6px', borderRadius: '10px' }}>{cat.count}</span>}
            </button>
          );
        })}
      </div>

      {/* 3. SEARCH & RANDOM GAME BAR */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: '8px', padding: '10px 16px', border: '1px solid #e6e6e6' }}>
          <Search size={16} style={{ color: '#828282', marginRight: '10px' }} />
          <input
            type="text"
            placeholder="Search for Games"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '13px', color: '#2C3136' }}
          />
        </div>
        <button style={{ backgroundColor: 'var(--emw--color-primary, #031A9A)', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '10px 20px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 2px 6px rgba(3,26,154,0.3)' }}>
          <Shuffle size={14} /> PLAY A RANDOM GAME
        </button>
      </div>

      {/* 4. GAME SECTIONS */}
      <GameSection title="Horse Racing" count={2} games={horseRacingGames} />
      <GameSection title="Greyhounds" count={1} games={greyhoundGames} />
      <GameSection title="Football" count={8} games={footballGames} />
      <GameSection title="Motor Racing" count={1} games={motorRacingGames} />
      <GameSection title="Golf" count={1} games={golfGames} />

      {/* 5. SEO / FAQ TEXT CONTENT */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '28px', border: '1px solid #e6e6e6', color: '#2C3136', lineHeight: '1.7', fontSize: '13px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '900', color: 'var(--emw--color-primary, #031A9A)', marginBottom: '12px' }}>
          Bet On Virtual Sports
        </h2>
        <p style={{ marginBottom: '16px', color: '#636363' }}>
          If you want to bet on virtual sports at BetTOM, it’s a format that fits around you rather than the other way round. Events run constantly, results come through quickly, and you can get involved without waiting for real fixtures to start.
        </p>
        <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#000000', marginBottom: '8px' }}>
          Virtual Sports Betting Explained
        </h3>
        <p style={{ color: '#636363' }}>
          When you bet on virtual sports, you’re placing wagers on computer-simulated events that are designed to mirror real sports like football, horse racing, and greyhounds. At a glance, everything looks familiar. You’ll see teams, racecards, odds, and markets that follow the same structure as traditional betting, but the results are generated by certified random number generators rather than real-world performances.
        </p>
      </div>

    </div>
  );
}

// SUBCOMPONENT: GAME SECTION GRID
function GameSection({ title, count, games }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e6e6e6', paddingBottom: '8px' }}>
        <div style={{ fontSize: '15px', fontWeight: '900', color: 'var(--emw--color-primary, #031A9A)', textTransform: 'uppercase' }}>
          {title}
        </div>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--emw--color-secondary, #FF2925)', cursor: 'pointer' }}>
          Show all ({count})
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '14px' }}>
        {games.map((game, idx) => (
          <div
            key={idx}
            style={{
              position: 'relative',
              backgroundColor: '#ffffff',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              border: '1px solid #e6e6e6',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, boxShadow 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 6px 14px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
            }}
          >
            {game.isNew && (
              <span style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: '#FF2925', color: '#ffffff', fontSize: '8px', fontWeight: '900', padding: '2px 6px', borderRadius: '4px', zIndex: 2 }}>
                NEW
              </span>
            )}
            <img 
              src={game.img} 
              alt={game.title} 
              style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block' }} 
            />
            <div style={{ padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#000000', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {game.title}
              </span>
              <span style={{ fontSize: '9px', color: '#828282' }}>
                {game.provider}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
