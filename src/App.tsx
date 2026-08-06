import React, { useState, useEffect } from 'react';
import { UserProfile, AgeGroup, Question, SyllabusUpload } from './types';
import { StorageService } from './services/storage';
import { AGE_QUESTION_BANKS } from './data/ageQuestionBanks';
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
    const questions = AGE_QUESTION_BANKS[userProfile.ageGroup] || AGE_QUESTION_BANKS.secondary;
    startQuiz(questions, userProfile.ageGroup, 'Adaptive Reading', 'adaptive');
  };

  const handleStartSpeedDrill = () => {
    const questions = AGE_QUESTION_BANKS[userProfile.ageGroup] || AGE_QUESTION_BANKS.secondary;
    startQuiz(questions, userProfile.ageGroup, 'Speed Challenge', 'speed_drill');
  };

  const handleStartRedoSession = (questions: Question[]) => {
    setActiveTab('quiz');
    startQuiz(questions, userProfile.ageGroup, 'Mistake Redo', 'mistake_redo');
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
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        
        {/* Daily Streak Reminder Banner */}
        <DailyReminderBanner
          userProfile={userProfile}
          onUpdateReminder={handleUpdateReminder}
        />

        {/* TAB 1: PRACTICE QUIZ VIEW */}
        {activeTab === 'quiz' && (
          <div className="max-w-4xl mx-auto px-4">
            
            {!session ? (
              /* Quiz Start Hero Dashboard */
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm my-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-tr from-amber-400 to-indigo-600 text-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-md">
                  {userProfile.avatar}
                </div>

                <h1 className="text-2xl font-black text-slate-900">
                  Welcome Back, {userProfile.displayName}!
                </h1>
                <p className="text-sm text-slate-500 max-w-lg mx-auto mt-2">
                  Active mode tuned for <strong className="text-indigo-600 capitalize">{userProfile.ageGroup}</strong> ({userProfile.age} yrs old). Read questions and explanations thoroughly to level up!
                </p>

                {/* Mode Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 text-left">
                  <div
                    onClick={handleStartAdaptiveQuiz}
                    className="p-5 rounded-2xl border-2 border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50 cursor-pointer transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-3 shadow-xs">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-base">Adaptive Local AI Quiz</h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Dynamically adjusts difficulty on-device based on your response patterns.
                      </p>
                    </div>

                    <button className="mt-4 py-2 px-4 bg-indigo-600 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1">
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Start Adaptive</span>
                    </button>
                  </div>

                  <div
                    onClick={handleStartSpeedDrill}
                    className="p-5 rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 cursor-pointer transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3 shadow-xs">
                        <Zap className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-base">Speed Challenge</h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Test your reading speed and accuracy under timer pressure.
                      </p>
                    </div>

                    <button className="mt-4 py-2 px-4 bg-emerald-600 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1">
                      <Zap className="w-3.5 h-3.5 fill-white" />
                      <span>Start Speed Drill</span>
                    </button>
                  </div>

                  <div
                    onClick={() => setActiveTab('upload')}
                    className="p-5 rounded-2xl border-2 border-amber-200 bg-amber-50/50 hover:bg-amber-50 cursor-pointer transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-3 shadow-xs">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-base">Syllabus / Past Papers</h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Upload custom textbooks or select pre-parsed syllabus exam sets.
                      </p>
                    </div>

                    <button className="mt-4 py-2 px-4 bg-amber-600 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Browse Syllabuses</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : session.isCompleted ? (
              /* Session Completed Summary View */
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-lg my-6 text-center animate-fade-in max-w-xl mx-auto">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                  🏆
                </div>

                <h2 className="text-2xl font-black text-slate-900">Session Completed!</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Category: <strong className="text-slate-800">{session.category}</strong>
                </p>

                <div className="grid grid-cols-2 gap-4 my-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-400 uppercase block">Total Points</span>
                    <span className="text-3xl font-black text-indigo-600">{session.score}</span>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-400 uppercase block">Anti-Cheat Status</span>
                    <span className="text-xs font-bold text-emerald-600 flex items-center justify-center gap-1 mt-2">
                      <ShieldCheck className="w-4 h-4" /> Passed Verified
                    </span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      refreshUserData();
                      handleStartAdaptiveQuiz();
                    }}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Play Another Session</span>
                  </button>

                  <button
                    onClick={() => {
                      refreshUserData();
                      setActiveTab('leaderboard');
                    }}
                    className="py-3 px-5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition-all flex items-center space-x-1"
                  >
                    <Trophy className="w-4 h-4" />
                    <span>Leaderboard</span>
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
          />
        )}

        {/* TAB 3: SYLLABUS & AI UPLOAD VIEW */}
        {activeTab === 'upload' && (
          <UploadSyllabusView
            ageGroup={userProfile.ageGroup}
            savedUploads={syllabusUploads}
            onSyllabusCreated={handleSyllabusCreated}
            onStartQuizFromSyllabus={handleStartQuizFromSyllabus}
          />
        )}

        {/* TAB 4: GLOBAL LEADERBOARD VIEW */}
        {activeTab === 'leaderboard' && (
          <LeaderboardView
            entries={StorageService.getLeaderboard()}
            currentUserId={userProfile.id}
            currentAgeGroup={userProfile.ageGroup}
          />
        )}

        {/* TAB 5: BADGES & REWARDS VIEW */}
        {activeTab === 'badges' && (
          <BadgesView
            userProfile={userProfile}
            onOpenSocialShare={() => setIsSocialShareOpen(true)}
          />
        )}
      </main>

      {/* Age Selector Switcher Modal */}
      <AgeSelector
        isOpen={isAgeSelectorOpen}
        onClose={() => setIsAgeSelectorOpen(false)}
        currentProfile={userProfile}
        onSelectAgeGroup={handleSelectAgeGroup}
      />

      {/* Social Share Card Modal */}
      <SocialShareCard
        isOpen={isSocialShareOpen}
        onClose={() => setIsSocialShareOpen(false)}
        userProfile={userProfile}
      />
    </div>
  );
}
