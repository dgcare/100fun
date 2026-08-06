import React, { useRef } from 'react';
import { UserProfile } from '../types';
import { X, Share2, Download, Copy, Check, Flame, Trophy, Award, Sparkles } from 'lucide-react';

interface SocialShareCardProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
}

export const SocialShareCard: React.FC<SocialShareCardProps> = ({
  isOpen,
  onClose,
  userProfile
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
          <h2 className="text-xl font-black text-slate-900">Share Your Achievement</h2>
          <p className="text-xs text-slate-500">Post your streak card on social media or send to friends!</p>
        </div>

        {/* Shareable Graphic Canvas Card */}
        <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl my-4 border border-indigo-800/50 relative overflow-hidden">
          {/* Background Ambient Glow */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/20 rounded-full blur-xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-xl pointer-events-none"></div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <span className="text-4xl">{userProfile.avatar}</span>
              <div>
                <h3 className="font-bold text-white text-base">{userProfile.displayName}</h3>
                <span className="text-xs text-indigo-300 font-semibold capitalize">{userProfile.ageGroup} Scholar</span>
              </div>
            </div>

            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-900 font-black flex items-center justify-center text-sm shadow-md">
              100
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 my-4">
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/10 text-center">
              <span className="text-[10px] uppercase tracking-wider text-slate-300 block">Unbroken Streak</span>
              <span className="text-2xl font-black text-amber-400 flex items-center justify-center gap-1 mt-0.5">
                <Flame className="w-5 h-5 fill-amber-400" />
                {userProfile.unbrokenLoginDays} Days
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/10 text-center">
              <span className="text-[10px] uppercase tracking-wider text-slate-300 block">Max Combo</span>
              <span className="text-2xl font-black text-emerald-400 flex items-center justify-center gap-1 mt-0.5">
                <Trophy className="w-5 h-5 fill-emerald-400" />
                {userProfile.maxConsecutiveCorrect}
              </span>
            </div>
          </div>

          <div className="bg-indigo-900/50 p-3 rounded-xl border border-indigo-700/50 flex items-center justify-between text-xs text-indigo-200 mt-4">
            <span>Badges Unlocked: {userProfile.badges.length}</span>
            <span className="font-bold text-amber-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Top 5% Learner
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 mt-6">
          <button
            onClick={handleCopyLink}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Share Text!' : 'Copy Share Message'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
