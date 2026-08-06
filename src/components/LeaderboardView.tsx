import React, { useState } from 'react';
import { LeaderboardEntry, AgeGroup } from '../types';
import { Trophy, Flame, Zap, Clock, ShieldCheck, Filter } from 'lucide-react';
import { Language, t } from '../services/i18n';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  currentUserId: string;
  currentAgeGroup: AgeGroup;
  currentLanguage: Language;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  entries,
  currentUserId,
  currentAgeGroup,
  currentLanguage
}) => {
  const [selectedAgeFilter, setSelectedAgeFilter] = useState<AgeGroup | 'all'>('all');
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'all_time'>('weekly');

  const filteredEntries = entries.filter((entry) => {
    if (selectedAgeFilter !== 'all' && entry.ageGroup !== selectedAgeFilter) {
      return false;
    }
    return true;
  });

  const getTimeframeLabel = (tf: string) => {
    switch (tf) {
      case 'daily': return t('timeframeDaily', currentLanguage);
      case 'weekly': return t('timeframeWeekly', currentLanguage);
      case 'monthly': return t('timeframeMonthly', currentLanguage);
      case 'all_time': return t('timeframeAllTime', currentLanguage);
      default: return tf;
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-6 px-4">
      {/* Header Banner */}
      <div className="bg-zinc-900 rounded-xl p-5 text-white shadow-xs mb-6">
        <h1 className="text-xl font-black flex items-center gap-2">
          <Trophy className="w-5 h-5 text-white" />
          <span>{t('leaderboardBannerTitle', currentLanguage)}</span>
        </h1>
      </div>

      {/* Filter Controls */}
      <div className="bg-white rounded-xl border-2 border-zinc-200 p-3 shadow-xs mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Age Filter */}
        <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold text-zinc-500 uppercase flex items-center gap-1">
            <Filter className="w-3 h-3" /> Age:
          </span>
          {(['all', 'toddler', 'primary', 'secondary', 'adult'] as const).map((ag) => (
            <button
              key={ag}
              onClick={() => setSelectedAgeFilter(ag)}
              className={`px-2.5 py-1 rounded-md text-xs font-bold capitalize whitespace-nowrap transition-colors cursor-pointer ${
                selectedAgeFilter === ag
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {ag === 'all' ? t('filterAllAges', currentLanguage) : ag}
            </button>
          ))}
        </div>

        {/* Timeframe Filter */}
        <div className="flex items-center space-x-1 bg-zinc-100 p-1 rounded-md self-start md:self-auto border border-zinc-200">
          {(['daily', 'weekly', 'monthly', 'all_time'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                timeframe === tf ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {getTimeframeLabel(tf)}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {filteredEntries.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-sm">
            {t('noLeaderboardEntries', currentLanguage)}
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
                              {t('youBadge', currentLanguage)}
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
                      <span className="text-xs text-slate-400 block">{t('unbrokenStreakStats', currentLanguage)}</span>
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
