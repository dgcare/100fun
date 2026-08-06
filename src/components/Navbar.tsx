import React from 'react';
import { UserProfile, AgeGroup } from '../types';
import { Flame, Trophy, BookOpen, Upload, Award, RefreshCw, Zap, Globe } from 'lucide-react';
import { Language, LANGUAGE_OPTIONS, t } from '../services/i18n';

interface NavbarProps {
  userProfile: UserProfile;
  activeTab: 'quiz' | 'mistake_vault' | 'upload' | 'leaderboard' | 'badges';
  setActiveTab: (tab: 'quiz' | 'mistake_vault' | 'upload' | 'leaderboard' | 'badges') => void;
  onOpenAgeSelector: () => void;
  mistakeCount: number;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  userProfile,
  activeTab,
  setActiveTab,
  onOpenAgeSelector,
  mistakeCount,
  currentLanguage,
  onLanguageChange
}) => {
  const getAgeLabel = (ag: AgeGroup) => {
    switch (ag) {
      case 'toddler': return t('toddlerRange', currentLanguage);
      case 'primary': return t('primaryRange', currentLanguage);
      case 'secondary': return t('secondaryRange', currentLanguage);
      case 'adult': return t('adultRange', currentLanguage);
    }
  };

  const currentLangOption = LANGUAGE_OPTIONS.find((l) => l.code === currentLanguage) || LANGUAGE_OPTIONS[0];

  const handleCycleLanguage = () => {
    if (currentLanguage === 'zh-HK') onLanguageChange('zh-CN');
    else if (currentLanguage === 'zh-CN') onLanguageChange('en-GB');
    else onLanguageChange('zh-HK');
  };

  return (
    <header id="main-navbar" className="bg-white border-b border-zinc-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => setActiveTab('quiz')}>
            <div className="w-8 h-8 rounded-md bg-zinc-900 flex items-center justify-center text-white font-black text-sm tracking-tighter">
              100
            </div>
            <span className="text-base font-black text-zinc-900 tracking-tight">
              {t('appTitle', currentLanguage)}
            </span>
          </div>

          {/* User Profile & Language Switcher */}
          <div className="flex items-center space-x-2">
            {/* Age Group Button */}
            <button
              id="age-selector-pill"
              onClick={onOpenAgeSelector}
              className="px-2.5 py-1 rounded-md text-xs font-bold bg-zinc-100 text-zinc-900 border border-zinc-200 hover:bg-zinc-200 flex items-center space-x-1 transition-all cursor-pointer"
              title={t('switchAgeProfileTooltip', currentLanguage)}
            >
              <span>{userProfile.avatar}</span>
              <span className="hidden sm:inline">{getAgeLabel(userProfile.ageGroup)}</span>
              <RefreshCw className="w-3 h-3 opacity-60 ml-0.5" />
            </button>

            {/* Streak Counter */}
            <div
              id="unbroken-streak-badge"
              className="bg-zinc-900 text-white px-2.5 py-1 rounded-md text-xs font-bold flex items-center space-x-1"
            >
              <Flame className="w-3.5 h-3.5 fill-white text-white" />
              <span>{userProfile.unbrokenLoginDays}d</span>
            </div>

            {/* Language Switcher */}
            <button
              id="language-switcher-btn"
              onClick={handleCycleLanguage}
              className="bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-900 px-2.5 py-1 rounded-md text-xs font-bold flex items-center space-x-1 transition-all cursor-pointer"
            >
              <span>{currentLangOption.flag}</span>
              <span>{currentLangOption.shortLabel}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 border-t border-zinc-100 py-1.5 overflow-x-auto no-scrollbar">
          <button
            id="tab-quiz"
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t('tabQuiz', currentLanguage)}</span>
          </button>

          <button
            id="tab-mistake-vault"
            onClick={() => setActiveTab('mistake_vault')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'mistake_vault'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t('tabMistakeVault', currentLanguage)}</span>
            {mistakeCount > 0 && (
              <span className="bg-white text-zinc-900 text-[10px] px-1.5 py-0.2 rounded-full font-black border border-zinc-300">
                {mistakeCount}
              </span>
            )}
          </button>

          <button
            id="tab-upload"
            onClick={() => setActiveTab('upload')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'upload'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{t('tabUpload', currentLanguage)}</span>
          </button>

          <button
            id="tab-leaderboard"
            onClick={() => setActiveTab('leaderboard')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'leaderboard'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>{t('tabLeaderboard', currentLanguage)}</span>
          </button>

          <button
            id="tab-badges"
            onClick={() => setActiveTab('badges')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'badges'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>{t('tabBadges', currentLanguage)}</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

