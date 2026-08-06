import React from 'react';
import { UserProfile, AgeGroup } from '../types';
import { Flame, Trophy, BookOpen, Upload, Award, RefreshCw, Zap } from 'lucide-react';

interface NavbarProps {
  userProfile: UserProfile;
  activeTab: 'quiz' | 'mistake_vault' | 'upload' | 'leaderboard' | 'badges';
  setActiveTab: (tab: 'quiz' | 'mistake_vault' | 'upload' | 'leaderboard' | 'badges') => void;
  onOpenAgeSelector: () => void;
  mistakeCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  userProfile,
  activeTab,
  setActiveTab,
  onOpenAgeSelector,
  mistakeCount
}) => {
  const getAgeLabel = (ag: AgeGroup) => {
    switch (ag) {
      case 'toddler': return 'Ages 2–5 (Toddler)';
      case 'primary': return 'Ages 6–12 (Primary)';
      case 'secondary': return 'Ages 13–18 (Secondary)';
      case 'adult': return 'Ages 19–99 (Adult)';
    }
  };

  const getAgeBadgeColor = (ag: AgeGroup) => {
    switch (ag) {
      case 'toddler': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'primary': return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'secondary': return 'bg-indigo-100 text-indigo-800 border-indigo-300';
      case 'adult': return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <header id="main-navbar" className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('quiz')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-indigo-600 to-emerald-500 flex items-center justify-center text-white font-black text-xl shadow-md">
              100
            </div>
            <div>
              <span className="text-lg font-bold text-slate-900 tracking-tight block leading-none">
                100Fun Reading
              </span>
              <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                Adaptive MCQ & Deep Learning
              </span>
            </div>
          </div>

          {/* User Profile & Age Selector Switcher */}
          <div className="flex items-center space-x-3">
            {/* Age Group Pill Button */}
            <button
              id="age-selector-pill"
              onClick={onOpenAgeSelector}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border flex items-center space-x-1.5 transition-all hover:scale-105 ${getAgeBadgeColor(userProfile.ageGroup)}`}
              title="Click to switch age profile"
            >
              <span>{userProfile.avatar}</span>
              <span className="hidden md:inline">{getAgeLabel(userProfile.ageGroup)}</span>
              <RefreshCw className="w-3 h-3 ml-0.5 opacity-70" />
            </button>

            {/* Streak Counter */}
            <div
              id="unbroken-streak-badge"
              className="bg-orange-50 border border-orange-200 text-orange-700 px-3 py-1.5 rounded-full text-xs font-bold flex items-center space-x-1"
              title={`${userProfile.unbrokenLoginDays}-day unbroken login streak!`}
            >
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
              <span>{userProfile.unbrokenLoginDays}d Streak</span>
            </div>

            {/* Max Combo */}
            <div
              id="consecutive-combo-badge"
              className="hidden lg:flex bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold items-center space-x-1"
            >
              <Zap className="w-4 h-4 text-emerald-500 fill-emerald-500" />
              <span>{userProfile.maxConsecutiveCorrect} Combo</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex space-x-1 sm:space-x-4 border-t border-slate-100 py-2 overflow-x-auto no-scrollbar">
          <button
            id="tab-quiz"
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'quiz'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Practice Quiz</span>
          </button>

          <button
            id="tab-mistake-vault"
            onClick={() => setActiveTab('mistake_vault')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap relative ${
              activeTab === 'mistake_vault'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Mistake Vault</span>
            {mistakeCount > 0 && (
              <span className="bg-rose-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">
                {mistakeCount}
              </span>
            )}
          </button>

          <button
            id="tab-upload"
            onClick={() => setActiveTab('upload')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'upload'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Syllabus & AI Upload</span>
          </button>

          <button
            id="tab-leaderboard"
            onClick={() => setActiveTab('leaderboard')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'leaderboard'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Global Leaderboard</span>
          </button>

          <button
            id="tab-badges"
            onClick={() => setActiveTab('badges')}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'badges'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Badges & Rewards</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
