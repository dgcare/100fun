import { useState, useCallback, useRef } from 'react';
import { Question, QuizSession, UserProfile, AgeGroup } from '../types';
import { StorageService } from '../services/storage';
import { LocalAIEngine } from '../services/localAI';
import { AntiCheatEngine } from '../services/antiCheat';

export function useQuizEngine(initialProfile: UserProfile) {
  const [session, setSession] = useState<QuizSession | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [unfocusViolations, setUnfocusViolations] = useState<number>(0);

  const profileRef = useRef<UserProfile>(initialProfile);

  const startQuiz = useCallback((
    questions: Question[],
    ageGroup: AgeGroup,
    category: string = 'General',
    mode: QuizSession['mode'] = 'adaptive'
  ) => {
    // Optimize questions using Local AI
    const optimizedQuestions = LocalAIEngine.optimizeDeliverySequence(questions, ageGroup, 5);

    const newSession: QuizSession = {
      sessionId: `sess_${Date.now()}`,
      ageGroup,
      category,
      questions: optimizedQuestions,
      currentIndex: 0,
      answers: {},
      answerTimesMs: {},
      score: 0,
      startTime: Date.now(),
      timeSpentMs: 0,
      unfocusViolations: 0,
      isAntiCheatPassed: true,
      mode,
      isCompleted: false
    };

    setSession(newSession);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setQuestionStartTime(Date.now());
    setUnfocusViolations(0);
  }, []);

  const submitAnswer = useCallback((optionIndex: number) => {
    if (!session || isAnswerSubmitted) return;

    const currentQ = session.questions[session.currentIndex];
    const msSpent = Date.now() - questionStartTime;
    const isCorrect = optionIndex === currentQ.correctAnswerIndex;

    setSelectedOption(optionIndex);
    setIsAnswerSubmitted(true);

    // Record local AI pattern
    LocalAIEngine.recordAnswerPattern(currentQ, isCorrect, msSpent);

    // Update user profile stats & streak
    const profile = StorageService.getUserProfile();
    profile.totalAnswered += 1;
    profile.totalReadingTimeSec += Math.round(msSpent / 1000);

    if (isCorrect) {
      profile.totalCorrect += 1;
      profile.currentConsecutiveCorrect += 1;
      if (profile.currentConsecutiveCorrect > profile.maxConsecutiveCorrect) {
        profile.maxConsecutiveCorrect = profile.currentConsecutiveCorrect;
      }
      // If was in mistake vault, mark progress
      StorageService.markMistakeCorrect(currentQ.id);
    } else {
      profile.currentConsecutiveCorrect = 0;
      // Record in mistake vault
      StorageService.recordMistake(currentQ, optionIndex);
    }

    StorageService.saveUserProfile(profile);

    // Update active session state
    setSession((prev) => {
      if (!prev) return null;
      const pointValue = isCorrect ? (currentQ.difficulty === 'hard' ? 300 : currentQ.difficulty === 'medium' ? 200 : 100) : 0;
      const speedBonus = isCorrect && msSpent < 10000 ? 50 : 0;

      return {
        ...prev,
        answers: { ...prev.answers, [prev.currentIndex]: optionIndex },
        answerTimesMs: { ...prev.answerTimesMs, [prev.currentIndex]: msSpent },
        score: prev.score + pointValue + speedBonus
      };
    });
  }, [session, isAnswerSubmitted, questionStartTime]);

  const nextQuestion = useCallback(() => {
    if (!session) return;

    if (session.currentIndex + 1 < session.questions.length) {
      setSession((prev) => prev ? ({ ...prev, currentIndex: prev.currentIndex + 1 }) : null);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setQuestionStartTime(Date.now());
    } else {
      // Quiz complete
      finishQuiz();
    }
  }, [session]);

  const finishQuiz = useCallback(() => {
    if (!session) return;

    const totalTimeSpent = Date.now() - session.startTime;
    const profile = StorageService.getUserProfile();

    // Evaluate anti-cheat
    const report = AntiCheatEngine.evaluateSessionIntegrity(
      session.questions.length,
      totalTimeSpent,
      unfocusViolations,
      profile.id,
      session.score,
      profile.totalCorrect
    );

    const completedSession: QuizSession = {
      ...session,
      timeSpentMs: totalTimeSpent,
      unfocusViolations,
      isAntiCheatPassed: report.isPassed,
      isCompleted: true
    };

    setSession(completedSession);

    // Submit to leaderboard if anti-cheat passed
    if (report.isPassed && session.score > 0) {
      StorageService.submitScore({
        userId: profile.id,
        displayName: profile.displayName,
        avatar: profile.avatar,
        score: session.score,
        consecutiveStreak: profile.maxConsecutiveCorrect,
        fastestTimeSec: Math.round(totalTimeSpent / 1000),
        ageGroup: profile.ageGroup,
        category: session.category,
        isCurrentUser: true
      });
    }
  }, [session, unfocusViolations]);

  const logUnfocusViolation = useCallback(() => {
    setUnfocusViolations((prev) => prev + 1);
  }, []);

  return {
    session,
    selectedOption,
    isAnswerSubmitted,
    unfocusViolations,
    startQuiz,
    submitAnswer,
    nextQuestion,
    logUnfocusViolation
  };
}
