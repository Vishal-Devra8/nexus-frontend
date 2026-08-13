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
        <div className="nexus-tournaments-container">

            {/* 1. TOP PROMO BANNER CAROUSEL */}
            <div className="nexus-casino-carousel">
                <img
                    src={promoBanners[bannerIdx]}
                    alt="Tournament Offer"
                />
                <button onClick={prevBanner} className="nexus-casino-carousel-arrow left">
                    <ChevronLeft size={20} />
                </button>
                <button onClick={nextBanner} className="nexus-casino-carousel-arrow right">
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* 2. TOURNAMENT TABS */}
            <div className="nexus-tournaments-tabs">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`nexus-tournament-tab-btn ${isActive ? 'active' : ''}`}
                        >
                            {tab}
                        </button>
                    );
                })}
            </div>

            {/* 3. TOURNAMENTS LIST / EMPTY STATE */}
            <div style={{ minHeight: '150px' }}>
                {displayedTournaments.length > 0 ? (
                    <div className="nexus-tournaments-list">
                        {displayedTournaments.map((t) => (
                            <div key={t.id} className="nexus-tournament-card">
                                <div className="left-block">
                                    <div className="icon-wrapper">
                                        <Trophy size={24} />
                                    </div>
                                    <div className="details">
                                        <span className="name">{t.name}</span>
                                        <span className="meta">Prize Pool: <strong>{t.pool}</strong> | {t.end}</span>
                                    </div>
                                </div>
                                <div className="btn-group">
                                    <button className="nexus-btn nexus-btn-outline" style={{ padding: '8px 16px', fontSize: '11px' }}>Leaderboard</button>
                                    <button className="nexus-btn nexus-btn-cyan" style={{ padding: '8px 24px', fontSize: '11px' }}>Join</button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="nexus-tournaments-empty">
                        No tournaments found
                    </div>
                )}
            </div>

            {/* 4. SEO / FAQ TEXT CONTENT */}
            <div className="nexus-casino-seo" style={{ marginTop: '20px' }}>
                <h2>
                    Play Casino Tournaments
                </h2>
                <p style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>
                    If you’re looking for a different way to enjoy casino games, you’ll find that when you play casino tournaments at BetTOM, the experience becomes more about competition and consistency. At BetTOM, players can play casino tournaments in a structured way, where your results are measured against others rather than just your own balance.
                </p>
                <h3>
                    What Are Online Slot Tournaments?
                </h3>
                <p style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>
                    Online slot tournaments take the familiar format of slot play and add a competitive twist. Instead of playing solely for your own balance, you’re working to climb a leaderboard by earning points during a set period or within a fixed number of spins.
                </p>
                <h3>
                    How to Play Casino Tournaments at Bettom
                </h3>
                <p style={{ color: 'var(--text-muted)' }}>
                    Getting started at BetTOM is straightforward. After registering, you’ll need to opt in to an available tournament. Once joined, you’ll either receive a set number of spins or use your own balance, depending on the event type and the specific tournament rules in place. As you spin or place bets, points are tracked automatically.
                </p>
            </div>

        </div>
    );
}