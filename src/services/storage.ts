import { UserProfile, MistakeEntry, LeaderboardEntry, SyllabusUpload, Question } from '../types';
import { INITIAL_BADGES } from '../data/initialBadges';

const STORAGE_KEYS = {
  USER_PROFILE: 'adaptive_mcq_user_profile',
  MISTAKE_VAULT: 'adaptive_mcq_mistake_vault',
  LEADERBOARD: 'adaptive_mcq_leaderboard',
  SYLLABUS_UPLOADS: 'adaptive_mcq_syllabus_uploads',
  UNLOCKED_BADGES: 'adaptive_mcq_unlocked_badges',
  REMINDER_SETTINGS: 'adaptive_mcq_reminder_settings',
  DAILY_STREAK: 'adaptive_mcq_daily_streak'
};

export const DEFAULT_PROFILE: UserProfile = {
  id: 'user_local_1',
  displayName: 'Reading Scholar',
  avatar: '🎓',
  age: 16,
  ageGroup: 'secondary',
  streakDays: 3,
  unbrokenLoginDays: 3,
  lastLoginDate: new Date().toISOString().split('T')[0],
  maxConsecutiveCorrect: 7,
  currentConsecutiveCorrect: 0,
  totalAnswered: 24,
  totalCorrect: 20,
  totalReadingTimeSec: 420,
  highScores: {
    'Science': 1200,
    'Physics': 1500,
    'General': 950
  },
  badges: ['first_step', 'login_3', 'combo_5'],
  customRemindersEnabled: true,
  reminderTime: '19:00',
  language: 'zh-HK'
};

// Helper for local storage with fallback
export class StorageService {
  static getUserProfile(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      if (!data) {
        this.saveUserProfile(DEFAULT_PROFILE);
        return DEFAULT_PROFILE;
      }
      const profile: UserProfile = JSON.parse(data);
      
      // Update unbroken login streak
      const today = new Date().toISOString().split('T')[0];
      if (profile.lastLoginDate !== today) {
        const lastDate = new Date(profile.lastLoginDate);
        const currentDate = new Date(today);
        const diffDays = Math.floor((currentDate.getTime() - lastDate.getTime()) / (86400000));
        
        if (diffDays === 1) {
          profile.unbrokenLoginDays += 1;
          profile.streakDays += 1;
        } else if (diffDays > 1) {
          profile.unbrokenLoginDays = 1; // reset streak if missed
          profile.streakDays = 1;
        }
        profile.lastLoginDate = today;
        this.saveUserProfile(profile);
      }

      return profile;
    } catch {
      return DEFAULT_PROFILE;
    }
  }

  static saveUserProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save profile to storage:', e);
    }
  }

  static getMistakeVault(): MistakeEntry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MISTAKE_VAULT);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveMistakeVault(vault: MistakeEntry[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.MISTAKE_VAULT, JSON.stringify(vault));
    } catch (e) {
      console.error('Failed to save mistake vault:', e);
    }
  }

  static recordMistake(question: Question, wrongAnswerIndex: number): void {
    const vault = this.getMistakeVault();
    const existingIndex = vault.findIndex((m) => m.question.id === question.id);

    const now = Date.now();
    if (existingIndex >= 0) {
      vault[existingIndex].count += 1;
      vault[existingIndex].wrongAnswerIndex = wrongAnswerIndex;
      vault[existingIndex].lastMissedTimestamp = now;
      vault[existingIndex].nextReviewTimestamp = now + 86400000; // 1 day
      vault[existingIndex].consecutiveCorrect = 0;
    } else {
      vault.push({
        id: `mistake_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        question,
        wrongAnswerIndex,
        count: 1,
        lastMissedTimestamp: now,
        nextReviewTimestamp: now + 86400000,
        consecutiveCorrect: 0
      });
    }
    this.saveMistakeVault(vault);
  }

  static markMistakeCorrect(questionId: string): void {
    let vault = this.getMistakeVault();
    vault = vault.map((entry) => {
      if (entry.question.id === questionId) {
        const newConsecutive = entry.consecutiveCorrect + 1;
        return {
          ...entry,
          consecutiveCorrect: newConsecutive,
          nextReviewTimestamp: Date.now() + (newConsecutive * 86400000 * 2)
        };
      }
      return entry;
    });

    // Remove entries that reached 3 consecutive correct answers
    vault = vault.filter((e) => e.consecutiveCorrect < 3);
    this.saveMistakeVault(vault);
  }

  static getLeaderboard(): LeaderboardEntry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LEADERBOARD);
      if (data) return JSON.parse(data);

      // Seed initial mock leaderboard entries for friendly competition
      const seedLeaderboard: LeaderboardEntry[] = [
        { id: 'lb_1', userId: 'usr_101', displayName: 'Maya S. (Secondary)', avatar: '🦊', score: 2850, consecutiveStreak: 12, fastestTimeSec: 18, ageGroup: 'secondary', category: 'General', timestamp: Date.now() - 3600000 * 4 },
        { id: 'lb_2', userId: 'usr_102', displayName: 'Leo The Reader (Primary)', avatar: '🦁', score: 2400, consecutiveStreak: 9, fastestTimeSec: 22, ageGroup: 'primary', category: 'Science', timestamp: Date.now() - 3600000 * 12 },
        { id: 'lb_3', userId: 'usr_103', displayName: 'Prof. Alex (Adult)', avatar: '🧠', score: 3200, consecutiveStreak: 15, fastestTimeSec: 14, ageGroup: 'adult', category: 'Economics', timestamp: Date.now() - 3600000 * 24 },
        { id: 'lb_4', userId: 'usr_104', displayName: 'Baby Sam (Toddler)', avatar: '🐣', score: 900, consecutiveStreak: 5, fastestTimeSec: 35, ageGroup: 'toddler', category: 'Animals', timestamp: Date.now() - 3600000 * 30 }
      ];
      this.saveLeaderboard(seedLeaderboard);
      return seedLeaderboard;
    } catch {
      return [];
    }
  }

  static saveLeaderboard(entries: LeaderboardEntry[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(entries));
    } catch (e) {
      console.error('Failed to save leaderboard:', e);
    }
  }

  static submitScore(entry: Omit<LeaderboardEntry, 'id' | 'timestamp'>): LeaderboardEntry[] {
    const leaderboard = this.getLeaderboard();
    const newEntry: LeaderboardEntry = {
      ...entry,
      id: `lb_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: Date.now()
    };
    leaderboard.push(newEntry);
    // Sort descending by score
    leaderboard.sort((a, b) => b.score - a.score);
    this.saveLeaderboard(leaderboard);
    return leaderboard;
  }

  static getSyllabusUploads(): SyllabusUpload[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SYLLABUS_UPLOADS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveSyllabusUpload(syllabus: SyllabusUpload): void {
    const uploads = this.getSyllabusUploads();
    uploads.unshift(syllabus);
    try {
      localStorage.setItem(STORAGE_KEYS.SYLLABUS_UPLOADS, JSON.stringify(uploads));
    } catch (e) {
      console.error('Failed to save syllabus upload:', e);
    }
  }
}
