'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LinkAccountModal } from '@/components/LinkAccountModal';
import { MatchModal } from '@/components/MatchModal';

export default function Home() {
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [selectedJobForMatch, setSelectedJobForMatch] = useState<any>(null);
  const [activeUser, setActiveUser] = useState<any>(null);

  // Restore authenticated session from localStorage so navigating never logs user out
  useEffect(() => {
    const saved = localStorage.getItem('torn_user_session');
    if (saved) {
      try {
        setActiveUser(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved session');
      }
    }
  }, []);

  const handleVerified = (data: any) => {
    setActiveUser(data);
    localStorage.setItem('torn_user_session', JSON.stringify(data));
  };

  const handleLogout = () => {
    localStorage.removeItem('torn_user_session');
    setActiveUser(null);
  };

  // Live recruiting companies streaming from left
  const STREAMING_COMPANIES = [
    { name: 'Apex Petroleum Corp', type: '10★ Oil Rig', vacancies: 2, pay: '$2.5M/day', verified: true },
    { name: 'Sugar Rush Delights', type: '10★ Sweet Shop', vacancies: 1, pay: '$1.8M/day', verified: true },
    { name: 'Titan Freight Global', type: '7★ Logistics', vacancies: 3, pay: '$1.2M/day', verified: false },
    { name: 'Adult Toyland Empire', type: '10★ Adult Novelties', vacancies: 2, pay: '$2.0M/day', verified: true },
    { name: 'Velvet Lounge Club', type: '10★ Pub', vacancies: 1, pay: '$1.5M/day', verified: false },
    { name: 'Cybernetic Security', type: '8★ Cyber Security', vacancies: 4, pay: '$1.9M/day', verified: true },
  ];

  // Live recruiting factions streaming from right
  const STREAMING_FACTIONS = [
    { name: 'Omega Syndicate', tag: 'OMEGA', respect: '4.85M', focus: 'Diamond Ranked Warring', spots: 4 },
    { name: 'Phoenix Resurgence', tag: 'PHX', respect: '2.14M', focus: 'Platinum Ranked Warring', spots: 3 },
    { name: 'St. Jude Emergency', tag: 'SJER', respect: '1.20M', focus: 'Elite 75+ Revive Unit', spots: 2 },
    { name: 'Vanguard Legends', tag: 'VNG', respect: '3.60M', focus: 'Chain & Gym Boosting', spots: 5 },
    { name: 'Nightshade Mercenaries', tag: 'NSM', respect: '1.95M', focus: 'Contract Warring', spots: 1 },
  ];

  const POPULAR_CATEGORIES = [
    {
      name: 'Oil Rig & Heavy Industry',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      name: 'Adult Novelties & Erotica',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          {/* Female silhouette / hourglass curves */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 4c0 3 2 4.5 4 4.5s4-1.5 4-4.5M7 6c2 1 3 2.5 3 4.5-2 1.5-3 3-2 5.5 1 2.5 3 4 4 4s3-1.5 4-4c1-2.5 0-4-2-5.5 0-2 1-3.5 3-4.5M9.5 12h5M10 14.5h4" />
        </svg>
      ),
    },
    {
      name: 'Sweet Shop & Consumables',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          {/* Classic twisted-wrapper bonbon / candy */}
          <circle cx="12" cy="12" r="5" strokeWidth={1.8} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7.5 9.5L2 6v6l5.5-2.5M16.5 9.5L22 6v6l-5.5-2.5M10 10c1 1 3 1 4 0M10 14c1 1 3 1 4 0" />
        </svg>
      ),
    },
    {
      name: 'Logistics & Mining',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
      ),
    },
    {
      name: 'Property & Real Estate',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      name: 'Fitness, Gyms & Health',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 5v14M18 5v14M3 8v8M21 8v8M6 12h12" />
        </svg>
      ),
    },
    {
      name: 'Ranked Warring Factions',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      name: 'Reviving & Medical Factions',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M10 21v-4a2 2 0 012-2v0a2 2 0 012 2v4M12 7v4m-2-2h4" />
        </svg>
      ),
    },
    {
      name: 'Chain & Training Factions',
      icon: (
        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-zinc-300 selection:text-black overflow-x-hidden">
      {/* Top Utility Nav */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-zinc-700 bg-black flex items-center justify-center shadow-lg group-hover:border-zinc-500 transition-all">
                <Image
                  src="/logo.jpg"
                  alt="Torn Platform Logo"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-tight text-white leading-none">
                  TORN<span className="text-zinc-400">HUB</span>
                </span>
                <span className="text-[10px] text-zinc-500 font-semibold tracking-wider uppercase mt-0.5">
                  Recruitment & Intelligence
                </span>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
              <Link href="/jobs" className="hover:text-white transition-colors">Find Jobs</Link>
              <Link href="/factions" className="hover:text-white transition-colors">Factions</Link>
              <Link href="/companies" className="hover:text-white transition-colors">Company Directory</Link>
              <Link href="/marketplace" className="hover:text-white transition-colors">Marketplace</Link>
              <Link href="/profile" className="hover:text-white transition-colors">My Profile</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            {activeUser ? (
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs shadow-inner">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="font-bold text-white">{activeUser.player.name}</span>
                <span className="text-zinc-400 font-mono">[{activeUser.player.playerId}]</span>
                <button
                  onClick={handleLogout}
                  title="Disconnect account"
                  className="ml-1 text-zinc-500 hover:text-rose-400 font-bold transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsLinkModalOpen(true)}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-zinc-200 hover:bg-white text-zinc-950 shadow-md transition-all cursor-pointer"
              >
                Link Torn Account
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section with Noir Atmosphere */}
      <section className="relative overflow-hidden pt-16 pb-20 border-b border-zinc-800 bg-[#0c0d10]">
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 text-xs font-mono mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Torn API v2 Live Intelligence Stream
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight uppercase">
            Live Torn Recruitment &{' '}
            <span className="text-zinc-400">
              Underworld Discovery
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto">
            Live vacancies streaming in real time. Link your Torn API key to authenticate, inspect live work stats, and discover open syndicates across the city.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setIsLinkModalOpen(true)}
              className="px-6 py-3.5 rounded-xl font-bold bg-zinc-200 hover:bg-white text-zinc-950 shadow-lg transition-all cursor-pointer uppercase tracking-wider text-xs"
            >
              {activeUser ? 'Torn Account Connected ✓' : 'Connect Your Torn Key Now'}
            </button>
            <a
              href="/companies/claim"
              className="px-6 py-3.5 rounded-xl font-bold border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 transition-all uppercase tracking-wider text-xs"
            >
              Claim Company / Faction
            </a>
          </div>

          {/* Active Detected Affiliations Banner */}
          {activeUser && (
            <div className="mt-10 p-6 rounded-2xl bg-slate-900/90 border border-emerald-500/40 max-w-3xl mx-auto text-left space-y-3 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Live Affiliation & Work Stats Detected
                </span>
                <span className="text-xs text-slate-400 font-mono">Player ID: {activeUser.player.playerId}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 block">Current Company</span>
                  <div className="mt-0.5">
                    <span className={activeUser.company.inCompany ? 'text-zinc-200 font-bold text-sm' : 'text-slate-400 font-medium text-sm'}>
                      {activeUser.company.inCompany ? `${activeUser.company.companyName} (${activeUser.company.position})` : 'Unemployed'}
                    </span>
                    {activeUser.company.inCompany && activeUser.company.stars > 0 && (
                      <span className="text-zinc-400 ml-2 font-mono font-bold text-xs">
                        {'★'.repeat(activeUser.company.stars)} ({activeUser.company.stars} Stars)
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-500 block">Current Faction</span>
                  <div className="mt-0.5">
                    <span className={activeUser.faction.inFaction ? 'text-zinc-200 font-bold text-sm' : 'text-rose-400 font-bold text-sm'}>
                      {activeUser.faction.inFaction ? `${activeUser.faction.factionName} (${activeUser.faction.position})` : 'No Faction Joined'}
                    </span>
                    {activeUser.faction.tag && (
                      <span className="text-zinc-400 font-mono ml-1.5 font-bold text-xs">
                        [{activeUser.faction.tag}]
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Suggestions */}
              {activeUser.suggestions && activeUser.suggestions.length > 0 && (
                <div className="pt-2 border-t border-slate-800 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                    Actionable Recommendations for You
                  </span>
                  {activeUser.suggestions.map((sug: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <div>
                        <p className="font-bold text-white">{sug.title}</p>
                        <p className="text-[11px] text-slate-400">{sug.description}</p>
                      </div>
                      <a href={sug.link} className="px-3.5 py-1.5 rounded-lg bg-zinc-200 hover:bg-white text-zinc-950 font-bold text-xs whitespace-nowrap">
                        {sug.actionText} →
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* COOL ANIMATION: Live Streaming Recruiting Companies (Left to Right) */}
      <section className="py-6 border-b border-zinc-800 bg-[#0c0d10] overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-pulse" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Live Recruiting Companies Streaming In (Left →)
            </h3>
          </div>
          <span className="text-[11px] text-zinc-600 font-mono">Hover to pause</span>
        </div>

        <div className="relative w-full overflow-hidden mask-fade-edges">
          <div className="animate-marquee-left flex gap-4">
            {[...STREAMING_COMPANIES, ...STREAMING_COMPANIES].map((comp, idx) => (
              <div
                key={idx}
                className="w-72 p-4 rounded-xl bg-[#121316] border border-[#222328] hover:border-zinc-600 transition-all flex flex-col justify-between shrink-0 shadow-lg cursor-pointer"
                onClick={() => setSelectedJobForMatch({ title: 'Available Position', companyName: comp.name })}
              >
                <div className="flex items-center justify-between text-[10px] mb-2">
                  <span className={`px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                    comp.verified ? 'bg-zinc-800 text-zinc-200 border border-zinc-700' : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                  }`}>
                    {comp.verified ? 'DIRECTOR VERIFIED' : 'DISCOVERED'}
                  </span>
                  <span className="text-zinc-300 font-mono font-bold">{comp.pay}</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm truncate">{comp.name}</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">{comp.type}</p>
                </div>
                <div className="flex items-center justify-between text-xs mt-3 pt-2 border-t border-[#222328]">
                  <span className="text-zinc-400 font-mono font-semibold">{comp.vacancies} Positions Open</span>
                  <span className="text-xs text-zinc-300 font-bold hover:text-white">Match Stats →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COOL ANIMATION: Live Streaming Recruiting Factions (Right to Left) */}
      <section className="py-6 border-b border-zinc-800 bg-[#090a0c] overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-pulse" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Live Recruiting Factions Streaming In (← Right)
            </h3>
          </div>
          <span className="text-[11px] text-zinc-600 font-mono">Hover to pause</span>
        </div>

        <div className="relative w-full overflow-hidden mask-fade-edges">
          <div className="animate-marquee-right flex gap-4">
            {[...STREAMING_FACTIONS, ...STREAMING_FACTIONS].map((fac, idx) => (
              <div
                key={idx}
                className="w-72 p-4 rounded-xl bg-[#121316] border border-[#222328] hover:border-zinc-600 transition-all flex flex-col justify-between shrink-0 shadow-lg cursor-pointer"
                onClick={() => setSelectedJobForMatch({ title: fac.focus, companyName: fac.name })}
              >
                <div className="flex items-center justify-between text-[10px] mb-2">
                  <span className="px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider bg-zinc-800 text-zinc-200 border border-zinc-700">
                    [{fac.tag}] • {fac.respect} RESPECT
                  </span>
                  <span className="text-zinc-400 font-mono font-semibold">{fac.spots} Spots</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm truncate">{fac.name}</h4>
                  <p className="text-xs text-zinc-400 mt-0.5 truncate">{fac.focus}</p>
                </div>
                <div className="flex items-center justify-between text-xs mt-3 pt-2 border-t border-[#222328]">
                  <span className="text-zinc-500">Ranked Warring</span>
                  <span className="text-xs text-zinc-300 font-bold hover:text-white">View Faction →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-white">Explore Torn Categories</h2>
            <p className="text-sm text-slate-400 mt-1">Live opportunities categorized across company industries and faction focuses</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POPULAR_CATEGORIES.map((cat, idx) => (
            <a
              key={idx}
              href={cat.name.includes('Faction') ? '/factions' : '/companies'}
              className="p-5 rounded-xl bg-[#121316] border border-[#222328] hover:border-zinc-500 hover:bg-[#18191e] transition-all flex items-center justify-between cursor-pointer group shadow-sm"
            >
              <div className="flex items-center gap-4">
                <span className="text-zinc-400 group-hover:text-zinc-200 transition-colors">{cat.icon}</span>
                <h4 className="font-bold text-zinc-300 group-hover:text-white text-sm">{cat.name}</h4>
              </div>
              <span className="text-zinc-600 group-hover:text-zinc-300 transition-colors">→</span>
            </a>
          ))}
        </div>
      </section>

      {/* Modals */}
      <LinkAccountModal
        isOpen={isLinkModalOpen}
        onClose={() => setIsLinkModalOpen(false)}
        onVerified={handleVerified}
      />

      {selectedJobForMatch && (
        <MatchModal
          isOpen={!!selectedJobForMatch}
          onClose={() => setSelectedJobForMatch(null)}
          jobTitle={selectedJobForMatch.title}
          companyName={selectedJobForMatch.companyName}
          userStats={
            activeUser
              ? {
                  level: activeUser.player.level,
                  manual: activeUser.player.manualLabor,
                  intelligence: activeUser.player.intelligence,
                  endurance: activeUser.player.endurance,
                }
              : undefined
          }
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 text-center text-xs text-slate-500">
        <p>Torn Recruitment & Marketplace Platform is an external tool and is not affiliated with or endorsed by Torn City.</p>
        <p className="mt-2">Zero stored passwords. Real-time verification via official Torn API v2.</p>
      </footer>
    </div>
  );
}
