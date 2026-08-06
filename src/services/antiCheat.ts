export interface AntiCheatReport {
  isPassed: boolean;
  unfocusViolations: number;
  totalTimeMs: number;
  minWordReadingSpeedRatio: number;
  integrityToken: string;
  reason?: string;
}

export class AntiCheatEngine {
  /**
   * Generates a signature token representing verified local test results
   */
  static generateIntegrityToken(
    userId: string,
    score: number,
    correctCount: number,
    timeSpentMs: number,
    unfocusViolations: number
  ): string {
    const raw = `${userId}:${score}:${correctCount}:${timeSpentMs}:${unfocusViolations}:${Date.now()}`;
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      const char = raw.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0; // Convert to 32bit integer
    }
    return `AC_SIG_${Math.abs(hash).toString(36).toUpperCase()}_${Date.now().toString(36)}`;
  }

  /**
   * Validates if quiz execution meets time and focus integrity rules
   */
  static evaluateSessionIntegrity(
    questionCount: number,
    timeSpentMs: number,
    unfocusViolations: number,
    userId: string,
    score: number,
    correctCount: number
  ): AntiCheatReport {
    // 1. Check if user switched tabs too many times
    if (unfocusViolations >= 3) {
      return {
        isPassed: false,
        unfocusViolations,
        totalTimeMs: timeSpentMs,
        minWordReadingSpeedRatio: 0,
        integrityToken: 'FAILED_EXCESSIVE_TAB_SWITCH',
        reason: 'Failed: More than 2 tab switches recorded during ranked quiz.'
      };
    }

    // 2. Minimum time sanity check: Must spend at least 1.5 seconds per question on average
    const minRequiredTimeMs = questionCount * 1500;
    if (timeSpentMs < minRequiredTimeMs) {
      return {
        isPassed: false,
        unfocusViolations,
        totalTimeMs: timeSpentMs,
        minWordReadingSpeedRatio: 0.1,
        integrityToken: 'FAILED_IMPOSSIBLE_SPEED',
        reason: 'Failed: Answer speed was unrealistically fast for human reading comprehension.'
      };
    }

    const token = this.generateIntegrityToken(userId, score, correctCount, timeSpentMs, unfocusViolations);
    return {
      isPassed: true,
      unfocusViolations,
      totalTimeMs: timeSpentMs,
      minWordReadingSpeedRatio: 1.0,
      integrityToken: token
    };
  }
}
