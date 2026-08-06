import { Question, AgeGroup, MistakeEntry } from '../types';
import { StorageService } from './storage';

export interface UserPerformanceVector {
  recentAccuracy: number; // 0.0 to 1.0
  avgAnswerTimeSec: number;
  errorVelocity: number; // consecutive wrong count
  preferredDifficulty: 'easy' | 'medium' | 'hard';
  topicWeaknessMap: Record<string, number>; // topic -> error count
}

export class LocalAIEngine {
  private static VECTOR_KEY = 'adaptive_mcq_ai_vector';

  static getPerformanceVector(): UserPerformanceVector {
    try {
      const data = localStorage.getItem(this.VECTOR_KEY);
      if (data) return JSON.parse(data);
    } catch {
      // fallback default
    }
    return {
      recentAccuracy: 0.8,
      avgAnswerTimeSec: 12,
      errorVelocity: 0,
      preferredDifficulty: 'medium',
      topicWeaknessMap: {}
    };
  }

  static savePerformanceVector(vector: UserPerformanceVector): void {
    try {
      localStorage.setItem(this.VECTOR_KEY, JSON.stringify(vector));
    } catch (e) {
      console.error('Failed to save AI performance vector:', e);
    }
  }

  /**
   * Updates pattern vector after every answered question
   */
  static recordAnswerPattern(
    question: Question,
    isCorrect: boolean,
    timeSpentMs: number
  ): UserPerformanceVector {
    const vector = this.getPerformanceVector();
    const timeSec = Math.max(1, Math.round(timeSpentMs / 1000));

    // Rolling average for time
    vector.avgAnswerTimeSec = Math.round((vector.avgAnswerTimeSec * 4 + timeSec) / 5);

    // Update accuracy (exponential moving average with alpha = 0.2)
    const currentAcc = isCorrect ? 1.0 : 0.0;
    vector.recentAccuracy = parseFloat((vector.recentAccuracy * 0.8 + currentAcc * 0.2).toFixed(2));

    // Update error velocity
    if (isCorrect) {
      vector.errorVelocity = 0;
    } else {
      vector.errorVelocity += 1;
      const topic = question.topicTag || question.category || 'General';
      vector.topicWeaknessMap[topic] = (vector.topicWeaknessMap[topic] || 0) + 1;
    }

    // Dynamic difficulty adjustment algorithm
    if (vector.recentAccuracy > 0.85 && vector.errorVelocity === 0) {
      if (vector.preferredDifficulty === 'easy') vector.preferredDifficulty = 'medium';
      else if (vector.preferredDifficulty === 'medium') vector.preferredDifficulty = 'hard';
    } else if (vector.recentAccuracy < 0.60 || vector.errorVelocity >= 2) {
      if (vector.preferredDifficulty === 'hard') vector.preferredDifficulty = 'medium';
      else if (vector.preferredDifficulty === 'medium') vector.preferredDifficulty = 'easy';
    }

    this.savePerformanceVector(vector);
    return vector;
  }

  /**
   * Sorts and optimizes question delivery based on local pattern vectors and mistake vault
   */
  static optimizeDeliverySequence(
    availableQuestions: Question[],
    ageGroup: AgeGroup,
    limit: number = 5
  ): Question[] {
    const vector = this.getPerformanceVector();
    const mistakeVault = StorageService.getMistakeVault();

    // 1. Filter questions for current age group
    let pool = availableQuestions.filter((q) => q.ageGroup === ageGroup);
    if (pool.length === 0) pool = availableQuestions; // fallback

    // 2. Separate into preferred difficulty, weaknesses, and general
    const weakTopics = Object.keys(vector.topicWeaknessMap).sort(
      (a, b) => vector.topicWeaknessMap[b] - vector.topicWeaknessMap[a]
    );

    const sorted = [...pool].sort((a, b) => {
      // Prioritize weak topics
      const aIsWeak = weakTopics.includes(a.topicTag || a.category);
      const bIsWeak = weakTopics.includes(b.topicTag || b.category);
      if (aIsWeak && !bIsWeak) return -1;
      if (!aIsWeak && bIsWeak) return 1;

      // Match target difficulty
      const targetDiff = vector.preferredDifficulty;
      if (a.difficulty === targetDiff && b.difficulty !== targetDiff) return -1;
      if (a.difficulty !== targetDiff && b.difficulty === targetDiff) return 1;

      return Math.random() - 0.5;
    });

    // 3. Spaced Repetition injection: If mistake vault has entries, inject 1-2 review questions
    const selected: Question[] = [];
    if (mistakeVault.length > 0 && Math.random() > 0.3) {
      const reviewMistake = mistakeVault[Math.floor(Math.random() * mistakeVault.length)];
      if (reviewMistake && reviewMistake.question) {
        selected.push({
          ...reviewMistake.question,
          instructionText: `[Spaced Review] Let us master this previously missed question!`
        });
      }
    }

    // Fill the rest up to limit
    for (const q of sorted) {
      if (selected.length >= limit) break;
      if (!selected.some((sq) => sq.id === q.id)) {
        selected.push(q);
      }
    }

    return selected;
  }
}
