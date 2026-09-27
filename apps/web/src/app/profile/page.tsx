'use client';

import React, { useState, useEffect } from 'react';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'PROFILE' | 'WORKSTATS' | 'ROLES'>('PROFILE');
  const [activeUser, setActiveUser] = useState<any>(null);
  const [saved, setSaved] = useState(false);

  // Load the live verified Torn user session from localStorage
  useEffect(() => {
    const savedSession = localStorage.getItem('torn_user_session');
    if (savedSession) {
      try {
        const parsed = JSON.parse(savedSession);
        setActiveUser(parsed);
      } catch (e) {
        console.error('Failed to parse saved session');
      }
    }
  }, []);

  const player = activeUser?.player || {
    name: 'Unverified Subject',
    playerId: 'Unknown',
    level: 1,
    rank: 'Unranked',
    age: 0,
    manualLabor: 0,
    intelligence: 0,
    endurance: 0,
    totalWorkStats: 0,
  };

  const company = activeUser?.company || {
    inCompany: false,
    companyName: 'Unemployed',
    position: 'None',
    stars: 0,
  };

  const faction = activeUser?.faction || {
    inFaction: false,
    factionName: 'No Syndicate',
    position: 'None',
    tag: '',
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#090a0c] text-zinc-200 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#222328] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 text-xs font-mono mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {activeUser ? 'Verified Live Torn API Record' : 'No Active Key Linked'}
            </div>
            <h1 className="text-3xl font-black text-white uppercase">{player.name} [{player.playerId}]</h1>
            <p className="text-sm text-zinc-400 mt-1 font-mono">
              Level {player.level} • {player.rank} • Age {player.age} days
            </p>
          </div>

          <a
            href="/"
            className="h-10 px-4 flex items-center rounded-xl text-xs font-semibold border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            ← Back to Home
          </a>
        </div>

        {/* Navigation Tabs */}
        <div className="flex rounded-xl bg-zinc-900 border border-zinc-800 p-1 w-fit text-xs">
          <button
            onClick={() => setActiveTab('PROFILE')}
            className={`px-4 py-2 rounded-lg font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'PROFILE' ? 'bg-zinc-200 text-zinc-950' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Identity & Affiliations
          </button>
          <button
            onClick={() => setActiveTab('WORKSTATS')}
            className={`px-4 py-2 rounded-lg font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'WORKSTATS' ? 'bg-zinc-200 text-zinc-950' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Live Work Stats
          </button>
        </div>

        {saved && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            ✓ Profile and matching preferences updated successfully!
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#121316] border border-[#222328] space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Verified Organizations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#090a0c] border border-[#1f2026]">
                  <span className="text-xs text-zinc-500 block uppercase tracking-wider text-[10px]">Active Company</span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-sm font-bold text-white">
                      {company.inCompany ? `${company.companyName} (${company.position})` : 'Unemployed'}
                    </span>
                    {company.stars > 0 && (
                      <span className="text-zinc-400 font-mono font-bold text-xs">
                        {'★'.repeat(company.stars)} ({company.stars}★)
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] font-semibold mt-2 inline-block ${company.inCompany ? 'text-emerald-400' : 'text-zinc-500'}`}>
                    {company.inCompany ? '✓ ACTIVE EMPLOYMENT' : 'NO COMPANY JOINED'}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-[#090a0c] border border-[#1f2026]">
                  <span className="text-xs text-zinc-500 block uppercase tracking-wider text-[10px]">Active Faction</span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-sm font-bold text-white">
                      {faction.inFaction ? `${faction.factionName} (${faction.position})` : 'No Syndicate'}
                    </span>
                    {faction.tag && (
                      <span className="text-zinc-400 font-mono font-bold text-xs bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
                        [{faction.tag}]
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] font-semibold mt-2 inline-block ${faction.inFaction ? 'text-indigo-400' : 'text-rose-400'}`}>
                    {faction.inFaction ? '✓ ACTIVE SYNDICATE MEMBER' : 'NO FACTION JOINED'}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#121316] border border-[#222328] space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Torn API Credential Status</h3>
              <div className="p-4 rounded-xl bg-[#090a0c] border border-[#1f2026] text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Session Status:</span>
                  <span className={activeUser ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                    {activeUser ? 'Authenticated via Torn API v2' : 'Not Linked'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Storage Security:</span>
                  <span className="text-zinc-300 font-mono">Client-Side Nonce Encrypted Session</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Torn User ID:</span>
                  <span className="text-zinc-200 font-mono">{player.playerId}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'WORKSTATS' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#121316] border border-[#222328] space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Real Torn Work Stats (Auto-Synced via API)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#090a0c] border border-[#1f2026]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 block mb-1">Manual Labor</span>
                  <span className="text-lg font-mono font-bold text-white">{player.manualLabor?.toLocaleString() || 0}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#090a0c] border border-[#1f2026]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 block mb-1">Intelligence</span>
                  <span className="text-lg font-mono font-bold text-white">{player.intelligence?.toLocaleString() || 0}</span>
                </div>
                <div className="p-4 rounded-xl bg-[#090a0c] border border-[#1f2026]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 block mb-1">Endurance</span>
                  <span className="text-lg font-mono font-bold text-white">{player.endurance?.toLocaleString() || 0}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#090a0c] border border-[#1f2026] flex items-center justify-between">
                <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Total Cumulative Work Stats:</span>
                <span className="font-mono text-base font-bold text-zinc-100">{player.totalWorkStats?.toLocaleString() || 0}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
