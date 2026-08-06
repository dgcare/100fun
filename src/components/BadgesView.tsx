import React from 'react';
import { Badge, UserProfile } from '../types';
import { INITIAL_BADGES } from '../data/initialBadges';
import { Award, Lock, CheckCircle2, Flame, Trophy, Share2 } from 'lucide-react';
import { Language, t } from '../services/i18n';

interface BadgesViewProps {
  userProfile: UserProfile;
  onOpenSocialShare: () => void;
  currentLanguage: Language;
}

export const BadgesView: React.FC<BadgesViewProps> = ({
  userProfile,
  onOpenSocialShare,
  currentLanguage
}) => {
  const unlockedSet = new Set(userProfile.badges);

  return (
    <div className="max-w-3xl mx-auto my-6 px-4">
      {/* Header Banner */}
      <div className="bg-zinc-900 rounded-xl p-5 text-white shadow-xs mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-black">{t('badgesBannerTitle', currentLanguage)}</h1>
          </div>

          <button
            onClick={onOpenSocialShare}
            className="px-4 py-2 bg-white text-zinc-900 hover:bg-zinc-100 font-bold text-xs rounded-md shadow-xs flex items-center space-x-1.5 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{t('shareTrophyCardBtn', currentLanguage)}</span>
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-white p-3 rounded-lg border-2 border-zinc-200 text-center">
          <span className="text-[10px] font-bold text-zinc-500 uppercase block">{t('unlockedStats', currentLanguage)}</span>
          <span className="text-xl font-black text-zinc-900">
            {unlockedSet.size} / {INITIAL_BADGES.length}
          </span>
        </div>

        <div className="bg-white p-3 rounded-lg border-2 border-zinc-200 text-center">
          <span className="text-[10px] font-bold text-zinc-500 uppercase block">{t('unbrokenStreakStats', currentLanguage)}</span>
          <span className="text-xl font-black text-zinc-900 flex items-center justify-center gap-1">
            <Flame className="w-4 h-4 fill-zinc-900" />
            {userProfile.unbrokenLoginDays}d
          </span>
        </div>

        <div className="bg-white p-3 rounded-lg border-2 border-zinc-200 text-center">
          <span className="text-[10px] font-bold text-zinc-500 uppercase block">{t('maxComboStats', currentLanguage)}</span>
          <span className="text-xl font-black text-zinc-900">
            {userProfile.maxConsecutiveCorrect}
          </span>
        </div>

        <div className="bg-white p-3 rounded-lg border-2 border-zinc-200 text-center">
          <span className="text-[10px] font-bold text-zinc-500 uppercase block">{t('readingTimeStats', currentLanguage)}</span>
          <span className="text-xl font-black text-zinc-900">
            {Math.round(userProfile.totalReadingTimeSec / 60)}m
          </span>
        </div>
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {INITIAL_BADGES.map((badge) => {
          const isUnlocked = unlockedSet.has(badge.id);

          return (
            <div
              key={badge.id}
              className={`p-3.5 rounded-lg border-2 transition-all flex items-start space-x-3 ${
                isUnlocked
                  ? 'bg-white border-zinc-900 shadow-xs'
                  : 'bg-zinc-50 border-zinc-200 opacity-40'
              }`}
            >
              <div className="w-10 h-10 rounded-md bg-zinc-900 text-white flex items-center justify-center text-lg shrink-0">
                {badge.icon}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-zinc-900 text-xs">{badge.name}</h4>
                  {isUnlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-zinc-900 shrink-0" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  )}
                </div>
                <p className="text-[10px] font-medium text-zinc-500 mt-0.5">{badge.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
