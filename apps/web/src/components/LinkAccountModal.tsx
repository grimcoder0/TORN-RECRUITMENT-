'use client';

import React, { useState } from 'react';

interface LinkAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified?: (data: any) => void;
}

export function LinkAccountModal({ isOpen, onClose, onVerified }: LinkAccountModalProps) {
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [verifiedData, setVerifiedData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/torn/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey }),
      });

      const json = await res.json();

      if (!json.success) {
        throw new Error(json.error || 'Failed to authenticate with Torn API.');
      }

      setVerifiedData(json.data);
      if (onVerified) onVerified(json.data);
    } catch (err: any) {
      setError(err.message || 'Network error verifying Torn account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold cursor-pointer"
        >
          ✕
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Live Torn API Verification</h3>
            <p className="text-xs text-slate-400">Direct lookup via official Torn API v2</p>
          </div>
        </div>

        {!verifiedData ? (
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-zinc-800 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-zinc-200 flex items-center gap-1.5">
                <svg className="w-4 h-4 text-zinc-400 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Zero Password & Direct Live Verification
              </p>
              <p>
                Enter your Torn API key. We query Torn in real time to fetch your actual level, work stats, current company, real stars, and faction status.
              </p>
              <p className="text-slate-500">Your key is never stored in plain text and never exposed to the browser.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Your Torn API Key
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your Torn API Key (Public or Limited)..."
                required
                className="w-full h-11 px-3.5 rounded-xl bg-slate-950 border border-zinc-800 text-slate-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 text-sm font-mono"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
                {error}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-slate-300 cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-zinc-200 hover:bg-white text-zinc-950 shadow-md disabled:opacity-50 cursor-pointer transition-colors uppercase tracking-wider"
              >
                {loading ? 'Querying Torn API v2...' : 'Authenticate Live'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-medium">
              ✓ Authenticated with Torn! Live profile, real stars, and affiliations detected.
            </div>

            {/* Live Player & Affiliations Card */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2.5 text-xs">
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Player:</span>
                <span className="font-bold text-white">
                  {verifiedData.player.name} [ID: {verifiedData.player.playerId}] (Lvl {verifiedData.player.level})
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Actual Work Stats:</span>
                <span className="font-mono text-slate-200">
                  {verifiedData.player.manualLabor.toLocaleString()} MAN • {verifiedData.player.intelligence.toLocaleString()} INT • {verifiedData.player.endurance.toLocaleString()} END
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Company Affiliation:</span>
                <div className="text-right">
                  <span className={verifiedData.company.inCompany ? 'text-zinc-200 font-semibold' : 'text-slate-500'}>
                    {verifiedData.company.inCompany
                      ? `${verifiedData.company.companyName} (${verifiedData.company.position})`
                      : 'Unemployed'}
                  </span>
                  {verifiedData.company.inCompany && verifiedData.company.stars > 0 && (
                    <span className="text-zinc-400 font-mono ml-2 font-bold">
                      {'★'.repeat(verifiedData.company.stars)} ({verifiedData.company.stars} Stars)
                    </span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Faction Affiliation:</span>
                <div className="text-right">
                  <span className={verifiedData.faction.inFaction ? 'text-zinc-200 font-semibold' : 'text-rose-400 font-semibold'}>
                    {verifiedData.faction.inFaction
                      ? `${verifiedData.faction.factionName} (${verifiedData.faction.position})`
                      : 'No Faction Joined'}
                  </span>
                  {verifiedData.faction.tag && (
                    <span className="text-zinc-400 font-mono ml-1.5 font-bold">
                      [{verifiedData.faction.tag}]
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Live Suggestions based on Affiliation */}
            {verifiedData.suggestions && verifiedData.suggestions.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Recommended Next Steps
                </h4>
                {verifiedData.suggestions.map((sug: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-950 border border-zinc-800 text-xs flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-white">{sug.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{sug.description}</p>
                    </div>
                    <a
                      href={sug.link}
                      className="px-3.5 py-1.5 rounded-lg bg-zinc-200 hover:bg-white text-zinc-950 font-bold text-[11px] whitespace-nowrap transition-colors"
                    >
                      {sug.actionText} →
                    </a>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-zinc-200 hover:bg-white text-zinc-950 shadow-md cursor-pointer transition-colors"
              >
                Close & Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
