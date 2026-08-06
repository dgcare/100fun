import React from 'react';
import { Badge, UserProfile } from '../types';
import { INITIAL_BADGES } from '../data/initialBadges';
import { Award, Lock, CheckCircle2, Flame, Trophy, Share2 } from 'lucide-react';

interface BadgesViewProps {
  userProfile: UserProfile;
  onOpenSocialShare: () => void;
}

export const BadgesView: React.FC<BadgesViewProps> = ({
  userProfile,
  onOpenSocialShare
}) => {
  const unlockedSet = new Set(userProfile.badges);

  return (
    <div className="max-w-4xl mx-auto my-6 px-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-emerald-600 rounded-2xl p-6 text-white shadow-xl mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-purple-200 text-xs font-bold uppercase tracking-wider mb-1">
              <Award className="w-4 h-4" />
              <span>Gamified Rewards & Achievements</span>
            </div>
            <h1 className="text-2xl font-black">Badges & Trophies</h1>
            <p className="text-sm text-purple-100 mt-1">
              Earn badges for unbroken login streaks, consecutive correct answers, and mastering mistake vaults!
            </p>
          </div>

          <button
            onClick={onOpenSocialShare}
            className="px-5 py-3 bg-white text-purple-900 hover:bg-purple-50 font-bold rounded-xl shadow-lg flex items-center space-x-2 self-start sm:self-auto transition-transform active:scale-95"
          >
            <Share2 className="w-4 h-4 text-purple-600" />
            <span>Share My Trophy Card</span>
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center">
          <span className="text-xs font-bold text-slate-400 uppercase block">Unlocked</span>
          <span className="text-2xl font-black text-purple-600">
            {unlockedSet.size} / {INITIAL_BADGES.length}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center">
          <span className="text-xs font-bold text-slate-400 uppercase block">Unbroken Streak</span>
          <span className="text-2xl font-black text-orange-500 flex items-center justify-center gap-1">
            <Flame className="w-6 h-6 fill-orange-500" />
            {userProfile.unbrokenLoginDays}d
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center">
          <span className="text-xs font-bold text-slate-400 uppercase block">Max Combo</span>
          <span className="text-2xl font-black text-emerald-600">
            {userProfile.maxConsecutiveCorrect}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center">
          <span className="text-xs font-bold text-slate-400 uppercase block">Reading Time</span>
          <span className="text-2xl font-black text-indigo-600">
            {Math.round(userProfile.totalReadingTimeSec / 60)}m
          </span>
        </div>
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {INITIAL_BADGES.map((badge) => {
          const isUnlocked = unlockedSet.has(badge.id);

          return (
            <div
              key={badge.id}
              className={`p-5 rounded-2xl border transition-all flex items-start space-x-4 ${
                isUnlocked
                  ? 'bg-white border-purple-300 shadow-md ring-1 ring-purple-500/20'
                  : 'bg-slate-50 border-slate-200 opacity-60'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 shadow-xs bg-gradient-to-tr ${badge.color}`}>
                {badge.icon}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{badge.name}</h4>
                  {isUnlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>

                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {badge.description}
                </p>

                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 inline-block mt-2">
                  {badge.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
