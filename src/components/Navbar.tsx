import React, { useState } from 'react';
import { UserProfile, AgeGroup } from '../types';
import { Flame, Trophy, BookOpen, Upload, Award, RefreshCw, Menu, X } from 'lucide-react';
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            <div className="w-8 h-8 rounded-md bg-zinc-900 flex items-center justify-center text-white font-black text-xs tracking-tighter">
              MC
            </div>
            <span className="text-base font-black text-zinc-900 tracking-tight">
              {t('appTitle', currentLanguage)}
            </span>
          </div>

          {/* User Profile, Controls & Hamburger Button */}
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

            {/* Language Switcher - FLAG ONLY */}
            <button
              id="language-switcher-btn"
              onClick={handleCycleLanguage}
              className="bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-900 px-2 py-1 rounded-md text-sm font-bold flex items-center justify-center transition-all cursor-pointer"
              title={currentLangOption.name}
            >
              <span className="text-base leading-none">{currentLangOption.flag}</span>
            </button>

            {/* Hamburger Menu Toggle Button */}
            <button
              id="hamburger-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="bg-zinc-900 text-white hover:bg-zinc-800 p-1.5 rounded-md transition-all cursor-pointer flex items-center justify-center"
              title="Menu"
            >
              {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Hamburger Menu Dropdown Overlay */}
      {isMenuOpen && (
        <div className="border-t border-zinc-200 bg-white py-2 px-4 shadow-lg animate-fade-in">
          <div className="flex flex-col space-y-1 max-w-3xl mx-auto">
            <button
              id="tab-quiz"
              onClick={() => { setActiveTab('quiz'); setIsMenuOpen(false); }}
              className={`flex items-center space-x-2.5 px-3 py-2 rounded-md text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'quiz' ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{t('tabQuiz', currentLanguage)}</span>
            </button>

            <button
              id="tab-mistake-vault"
              onClick={() => { setActiveTab('mistake_vault'); setIsMenuOpen(false); }}
              className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'mistake_vault' ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <RefreshCw className="w-4 h-4" />
                <span>{t('tabMistakeVault', currentLanguage)}</span>
              </div>
              {mistakeCount > 0 && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                  activeTab === 'mistake_vault' ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white'
                }`}>
                  {mistakeCount}
                </span>
              )}
            </button>

            <button
              id="tab-upload"
              onClick={() => { setActiveTab('upload'); setIsMenuOpen(false); }}
              className={`flex items-center space-x-2.5 px-3 py-2 rounded-md text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'upload' ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>{t('tabUpload', currentLanguage)}</span>
            </button>

            <button
              id="tab-leaderboard"
              onClick={() => { setActiveTab('leaderboard'); setIsMenuOpen(false); }}
              className={`flex items-center space-x-2.5 px-3 py-2 rounded-md text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'leaderboard' ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>{t('tabLeaderboard', currentLanguage)}</span>
            </button>

            <button
              id="tab-badges"
              onClick={() => { setActiveTab('badges'); setIsMenuOpen(false); }}
              className={`flex items-center space-x-2.5 px-3 py-2 rounded-md text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'badges' ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>{t('tabBadges', currentLanguage)}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

