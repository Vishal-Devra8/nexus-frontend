import React, { useState } from 'react';
import { Search, Shuffle, ChevronRight, ChevronLeft } from 'lucide-react';

// BANNERS DATA
const promoBanners = [
    'https://assets.nwacdn.com/4243/193829/193829_r1785497565_4_3_425.png',
    'https://assets.nwacdn.com/4243/193321/193321_r1785138917_4_3_425.png',
    'https://assets.nwacdn.com/4243/193828/193828_r1785497520_4_3_425.png',
    'https://assets.nwacdn.com/4243/189172/189172_r1783934086_4_3_425.png',
    'https://assets.nwacdn.com/4243/193838/193838_r1785506887_4_3_425.png',
    'https://assets.nwacdn.com/4243/158440/158440_r1780667322_4_3_425.png'
];

// CATEGORIES DATA
const categoriesData = [
    { id: 'Lobby', label: 'Lobby' },
    { id: 'Popular Slots', label: 'Popular Slots', count: 143 },
    { id: 'New Slots', label: 'New Slots', count: 130 },
    { id: 'Online Slots', label: 'Online Slots', count: 1135 },
    { id: 'Monopoly', label: 'Monopoly', count: 7 },
    { id: 'Table Games', label: 'Table Games', count: 32 },
    { id: 'Crash Games', label: 'Crash Games', count: 9 },
    { id: 'Megaways Slots', label: 'Megaways Slots', count: 132 },
    { id: 'Bingo', label: 'Bingo', count: 4 },
    { id: 'Mini Games', label: 'Mini Games', count: 24 },
    { id: 'Plinko', label: 'Plinko', count: 5 },
    { id: 'Scratchcards', label: 'Scratchcards', count: 92 },
    { id: 'Blueprint', label: 'Blueprint', count: 114 },
    { id: 'Hacksaw', label: 'Hacksaw', count: 146 },
    { id: 'RedTigerGaming', label: 'RedTigerGaming', count: 297 },
    { id: 'No Limit City', label: 'No Limit City', count: 203 },
    { id: 'Net Ent', label: 'Net Ent', count: 49 },
    { id: 'Wazdan', label: 'Wazdan', count: 169 },
    { id: 'RelaxGaming', label: 'RelaxGaming', count: 179 }
];

// REAL GAME DATA (Exact EveryMatrix CDN URLs)
const popularSlots = [
    { title: 'Eye of Horus', img: 'https://static.everymatrix.com/cms2/base/_casino/1/1D671C981FF0DE0541ACD37946683A6C.jpg', provider: 'Blueprint' },
    { title: 'Mighty Hot Amazonia', img: 'https://static.everymatrix.com/cms2/unique/_casino/7/7ACEAF6F46C3EA96DE48A173E2BE7F6A.jpg', provider: 'Wazdan' },
    { title: 'The Goonies Quest for Treasure', img: 'https://static.everymatrix.com/cms2/unique/_casino/3/3A5A851BD95B7112EAAE532D53BD7F99.jpg', provider: 'Blueprint', isNew: true },
    { title: 'The Goonies Cash Inferno', img: 'https://static.everymatrix.com/cms2/unique/_casino/B/B60167DBE5DA094E54C191DA44EA3AED.jpg', provider: 'Blueprint', isNew: true },
    { title: 'Le Prechaun', img: 'https://static.everymatrix.com/cms2/base/_casino/F/FC4B89B6ECCD7E0A298C0A4154246AD4.jpg', provider: 'Hacksaw', isNew: true },
    { title: 'Blackjack', img: 'https://static.everymatrix.com/cms2/unique/_casino/1/1C3181102B8DB8950FA50EF79B2F16B9.jpg', provider: 'Evolution' },
    { title: 'Duck Hunters', img: 'https://static.everymatrix.com/cms2/unique/_casino/9/910338DB29C297B20843D3CB7F359BD3.jpg', provider: 'No Limit City' },
    { title: 'Starburst', img: 'https://static.everymatrix.com/cms2/unique/_casino/1/1B8DA10929FCDD38071FD28790CEDAFC.jpg', provider: 'NetEnt' },
    { title: 'Kong Even Bigger Balls', img: 'https://static.everymatrix.com/cms2/unique/_casino/4/42AB1BF1CC1475D928F11FC6595BADA8.jpg', provider: 'Blueprint' },
    { title: "Fishin' Frenzy Big Catch", img: 'https://static.everymatrix.com/cms2/unique/_casino/2/239CFF56ED466A4EDB98C6BA2A36F1D3.jpg', provider: 'Blueprint' },
    { title: 'Le Digger', img: 'https://static.everymatrix.com/cms2/unique/_casino/D/DAC804C1E381C8A9626FE5479E670175.jpg', provider: 'Hacksaw' },
    { title: 'King Kong Cash 4', img: 'https://static.everymatrix.com/cms2/base/_casino/8/825244211EC2C5075B04827F10E72013.jpg', provider: 'Blueprint' }
];

const newSlots = [
    { title: 'Diamond Blitz 3', img: 'https://static.everymatrix.com/cms2/base/_casino/9/9292E8F33E334C65797E69A04D4AC8BD.jpg', provider: 'Red Tiger', isNew: true },
    { title: 'Wolf Fury Fire Blitz', img: 'https://static.everymatrix.com/cms2/unique/_casino/9/91CF91509C6B345A573CB394DADFE7BD.jpg', provider: 'Red Tiger', isNew: true },
    { title: 'Supreme Zeus', img: 'https://static.everymatrix.com/cms2/base/_casino/C/CDE655AA685CDCEB99A24C7CD1E83938.jpg', provider: 'Bragg', isNew: true },
    { title: 'Dynamite Riches', img: 'https://static.everymatrix.com/cms2/unique/_casino/C/C8B5DD768AB6E3BAF144AB0DF63D86B9.jpg', provider: 'Red Tiger', isNew: true },
    { title: 'Marlin Masters OG', img: 'https://static.everymatrix.com/cms2/base/_casino/D/D52D74130556917C31BDB376C50D4D4D.jpg', provider: 'Hacksaw', isNew: true }
];

const monopolyGames = [
    { title: 'Monopoly Tap Cards', img: 'https://static.everymatrix.com/cms2/unique/_casino/8/8A072A22428740D1.jpg', provider: 'Light & Wonder' },
    { title: 'Monopoly Cash is King', img: 'https://static.everymatrix.com/cms2/unique/_casino/E/E774EA55DE11EDB9468ED833FBC6794C.jpg', provider: 'Light & Wonder' },
    { title: 'Monopoly Rush Hour', img: 'https://static.everymatrix.com/cms2/unique/_casino/9/98E73BF96A254052B0163EB30384AF82.jpg', provider: 'Light & Wonder' },
    { title: 'Monopoly Rent Rush', img: 'https://static.everymatrix.com/cms2/unique/_casino/6/6C377E48BD55D659229A12B8D260EBBC.jpg', provider: 'Light & Wonder' },
    { title: 'Monopoly Money Magnate', img: 'https://static.everymatrix.com/cms2/base/_casino/B/B021CB1D2C1FEFD4E30AC26CB472F59B.jpg', provider: 'Light & Wonder' }
];

export default function Casino() {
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
                    alt="Casino Offer"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button onClick={prevBanner} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <ChevronLeft size={20} />
                </button>
                <button onClick={nextBanner} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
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
                                backgroundColor: isActive ? 'var(--emw--color-secondary, #FF2925)' : '#ffffff',
                                color: isActive ? '#ffffff' : 'var(--emw--color-primary, #031A9A)',
                                fontSize: '11px',
                                fontWeight: '900',
                                border: '1px solid var(--emw--color-gray-100, #e6e6e6)',
                                whiteSpace: 'nowrap',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                flexShrink: 0
                            }}
                        >
                            {cat.label} {cat.count && <span style={{ opacity: 0.8, fontSize: '10px' }}>({cat.count})</span>}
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
            <GameSection title="Popular Slots" count={143} games={popularSlots} />
            <GameSection title="New Slots" count={130} games={newSlots} />
            <GameSection title="Monopoly" count={7} games={monopolyGames} />

            {/* 5. SEO / FAQ TEXT CONTENT */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '28px', border: '1px solid #e6e6e6', color: '#2C3136', lineHeight: '1.7', fontSize: '13px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '900', color: 'var(--emw--color-primary, #031A9A)', marginBottom: '12px' }}>
                    Play Casino Games At BetTOM
                </h2>
                <p style={{ marginBottom: '16px', color: '#636363' }}>
                    From online roulette and blackjack to new and classic online slots, BetTOM provides an array of opportunities to play casino games in the UK safely, securely and legally. Explore top titles from leading providers including Pragmatic Play, Blueprint Gaming, Evolution, and Hacksaw Gaming.
                </p>
                <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#000000', marginBottom: '8px' }}>
                    How To Play Casino Online Safely And Smoothly
                </h3>
                <p style={{ color: '#636363' }}>
                    Simply hit the ‘Join’ button to activate your account. Enjoy responsive in-browser gameplay on desktop or mobile with touch-friendly controls and certified random number generators ensuring fair outcomes on every spin.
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