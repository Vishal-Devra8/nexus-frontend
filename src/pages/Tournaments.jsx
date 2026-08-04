import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Trophy } from 'lucide-react';

// TOURNAMENT BANNERS
const promoBanners = [
    'https://assets.nwacdn.com/4243/193829/193829_r1785497565_4_3_425.png',
    'https://assets.nwacdn.com/4243/193321/193321_r1785138917_4_3_425.png',
    'https://assets.nwacdn.com/4243/193828/193828_r1785497520_4_3_425.png',
    'https://assets.nwacdn.com/4243/158440/158440_r1780667322_4_3_425.png'
];

// TABS
const tabs = ['All', 'Scheduled', 'Ongoing', 'Finished'];

// MOCK TOURNAMENTS (Adapted from previous app state)
const allTournaments = [
    { id: 1, name: '€100,000 Summer Spin Championship', pool: '€100,000', status: 'Ongoing', end: '4 Days Left' },
    { id: 2, name: 'Premier League Free Bet Challenge', pool: '€10,000', status: 'Scheduled', end: 'Starts tomorrow' },
    { id: 3, name: 'Daily Horse Racing Cash Drops', pool: '€5,000', status: 'Ongoing', end: 'Ends in 5 hours' }
];

export default function Tournaments() {
    const [activeTab, setActiveTab] = useState('All');
    const [bannerIdx, setBannerIdx] = useState(0);

    const nextBanner = () => setBannerIdx((prev) => (prev + 1) % promoBanners.length);
    const prevBanner = () => setBannerIdx((prev) => (prev - 1 + promoBanners.length) % promoBanners.length);

    // Filter logic
    const displayedTournaments = allTournaments.filter(t =>
        activeTab === 'All' || t.status === activeTab
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>

            {/* 1. TOP PROMO BANNER CAROUSEL */}
            <div style={{ position: 'relative', width: '100%', height: '220px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                <img
                    src={promoBanners[bannerIdx]}
                    alt="Tournament Offer"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button onClick={prevBanner} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' }}>
                    <ChevronLeft size={20} />
                </button>
                <button onClick={nextBanner} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' }}>
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* 2. TOURNAMENT TABS */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', borderBottom: '1px solid #e6e6e6', paddingBottom: '12px' }}>
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            padding: '8px 24px',
                            borderRadius: '20px',
                            backgroundColor: activeTab === tab ? 'var(--emw--color-primary, #031A9A)' : 'transparent',
                            color: activeTab === tab ? '#ffffff' : 'var(--emw--color-primary, #031A9A)',
                            fontSize: '12px',
                            fontWeight: '900',
                            border: activeTab === tab ? 'none' : '1px solid var(--emw--color-primary, #031A9A)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            textTransform: 'uppercase'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* 3. TOURNAMENTS LIST / EMPTY STATE */}
            <div style={{ minHeight: '150px' }}>
                {displayedTournaments.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {displayedTournaments.map((t) => (
                            <div key={t.id} style={{
                                backgroundColor: '#ffffff',
                                borderRadius: '8px',
                                border: '1px solid var(--emw--color-gray-100, #e6e6e6)',
                                padding: '16px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ backgroundColor: '#f0f4ff', padding: '12px', borderRadius: '50%', color: 'var(--emw--color-primary, #031A9A)' }}>
                                        <Trophy size={24} />
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ fontWeight: '900', fontSize: '14px', color: 'var(--emw--color-black, #000000)' }}>{t.name}</span>
                                        <span style={{ fontSize: '11px', color: '#828282' }}>Prize Pool: <strong style={{ color: '#48952a' }}>{t.pool}</strong> | {t.end}</span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button style={{ backgroundColor: '#ffffff', color: 'var(--emw--color-primary, #031A9A)', border: '1px solid var(--emw--color-primary, #031A9A)', borderRadius: '4px', padding: '8px 16px', fontSize: '11px', fontWeight: '900', cursor: 'pointer', textTransform: 'uppercase' }}>Leaderboard</button>
                                    <button style={{ backgroundColor: 'var(--emw--color-secondary, #FF2925)', color: '#ffffff', border: 'none', borderRadius: '4px', padding: '8px 24px', fontSize: '11px', fontWeight: '900', cursor: 'pointer', textTransform: 'uppercase' }}>Join</button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', color: 'var(--emw--color-primary, #031A9A)', fontSize: '14px', fontWeight: '900', marginTop: '40px', padding: '40px', backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e6e6e6' }}>
                        No tournaments found
                    </div>
                )}
            </div>

            {/* 4. SEO / FAQ TEXT CONTENT */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '28px', border: '1px solid #e6e6e6', color: '#2C3136', lineHeight: '1.7', fontSize: '13px', marginTop: '20px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '900', color: 'var(--emw--color-primary, #031A9A)', marginBottom: '12px' }}>
                    Play Casino Tournaments
                </h2>
                <p style={{ marginBottom: '16px', color: '#636363' }}>
                    If you’re looking for a different way to enjoy casino games, you’ll find that when you play casino tournaments at BetTOM, the experience becomes more about competition and consistency. At BetTOM, players can play casino tournaments in a structured way, where your results are measured against others rather than just your own balance.
                </p>
                <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#000000', marginBottom: '8px' }}>
                    What Are Online Slot Tournaments?
                </h3>
                <p style={{ marginBottom: '16px', color: '#636363' }}>
                    Online slot tournaments take the familiar format of slot play and add a competitive twist. Instead of playing solely for your own balance, you’re working to climb a leaderboard by earning points during a set period or within a fixed number of spins.
                </p>
                <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#000000', marginBottom: '8px' }}>
                    How to Play Casino Tournaments at Bettom
                </h3>
                <p style={{ color: '#636363' }}>
                    Getting started at BetTOM is straightforward. After registering, you’ll need to opt in to an available tournament. Once joined, you’ll either receive a set number of spins or use your own balance, depending on the event type and the specific tournament rules in place. As you spin or place bets, points are tracked automatically.
                </p>
            </div>

        </div>
    );
}