import React, { useRef } from 'react';
import { UserProfile } from '../types';
import { X, Share2, Download, Copy, Check, Flame, Trophy, Award, Sparkles } from 'lucide-react';
import { Language, t } from '../services/i18n';

interface SocialShareCardProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  currentLanguage: Language;
}

export const SocialShareCard: React.FC<SocialShareCardProps> = ({
  isOpen,
  onClose,
  userProfile,
  currentLanguage
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    const text = `🔥 I have a ${userProfile.unbrokenLoginDays}-day unbroken reading streak on 100Fun Reading! Max combo: ${userProfile.maxConsecutiveCorrect}. Come challenge me!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-4">
          <h2 className="text-xl font-black text-slate-900">{t('shareTitle', currentLanguage)}</h2>
          <p className="text-xs text-slate-500">{t('shareSubtitle', currentLanguage)}</p>
        </div>

        {/* Shareable Graphic Canvas Card */}
        <div className="bg-zinc-900 text-white rounded-xl p-5 shadow-xs my-3 border-2 border-zinc-900 relative">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2.5">
              <span className="text-3xl">{userProfile.avatar}</span>
              <div>
                <h3 className="font-bold text-white text-sm">{userProfile.displayName}</h3>
                <span className="text-[10px] text-zinc-400 font-bold capitalize">{userProfile.ageGroup} Scholar</span>
              </div>
            </div>

            <div className="w-8 h-8 rounded-md bg-white text-zinc-900 font-black flex items-center justify-center text-xs">
              100
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 my-3">
            <div className="bg-zinc-800 p-2.5 rounded-lg border border-zinc-700 text-center">
              <span className="text-[9px] uppercase tracking-wider text-zinc-400 block">{t('unbrokenStreakStats', currentLanguage)}</span>
              <span className="text-lg font-black text-white flex items-center justify-center gap-1 mt-0.5">
                <Flame className="w-4 h-4 fill-white" />
                {userProfile.unbrokenLoginDays} Days
              </span>
            </div>

            <div className="bg-zinc-800 p-2.5 rounded-lg border border-zinc-700 text-center">
              <span className="text-[9px] uppercase tracking-wider text-zinc-400 block">{t('maxComboStats', currentLanguage)}</span>
              <span className="text-lg font-black text-white flex items-center justify-center gap-1 mt-0.5">
                <Trophy className="w-4 h-4 fill-white" />
                {userProfile.maxConsecutiveCorrect}
              </span>
            </div>
          </div>

          <div className="bg-zinc-800 p-2 rounded-lg border border-zinc-700 flex items-center justify-between text-[10px] text-zinc-300 mt-3">
            <span>Badges Unlocked: {userProfile.badges.length}</span>
            <span className="font-bold text-white flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> {t('topLearnerBadge', currentLanguage)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 mt-4">
          <button
            onClick={handleCopyLink}
            className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs rounded-md shadow-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t('copiedMsgBtn', currentLanguage) : t('copyShareMsgBtn', currentLanguage)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
