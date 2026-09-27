'use client';

import React from 'react';

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      type: 'NEW_MATCH',
      title: 'New 10★ Company Match Found!',
      message: 'Apex Petroleum Corp (Oil Rig) has 2 vacancies that match your work stats (52k MAN, 65k END).',
      time: '15 minutes ago',
      unread: true,
      svg: (
        <svg className="w-5 h-5 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      link: '/jobs',
    },
    {
      id: 2,
      type: 'OFFER_RECEIVED',
      title: 'Counter Offer Received on Marketplace Listing',
      message: 'FireBrand [840192] countered your offer for Phoenix Resurgence [PHX] with $1,150,000,000.',
      time: '1 hour ago',
      unread: true,
      svg: (
        <svg className="w-5 h-5 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      link: '/marketplace',
    },
    {
      id: 3,
      type: 'WATCHLIST_UPDATE',
      title: 'Tracked Organization Opening Detected',
      message: 'Sugar Rush Delights (Sweet Shop) has opened 1 new spot.',
      time: '3 hours ago',
      unread: false,
      svg: (
        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      link: '/companies',
    },
    {
      id: 4,
      type: 'APPLICATION_UPDATE',
      title: 'Application Status Updated',
      message: 'Director ShadowBroker has marked your interest as UNDER REVIEW.',
      time: 'Yesterday',
      unread: false,
      svg: (
        <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      link: '/applications',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h1 className="text-2xl font-black text-white uppercase">Notifications</h1>
            <p className="text-xs text-zinc-400">Real-time alerts for vacancy matches, offer counters, and application updates</p>
          </div>
          <a
            href="/"
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
          >
            ← Back to Home
          </a>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <a
              key={n.id}
              href={n.link}
              className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 block ${
                n.unread
                  ? 'bg-[#121316] border-zinc-700 shadow-md'
                  : 'bg-[#0c0d10] border-[#1f2026] hover:border-zinc-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">{n.svg}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-white">{n.title}</h3>
                    {n.unread && (
                      <span className="w-2 h-2 rounded-full bg-zinc-200 animate-pulse" />
                    )}
                  </div>
                  <p className="text-xs text-zinc-300 mt-1">{n.message}</p>
                  <span className="text-[10px] text-zinc-500 font-mono mt-2 block">{n.time}</span>
                </div>
              </div>

              <span className="text-xs font-bold text-zinc-300 hover:text-white whitespace-nowrap pt-1 uppercase tracking-wider">
                View →
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
