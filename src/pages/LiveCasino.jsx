import React, { useState } from 'react';
import { Search, Shuffle, ChevronRight, ChevronLeft } from 'lucide-react';

// LIVE CASINO BANNERS
const promoBanners = [
    'https://assets.nwacdn.com/4243/158440/158440_r1780667322_4_3_425.png',
    'https://assets.nwacdn.com/4243/158438/158438_r1780667365_4_3_425.png',
    'https://assets.nwacdn.com/4243/176509/176509_r1784644871_4_3_425.png',
    'https://assets.nwacdn.com/4243/193321/193321_r1785138917_4_3_425.png',
    'https://assets.nwacdn.com/4243/193828/193828_r1785497520_4_3_425.png'
];

// LIVE CASINO CATEGORIES
const categoriesData = [
    { id: 'Lobby', label: 'Lobby' },
    { id: 'Featured', label: 'Featured', count: 13 },
    { id: 'Live Roulette', label: 'Live Roulette', count: 17 },
    { id: 'Live Blackjack', label: 'Live Blackjack', count: 13 },
    { id: 'Game Shows', label: 'Game Shows', count: 28 },
    { id: 'Baccarat', label: 'Baccarat', count: 26 },
    { id: 'Poker', label: 'Poker', count: 4 },
    { id: 'Other', label: 'Other', count: 8 },
    { id: 'Evolution', label: 'Evolution', count: 112 }
];

// REAL GAME DATA (Exact EveryMatrix CDN URLs from inspect)
const featuredGames = [
    { title: 'Lightning Roulette', img: 'https://static.everymatrix.com/cms2/base/_casino/1/1D671C981FF0DE0541ACD37946683A6C.jpg', provider: 'Evolution' },
    { title: 'Monopoly Big Baller', img: 'https://static.everymatrix.com/cms2/unique/_casino/3/3A5A851BD95B7112EAAE532D53BD7F99.jpg', provider: 'Evolution' },
    { title: 'Blackjack Lobby', img: 'https://static.everymatrix.com/cms2/base/_casino/8/825244211EC2C5075B04827F10E72013.jpg', provider: 'Evolution' },
    { title: 'Crazy Time', img: 'https://static.everymatrix.com/cms2/unique/_casino/1/1C3181102B8DB8950FA50EF79B2F16B9.jpg', provider: 'Evolution' },
    { title: 'Immersive Roulette', img: 'https://static.everymatrix.com/cms2/unique/_casino/9/910338DB29C297B20843D3CB7F359BD3.jpg', provider: 'Evolution' },
    { title: 'Crazy Balls', img: 'https://static.everymatrix.com/cms2/unique/_casino/8/8A072A22428740D1.jpg', provider: 'Evolution', isNew: true },
    { title: 'Monopoly Live', img: 'https://static.everymatrix.com/cms2/unique/_casino/E/E774EA55DE11EDB9468ED833FBC6794C.jpg', provider: 'Evolution' },
    { title: 'Ice Fishing Live', img: 'https://static.everymatrix.com/cms2/unique/_casino/9/98E73BF96A254052B0163EB30384AF82.jpg', provider: 'Evolution', isNew: true }
];

const rouletteGames = [
    { title: 'Roulette Lobby', img: 'https://static.everymatrix.com/cms2/unique/_casino/4/42AB1BF1CC1475D928F11FC6595BADA8.jpg', provider: 'Evolution' },
    { title: 'World Cup Roulette', img: 'https://static.everymatrix.com/cms2/unique/_casino/D/DAC804C1E381C8A9626FE5479E670175.jpg', provider: 'Evolution' },
    { title: 'Monopoly Roulette', img: 'https://static.everymatrix.com/cms2/unique/_casino/6/6C377E48BD55D659229A12B8D260EBBC.jpg', provider: 'Evolution' },
    { title: 'Lightning Roulette', img: 'https://static.everymatrix.com/cms2/base/_casino/1/1D671C981FF0DE0541ACD37946683A6C.jpg', provider: 'Evolution' },
    { title: 'Immersive Roulette', img: 'https://static.everymatrix.com/cms2/unique/_casino/9/910338DB29C297B20843D3CB7F359BD3.jpg', provider: 'Evolution' },
    { title: 'XXXtreme Lightning Roulette', img: 'https://static.everymatrix.com/cms2/unique/_casino/B/B60167DBE5DA094E54C191DA44EA3AED.jpg', provider: 'Evolution' }
];

const blackjackGames = [
    { title: 'Blackjack Lobby', img: 'https://static.everymatrix.com/cms2/base/_casino/8/825244211EC2C5075B04827F10E72013.jpg', provider: 'Evolution' },
    { title: 'Blackjack A', img: 'https://static.everymatrix.com/cms2/base/_casino/F/FC4B89B6ECCD7E0A298C0A4154246AD4.jpg', provider: 'Evolution' },
    { title: 'Free Bet Blackjack', img: 'https://static.everymatrix.com/cms2/unique/_casino/1/1B8DA10929FCDD38071FD28790CEDAFC.jpg', provider: 'Evolution' },
    { title: 'Bet Stacker Blackjack', img: 'https://static.everymatrix.com/cms2/unique/_casino/7/7ACEAF6F46C3EA96DE48A173E2BE7F6A.jpg', provider: 'Evolution' },
    { title: 'Power Blackjack', img: 'https://static.everymatrix.com/cms2/unique/_casino/2/239CFF56ED466A4EDB98C6BA2A36F1D3.jpg', provider: 'Evolution' }
];

export default function LiveCasino() {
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
                    alt="Live Casino Offer"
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
            <GameSection title="Featured" count={13} games={featuredGames} />
            <GameSection title="Live Roulette" count={17} games={rouletteGames} />
            <GameSection title="Live Blackjack" count={13} games={blackjackGames} />

            {/* 5. SEO / FAQ TEXT CONTENT */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '28px', border: '1px solid #e6e6e6', color: '#2C3136', lineHeight: '1.7', fontSize: '13px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '900', color: 'var(--emw--color-primary, #031A9A)', marginBottom: '12px' }}>
                    Live Dealer Casino Experiences From Home
                </h2>
                <p style={{ marginBottom: '16px', color: '#636363' }}>
                    Live dealer casino experiences are interactive and aim to deliver a similar experience to that you would get when playing a dealer game at a physical casino. There are a variety of live games that you can browse here, including blackjack, roulette and game show tables.
                </p>
                <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#000000', marginBottom: '8px' }}>
                    Can I play casino games online in the UK legally?
                </h3>
                <p style={{ color: '#636363' }}>
                    Yes, BetTOM is a fully licensed, regulated and legal online UK casino, which offers a variety of different game formats. Whenever you’re looking to play casino games in the UK, make sure to check out the credentials of each online casino you’re considering to ensure that your personal information is safe.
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