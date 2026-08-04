import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Gift, Info } from 'lucide-react';

// TOP PROMO BANNERS
const promoBanners = [
    'https://assets.nwacdn.com/4243/193829/193829_r1785497565_4_3_425.png',
    'https://assets.nwacdn.com/4243/193321/193321_r1785138917_4_3_425.png',
    'https://assets.nwacdn.com/4243/193828/193828_r1785497520_4_3_425.png',
    'https://assets.nwacdn.com/4243/189172/189172_r1783934086_4_3_425.png'
];

// PROMOTIONS DATA
const promotionsList = [
    {
        id: 1,
        img: 'https://storage.googleapis.com/stateless-bettom/2026/06/6ca512ef-wazdan-mystery-multiplier-drop-network-promotion-banner-27th-july-4-3.webp',
        desc: 'Wazdan Mystery Multiplier Drop. Opt in via Game. Full T&Cs Apply.'
    },
    {
        id: 2,
        img: 'https://storage.googleapis.com/stateless-bettom/2026/01/1adb130b-bettom_newcustomerwelcomeoffer.webp',
        desc: 'Min 3 bets £10+ Separate Events EVS (2.0) or Bigger. Full Ts and Cs Apply.'
    },
    {
        id: 3,
        img: 'https://storage.googleapis.com/stateless-bettom/2025/10/9b0a8da0-bettom_promotionalbanners_casino_welcomeoffer.webp',
        desc: '50% 1st Day Casino Losses Refunded as Bonus (£50 Max) Full Ts & Cs Apply.'
    },
    {
        id: 4,
        img: 'https://storage.googleapis.com/stateless-bettom/2026/06/aa620e44-sports-promotion-daily-acca-boost-banner-16-9.webp',
        desc: 'Daily 25% ACCA Boost, Min 4 legs, Min total odds 2/1 (3.0+), Min odds per leg 1/2 (1.5+), Full T&Cs Apply'
    },
    {
        id: 5,
        img: 'https://storage.googleapis.com/stateless-bettom/2026/03/f259c0d4-drops-wins-casino-promotion-banner-16-9.webp',
        desc: 'Opt-in required via qualifying games. Runs from 4th March 2026 until 3rd March 2027. Full T&Cs apply.'
    },
    {
        id: 6,
        img: 'https://storage.googleapis.com/stateless-bettom/2026/02/2b715eb4-bettom_subonbeton_promotionbannerno18.webp',
        desc: 'Sub On, Bet On Full Ts & Cs Apply.'
    },
    {
        id: 7,
        img: 'https://storage.googleapis.com/stateless-bettom/2025/10/b4fae3d5-bettom_promotionalbanners_bog_greyhounds.webp',
        desc: 'All UK & Irish Greyhound Racing From 10am Daily. Full Ts and Cs Apply.'
    },
    {
        id: 8,
        img: 'https://storage.googleapis.com/stateless-bettom/2025/10/edacd653-bettom_promotionalbanners_doubleresultpayout.webp',
        desc: 'On All UK and Irish Horse Racing. Full Ts and Cs Apply.'
    },
    {
        id: 9,
        img: 'https://storage.googleapis.com/stateless-bettom/2025/10/7a7ae357-bettom_promotionalbanners_bog_horseracing.webp',
        desc: 'All UK & Irish Horse Racing From 10am Daily. Full Ts and Cs Apply.'
    }
];

export default function Promotions() {
    const [bannerIdx, setBannerIdx] = useState(0);

    const nextBanner = () => setBannerIdx((prev) => (prev + 1) % promoBanners.length);
    const prevBanner = () => setBannerIdx((prev) => (prev - 1 + promoBanners.length) % promoBanners.length);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%', paddingBottom: '40px' }}>

            {/* TOP PROMO BANNER CAROUSEL */}
            <div style={{ position: 'relative', width: '100%', height: '220px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                <img
                    src={promoBanners[bannerIdx]}
                    alt="Promotional Offer"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button onClick={prevBanner} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' }}>
                    <ChevronLeft size={20} />
                </button>
                <button onClick={nextBanner} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' }}>
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* HEADER */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #e6e6e6', paddingBottom: '12px', marginTop: '10px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--emw--color-primary, #031A9A)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--emw--color-primary, #031A9A)' }}>
                    <Gift size={20} />
                </div>
                <h1 style={{ fontSize: '18px', fontWeight: '900', color: 'var(--emw--color-primary, #031A9A)', margin: 0, textTransform: 'capitalize' }}>
                    Promotions
                </h1>
            </div>

            {/* PROMOTIONS GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                {promotionsList.map((promo) => (
                    <div
                        key={promo.id}
                        style={{
                            position: 'relative',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                            cursor: 'pointer',
                            transition: 'transform 0.2s ease, boxShadow 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'none';
                            e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
                        }}
                    >
                        <img
                            src={promo.img}
                            alt="Promo Graphic"
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        />

                        {/* TERMS OVERLAY */}
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.75)', padding: '12px', display: 'flex', alignItems: 'center' }}>
                            <p style={{ color: '#ffffff', fontSize: '11px', lineHeight: '1.4', margin: 0 }}>
                                {promo.desc}
                            </p>
                        </div>

                        {/* INFO ICON */}
                        <div style={{ position: 'absolute', top: '12px', right: '12px', backgroundColor: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(4px)', width: '22px', height: '22px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.5)' }}>
                            <Info size={14} color="#ffffff" />
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}