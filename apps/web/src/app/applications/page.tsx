'use client';

import React, { useState } from 'react';

export default function ApplicationsPage() {
  const [filter, setFilter] = useState('ALL');

  const applications = [
    {
      id: 'app-101',
      title: 'Offshore Drilling Specialist',
      organization: 'Apex Petroleum Corp (10★ Oil Rig)',
      type: 'COMPANY',
      directorOrLeader: 'ShadowBroker [2841920]',
      salaryOffered: '$2,500,000 / day',
      status: 'INTEREST REGISTERED',
      appliedAt: '2 hours ago',
      tornInstruction: 'Visit the official Torn Company page to submit your in-game application. Director has been alerted.',
      tornLink: 'https://www.torn.com/companies.php?step=profile&ID=84920',
    },
    {
      id: 'app-102',
      title: 'Ranked War Specialist',
      organization: 'Omega Syndicate [OMEGA]',
      type: 'FACTION',
      directorOrLeader: 'ApexWarlord [104921]',
      salaryOffered: 'War Pay + Cache Cuts',
      status: 'UNDER REVIEW BY LEADER',
      appliedAt: '1 day ago',
      tornInstruction: 'Leader viewed your stats match. Reach out on Torn mail or Discord to coordinate war loadout.',
      tornLink: 'https://www.torn.com/factions.php?step=profile&ID=12044',
    },
    {
      id: 'app-103',
      title: 'Confectionery Logistics',
      organization: 'Sugar Rush Delights (10★ Sweet Shop)',
      type: 'COMPANY',
      directorOrLeader: 'CandyQueen [1940121]',
      salaryOffered: '$1,800,000 / day',
      status: 'OFFER ACCEPTED',
      appliedAt: '3 days ago',
      tornInstruction: 'Hired in Torn! Active employment detected by sync engine.',
      tornLink: 'https://www.torn.com/companies.php?step=profile&ID=91024',
    },
  ];

  const filtered = applications.filter((app) => {
    if (filter === 'COMPANY' && app.type !== 'COMPANY') return false;
    if (filter === 'FACTION' && app.type !== 'FACTION') return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 text-xs font-mono mb-2">
              Application & Interest Tracking
            </div>
            <h1 className="text-3xl font-black text-white uppercase">Your Applications & Interest</h1>
            <p className="text-sm text-zinc-400 mt-1">
              Track your expressions of interest and official Torn application routes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex rounded-xl bg-zinc-900 border border-zinc-800 p-1">
              <button
                onClick={() => setFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                  filter === 'ALL' ? 'bg-zinc-200 text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('COMPANY')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                  filter === 'COMPANY' ? 'bg-zinc-200 text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Companies
              </button>
              <button
                onClick={() => setFilter('FACTION')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                  filter === 'FACTION' ? 'bg-zinc-200 text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Factions
              </button>
            </div>

            <a
              href="/"
              className="h-10 px-4 flex items-center rounded-xl text-xs font-semibold border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
            >
              ← Home
            </a>
          </div>
        </div>

        {/* Section 26 Clarification Banner */}
        <div className="p-4 rounded-2xl bg-[#121316] border border-[#222328] text-xs space-y-1">
          <p className="font-bold text-zinc-200 flex items-center gap-2">
            <svg className="w-4 h-4 text-zinc-400 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Native Application Protocol (Master Spec Section 26)
          </p>
          <p className="text-zinc-400">
            Platform applications represent tracked interest and matching between players and directors/leaders. Official in-game joining is completed through Torn's native interface using the direct links provided below.
          </p>
        </div>

        <div className="space-y-4">
          {filtered.map((app) => (
            <div
              key={app.id}
              className="p-6 rounded-2xl bg-[#121316] border border-[#222328] hover:border-zinc-700 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-zinc-800 text-zinc-200 border border-zinc-700">
                    {app.status}
                  </span>
                  <span className="text-xs text-zinc-500 font-mono">Submitted: {app.appliedAt}</span>
                </div>
                <span className="text-xs font-bold text-zinc-100 font-mono">{app.salaryOffered}</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">{app.title}</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  <span className="text-zinc-200 font-semibold">{app.organization}</span> • Contact: {app.directorOrLeader}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#090a0c] border border-[#1f2026] text-xs text-zinc-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <p>{app.tornInstruction}</p>
                <a
                  href={app.tornLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-zinc-200 hover:bg-white text-zinc-950 whitespace-nowrap shadow-sm transition-colors uppercase tracking-wider"
                >
                  Complete in Torn ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
