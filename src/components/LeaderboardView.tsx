import React, { useState } from 'react';
import { LeaderboardEntry, AgeGroup } from '../types';
import { Trophy, Flame, Zap, Clock, ShieldCheck, Filter } from 'lucide-react';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  currentUserId: string;
  currentAgeGroup: AgeGroup;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  entries,
  currentUserId,
  currentAgeGroup
}) => {
  const [selectedAgeFilter, setSelectedAgeFilter] = useState<AgeGroup | 'all'>('all');
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'all_time'>('weekly');

  const filteredEntries = entries.filter((entry) => {
    if (selectedAgeFilter !== 'all' && entry.ageGroup !== selectedAgeFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto my-6 px-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-1">
              <Trophy className="w-4 h-4" />
              <span>Friendly Global Competition</span>
            </div>
            <h1 className="text-2xl font-black">Reading Scholars Leaderboard</h1>
            <p className="text-sm text-emerald-100 mt-1">
              Scores, unbroken streaks, and speed records verified by anti-cheat integrity checks.
            </p>
          </div>

          <div className="hidden sm:flex items-center space-x-2 bg-emerald-800/40 border border-emerald-400/30 px-3 py-1.5 rounded-xl text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Anti-Cheat Verified</span>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Age Filter */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Age:
          </span>
          {(['all', 'toddler', 'primary', 'secondary', 'adult'] as const).map((ag) => (
            <button
              key={ag}
              onClick={() => setSelectedAgeFilter(ag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors ${
                selectedAgeFilter === ag
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {ag === 'all' ? 'All Ages' : ag}
            </button>
          ))}
        </div>

        {/* Timeframe Filter */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg self-start md:self-auto">
          {(['daily', 'weekly', 'monthly', 'all_time'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2.5 py-1 rounded-md text-xs font-bold capitalize transition-colors ${
                timeframe === tf ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {tf.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {filteredEntries.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-sm">
            No leaderboard entries found for this category yet. Be the first to complete a quiz session!
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredEntries.map((entry, index) => {
              const isCurrentUser = entry.userId === currentUserId || entry.isCurrentUser;
              const rankColor =
                index === 0
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : index === 1
                  ? 'bg-slate-100 text-slate-800 border-slate-300'
                  : index === 2
                  ? 'bg-orange-100 text-orange-800 border-orange-300'
                  : 'bg-slate-50 text-slate-600 border-slate-200';

              return (
                <div
                  key={entry.id}
                  className={`p-4 flex items-center justify-between transition-colors ${
                    isCurrentUser ? 'bg-indigo-50/70 border-l-4 border-l-indigo-600' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    {/* Rank Badge */}
                    <span className={`w-8 h-8 rounded-full border font-black text-sm flex items-center justify-center shrink-0 ${rankColor}`}>
                      {index + 1}
                    </span>

                    {/* Avatar & Name */}
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{entry.avatar}</span>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                          {entry.displayName}
                          {isCurrentUser && (
                            <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                              YOU
                            </span>
                          )}
                        </h4>
                        <span className="text-xs text-slate-400 capitalize">
                          {entry.ageGroup} • {entry.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex items-center space-x-6 text-right">
                    {/* Streak */}
                    <div className="hidden sm:block">
                      <span className="text-xs text-slate-400 block">Streak</span>
                      <span className="text-xs font-bold text-orange-600 flex items-center gap-0.5 justify-end">
                        <Flame className="w-3.5 h-3.5 fill-orange-500" /> {entry.consecutiveStreak}
                      </span>
                    </div>

                    {/* Speed */}
                    <div className="hidden md:block">
                      <span className="text-xs text-slate-400 block">Time</span>
                      <span className="text-xs font-semibold text-slate-600 flex items-center gap-0.5 justify-end">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> {entry.fastestTimeSec}s
                      </span>
                    </div>

                    {/* Total Score */}
                    <div>
                      <span className="text-xs text-slate-400 block">Score</span>
                      <span className="text-sm font-black text-emerald-600">
                        {entry.score.toLocaleString()} pts
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
