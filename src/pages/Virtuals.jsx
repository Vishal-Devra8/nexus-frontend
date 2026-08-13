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
    <div className="nexus-casino-container">
      
      {/* 1. TOP PROMO BANNER CAROUSEL */}
      <div className="nexus-casino-carousel">
        <img 
          src={promoBanners[bannerIdx]} 
          alt="Virtuals Offer" 
        />
        <button onClick={prevBanner} className="nexus-casino-carousel-arrow left">
          <ChevronLeft size={20} />
        </button>
        <button onClick={nextBanner} className="nexus-casino-carousel-arrow right">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* 2. CATEGORIES FILTER BAR */}
      <div className="nexus-casino-categories">
        {categoriesData.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`nexus-casino-category-btn ${isActive ? 'active' : ''}`}
            >
              {cat.label} {cat.count && <span style={{ opacity: 0.8, fontSize: '10px', marginLeft: '4px', backgroundColor: isActive ? 'rgba(15,23,42,0.2)' : 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '10px' }}>{cat.count}</span>}
            </button>
          );
        })}
      </div>

      {/* 3. SEARCH & RANDOM GAME BAR */}
      <div className="nexus-casino-search-bar">
        <div className="nexus-search-input-wrapper">
          <Search size={16} className="icon" />
          <input
            type="text"
            placeholder="Search for Games"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="nexus-btn nexus-btn-cyan nexus-casino-random-btn">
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
      <div className="nexus-casino-seo">
        <h2>
          Bet On Virtual Sports
        </h2>
        <p style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>
          If you want to bet on virtual sports at BetTOM, it’s a format that fits around you rather than the other way round. Events run constantly, results come through quickly, and you can get involved without waiting for real fixtures to start.
        </p>
        <h3>
          Virtual Sports Betting Explained
        </h3>
        <p style={{ color: 'var(--text-muted)' }}>
          When you bet on virtual sports, you’re placing wagers on computer-simulated events that are designed to mirror real sports like football, horse racing, and greyhounds. At a glance, everything looks familiar. You’ll see teams, racecards, odds, and markets that follow the same structure as traditional betting, but the results are generated by certified random number generators rather than real-world performances.
        </p>
      </div>

    </div>
  );
}

// SUBCOMPONENT: GAME SECTION GRID
function GameSection({ title, count, games }) {
  return (
    <div className="nexus-casino-section">
      <div className="nexus-casino-section-header">
        <div className="title">
          {title}
        </div>
        <span className="show-all">
          Show all ({count})
        </span>
      </div>

      <div className="nexus-casino-games-grid">
        {games.map((game, idx) => (
          <div
            key={idx}
            className="nexus-casino-game-card"
          >
            {game.isNew && (
              <span className="new-badge">
                NEW
              </span>
            )}
            <img 
              src={game.img} 
              alt={game.title} 
            />
            <div className="info">
              <span className="title">
                {game.title}
              </span>
              <span className="provider">
                {game.provider}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
