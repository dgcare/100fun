import { Language } from './services/i18n';
export type { Language };

export type AgeGroup = 'toddler' | 'primary' | 'secondary' | 'adult';

export interface UIThemeConfig {
  ageGroup: AgeGroup;
  title: string;
  subtitle: string;
  fontSize: {
    heading: string;
    body: string;
    button: string;
    option: string;
  };
  optionsCount: 2 | 3 | 4;
  showAudioAutoRead: boolean;
  enableTimer: boolean;
  enableMemeFeedback: boolean;
  containerClass: string;
  cardClass: string;
  buttonClass: string;
  badgeClass: string;
  accentColor: string;
}

export interface Question {
  id: string;
  questionText: string;
  passageText?: string;
  instructionText?: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  optionExplanations: string[]; // Explanations for why each option is right or wrong
  keyTakeaway: string; // Core memory hook/rule
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  ageGroup: AgeGroup;
  source?: 'seed' | 'syllabus' | 'custom' | 'ai';
  topicTag?: string;
  imageUrl?: string;
  audioPromptText?: string;
}

export interface UserProfile {
  id: string;
  displayName: string;
  avatar: string;
  age: number;
  ageGroup: AgeGroup;
  streakDays: number;
  unbrokenLoginDays: number;
  lastLoginDate: string; // YYYY-MM-DD
  maxConsecutiveCorrect: number;
  currentConsecutiveCorrect: number;
  totalAnswered: number;
  totalCorrect: number;
  totalReadingTimeSec: number;
  highScores: Record<string, number>; // category -> max score
  badges: string[]; // badge IDs unlocked
  customRemindersEnabled: boolean;
  reminderTime: string; // "09:00"
  language?: Language;
}

export interface QuizSession {
  sessionId: string;
  ageGroup: AgeGroup;
  category: string;
  questions: Question[];
  currentIndex: number;
  answers: Record<number, number>; // questionIndex -> selectedOptionIndex
  answerTimesMs: Record<number, number>; // questionIndex -> ms spent
  score: number;
  startTime: number;
  endTime?: number;
  timeSpentMs: number;
  unfocusViolations: number;
  isAntiCheatPassed: boolean;
  mode: 'adaptive' | 'past_paper' | 'mistake_redo' | 'speed_drill';
  isCompleted: boolean;
}

export interface MistakeEntry {
  id: string;
  question: Question;
  wrongAnswerIndex: number;
  count: number;
  lastMissedTimestamp: number;
  nextReviewTimestamp: number;
  consecutiveCorrect: number;
}

export interface LeaderboardEntry {
  id: string;
  userId: string;
  displayName: string;
  avatar: string;
  score: number;
  consecutiveStreak: number;
  fastestTimeSec: number;
  ageGroup: AgeGroup;
  category: string;
  timestamp: number;
  isCurrentUser?: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'daily' | 'weekly' | 'monthly' | 'streak' | 'mastery';
  requiredCount: number;
  color: string;
}

export interface SyllabusUpload {
  id: string;
  title: string;
  ageGroup: AgeGroup;
  subject: string;
  content: string;
  parsedQuestions: Question[];
  createdAt: number;
}
