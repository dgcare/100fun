import React, { useState, useEffect } from 'react';
import { UserProfile, AgeGroup, Question, SyllabusUpload } from './types';
import { StorageService } from './services/storage';
import { getAgeQuestionBank } from './data/ageQuestionBanks';
import { Language, t } from './services/i18n';
import { Navbar } from './components/Navbar';
import { AgeSelector } from './components/AgeSelector';
import { QuizCard } from './components/QuizCard';
import { MistakeVaultView } from './components/MistakeVaultView';
import { LeaderboardView } from './components/LeaderboardView';
import { UploadSyllabusView } from './components/UploadSyllabusView';
import { BadgesView } from './components/BadgesView';
import { SocialShareCard } from './components/SocialShareCard';
import { DailyReminderBanner } from './components/DailyReminderBanner';
import { useQuizEngine } from './hooks/useQuizEngine';
import { useAntiCheat } from './hooks/useAntiCheat';
import { Play, Sparkles, Trophy, BookOpen, RefreshCw, Zap, ShieldCheck } from 'lucide-react';

export default function App() {
  const [userProfile, setUserProfile] = useState<UserProfile>(() => StorageService.getUserProfile());
  const [activeTab, setActiveTab] = useState<'quiz' | 'mistake_vault' | 'upload' | 'leaderboard' | 'badges'>('quiz');
  const [isAgeSelectorOpen, setIsAgeSelectorOpen] = useState(false);
  const [isSocialShareOpen, setIsSocialShareOpen] = useState(false);
  const [mistakeVault, setMistakeVault] = useState(() => StorageService.getMistakeVault());
  const [syllabusUploads, setSyllabusUploads] = useState<SyllabusUpload[]>(() => StorageService.getSyllabusUploads());

  const currentLanguage: Language = userProfile.language || 'zh-HK';

  const handleLanguageChange = (lang: Language) => {
    const updated = { ...userProfile, language: lang };
    StorageService.saveUserProfile(updated);
    setUserProfile(updated);
  };

  const {
    session,
    selectedOption,
    isAnswerSubmitted,
    unfocusViolations,
    startQuiz,
    submitAnswer,
    nextQuestion,
    logUnfocusViolation
  } = useQuizEngine(userProfile);

  // Anti-cheat listener active during quiz
  useAntiCheat(!!session && !session.isCompleted, () => {
    logUnfocusViolation();
  });

  // Sync profile & vault when changes occur
  const refreshUserData = () => {
    setUserProfile(StorageService.getUserProfile());
    setMistakeVault(StorageService.getMistakeVault());
  };

  const handleSelectAgeGroup = (ageGroup: AgeGroup, title: string, age: number) => {
    const updated = {
      ...userProfile,
      ageGroup,
      age,
      displayName: `${title} Learner`
    };
    StorageService.saveUserProfile(updated);
    setUserProfile(updated);
  };

  const handleStartAdaptiveQuiz = () => {
    const questions = getAgeQuestionBank(userProfile.ageGroup, currentLanguage);
    startQuiz(questions, userProfile.ageGroup, t('startAdaptiveQuiz', currentLanguage), 'adaptive');
  };

  const handleStartSpeedDrill = () => {
    const questions = getAgeQuestionBank(userProfile.ageGroup, currentLanguage);
    startQuiz(questions, userProfile.ageGroup, t('startSpeedDrill', currentLanguage), 'speed_drill');
  };

  const handleStartRedoSession = (questions: Question[]) => {
    setActiveTab('quiz');
    startQuiz(questions, userProfile.ageGroup, t('tabMistakeVault', currentLanguage), 'mistake_redo');
  };

  const handleStartQuizFromSyllabus = (questions: Question[], title: string) => {
    setActiveTab('quiz');
    startQuiz(questions, userProfile.ageGroup, title, 'past_paper');
  };

  const handleSyllabusCreated = (newSyllabus: SyllabusUpload) => {
    StorageService.saveSyllabusUpload(newSyllabus);
    setSyllabusUploads(StorageService.getSyllabusUploads());
  };

  const handleUpdateReminder = (enabled: boolean, time: string) => {
    const updated = {
      ...userProfile,
      customRemindersEnabled: enabled,
      reminderTime: time
    };
    StorageService.saveUserProfile(updated);
    setUserProfile(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar
        userProfile={userProfile}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAgeSelector={() => setIsAgeSelectorOpen(true)}
        mistakeCount={mistakeVault.length}
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        
        {/* Daily Streak Reminder Banner */}
        <DailyReminderBanner
          userProfile={userProfile}
          onUpdateReminder={handleUpdateReminder}
          currentLanguage={currentLanguage}
        />

        {/* TAB 1: PRACTICE QUIZ VIEW */}
        {activeTab === 'quiz' && (
          <div className="max-w-3xl mx-auto px-4">
            
            {!session ? (
              /* Quiz Start Dashboard */
              <div className="bg-white rounded-xl border-2 border-zinc-900 p-6 shadow-xs my-6 text-center">
                <div className="w-12 h-12 bg-zinc-900 text-white rounded-lg flex items-center justify-center text-xl mx-auto mb-3">
                  {userProfile.avatar}
                </div>

                <h1 className="text-xl font-black text-zinc-900">
                  {t('welcomeBack', currentLanguage, { name: userProfile.displayName })}
                </h1>

                {/* Mode Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 text-left">
                  <div
                    onClick={handleStartAdaptiveQuiz}
                    className="p-4 rounded-lg border-2 border-zinc-900 bg-white hover:bg-zinc-50 cursor-pointer transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-md bg-zinc-900 text-white flex items-center justify-center mb-2">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <h3 className="font-black text-zinc-900 text-sm">{t('startAdaptiveQuiz', currentLanguage)}</h3>
                    </div>

                    <button className="mt-4 py-2 px-3 bg-zinc-900 text-white font-bold rounded-md text-xs flex items-center justify-center space-x-1 cursor-pointer hover:bg-zinc-800">
                      <Play className="w-3 h-3 fill-white" />
                      <span>{t('startBtn', currentLanguage)}</span>
                    </button>
                  </div>

                  <div
                    onClick={handleStartSpeedDrill}
                    className="p-4 rounded-lg border-2 border-zinc-900 bg-white hover:bg-zinc-50 cursor-pointer transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-md bg-zinc-900 text-white flex items-center justify-center mb-2">
                        <Zap className="w-4 h-4" />
                      </div>
                      <h3 className="font-black text-zinc-900 text-sm">{t('startSpeedDrill', currentLanguage)}</h3>
                    </div>

                    <button className="mt-4 py-2 px-3 bg-zinc-900 text-white font-bold rounded-md text-xs flex items-center justify-center space-x-1 cursor-pointer hover:bg-zinc-800">
                      <Zap className="w-3 h-3 fill-white" />
                      <span>{t('startBtn', currentLanguage)}</span>
                    </button>
                  </div>

                  <div
                    onClick={() => setActiveTab('upload')}
                    className="p-4 rounded-lg border-2 border-zinc-200 bg-zinc-50 hover:bg-zinc-100 cursor-pointer transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-md bg-zinc-200 text-zinc-900 flex items-center justify-center mb-2 border border-zinc-300">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <h3 className="font-black text-zinc-900 text-sm">{t('syllabusPastPapers', currentLanguage)}</h3>
                    </div>

                    <button className="mt-4 py-2 px-3 bg-white text-zinc-900 border border-zinc-300 font-bold rounded-md text-xs flex items-center justify-center space-x-1 cursor-pointer hover:bg-zinc-100">
                      <BookOpen className="w-3 h-3" />
                      <span>{t('browseBtn', currentLanguage)}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : session.isCompleted ? (
              /* Session Completed Summary View */
              <div className="bg-white rounded-xl border-2 border-zinc-900 p-6 shadow-xs my-6 text-center max-w-lg mx-auto">
                <div className="w-16 h-16 bg-zinc-900 text-white rounded-xl flex items-center justify-center text-3xl mx-auto mb-3">
                  🏆
                </div>

                <h2 className="text-xl font-black text-zinc-900">{t('sessionCompletedTitle', currentLanguage)}</h2>
                <p className="text-xs font-bold text-zinc-500 mt-1">
                  {t('categoryLabel', currentLanguage)}: <strong className="text-zinc-800">{session.category}</strong>
                </p>

                <div className="grid grid-cols-2 gap-3 my-5">
                  <div className="bg-zinc-50 p-3.5 rounded-lg border border-zinc-200">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase block">{t('totalPoints', currentLanguage)}</span>
                    <span className="text-2xl font-black text-zinc-900">{session.score}</span>
                  </div>

                  <div className="bg-zinc-50 p-3.5 rounded-lg border border-zinc-200">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase block">{t('antiCheatVerified', currentLanguage)}</span>
                    <span className="text-xs font-bold text-zinc-900 flex items-center justify-center gap-1 mt-1.5">
                      <ShieldCheck className="w-4 h-4" /> Passed
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      refreshUserData();
                      handleStartAdaptiveQuiz();
                    }}
                    className="flex-1 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-md shadow-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer text-xs"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t('playAnotherSession', currentLanguage)}</span>
                  </button>

                  <button
                    onClick={() => {
                      refreshUserData();
                      setActiveTab('leaderboard');
                    }}
                    className="py-2.5 px-4 bg-white hover:bg-zinc-100 text-zinc-900 font-bold border border-zinc-300 rounded-md transition-all flex items-center space-x-1 cursor-pointer text-xs"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    <span>{t('viewLeaderboard', currentLanguage)}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Active Question Card */
              <QuizCard
                question={session.questions[session.currentIndex]}
                ageGroup={userProfile.ageGroup}
                selectedOption={selectedOption}
                isSubmitted={isAnswerSubmitted}
                onSelectOption={submitAnswer}
                onNextQuestion={() => {
                  nextQuestion();
                  refreshUserData();
                }}
                currentIndex={session.currentIndex}
                totalQuestions={session.questions.length}
                unfocusViolations={unfocusViolations}
                currentLanguage={currentLanguage}
              />
            )}
          </div>
        )}

        {/* TAB 2: MISTAKE VAULT VIEW */}
        {activeTab === 'mistake_vault' && (
          <MistakeVaultView
            vault={mistakeVault}
            ageGroup={userProfile.ageGroup}
            onStartRedoSession={handleStartRedoSession}
            currentLanguage={currentLanguage}
          />
        )}

        {/* TAB 3: SYLLABUS & AI UPLOAD VIEW */}
        {activeTab === 'upload' && (
          <UploadSyllabusView
            ageGroup={userProfile.ageGroup}
            savedUploads={syllabusUploads}
            onSyllabusCreated={handleSyllabusCreated}
            onStartQuizFromSyllabus={handleStartQuizFromSyllabus}
            currentLanguage={currentLanguage}
          />
        )}

        {/* TAB 4: GLOBAL LEADERBOARD VIEW */}
        {activeTab === 'leaderboard' && (
          <LeaderboardView
            entries={StorageService.getLeaderboard()}
            currentUserId={userProfile.id}
            currentAgeGroup={userProfile.ageGroup}
            currentLanguage={currentLanguage}
          />
        )}

        {/* TAB 5: BADGES & REWARDS VIEW */}
        {activeTab === 'badges' && (
          <BadgesView
            userProfile={userProfile}
            onOpenSocialShare={() => setIsSocialShareOpen(true)}
            currentLanguage={currentLanguage}
          />
        )}
      </main>

      {/* Age Selector Switcher Modal */}
      <AgeSelector
        isOpen={isAgeSelectorOpen}
        onClose={() => setIsAgeSelectorOpen(false)}
        currentProfile={userProfile}
        onSelectAgeGroup={handleSelectAgeGroup}
        currentLanguage={currentLanguage}
      />

      {/* Social Share Card Modal */}
      <SocialShareCard
        isOpen={isSocialShareOpen}
        onClose={() => setIsSocialShareOpen(false)}
        userProfile={userProfile}
        currentLanguage={currentLanguage}
      />
    </div>
  );
}
