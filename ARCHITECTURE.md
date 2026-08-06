# System Architecture & Technical Specifications

## 1. System Overview & Data Flow Architecture

```
+-----------------------------------------------------------------------------------+
|                                 CLIENT SIDE (Web / PWA)                           |
|                                                                                   |
|  +---------------------+   +-----------------------+   +-----------------------+  |
|  |  Age Adaptive UI    |   | Local Pattern Engine  |   | Offline Mistake Vault |  |
|  | (2-5, 6-12, 13-18, |   | (Adaptive Difficulty, |   | (IndexedDB / Local    |  |
|  |  19-99 layout)      |   |  Response Metrics)    |   |  Storage Persistence) |  |
|  +----------+----------+   +-----------+-----------+   +-----------+-----------+  |
|             |                          |                           |              |
|             +--------------------------+---------------------------+              |
|                                        |                                          |
|                          +-------------v-------------+                            |
|                          | Offline Quiz & Reading    |                            |
|                          | Execution Engine          |                            |
|                          +-------------+-------------+                            |
|                                        |                                          |
+----------------------------------------|------------------------------------------+
                                         | Sync / API
                                         v
+-----------------------------------------------------------------------------------+
|                                 SERVER SIDE (Express)                             |
|                                                                                   |
|  +---------------------+   +-----------------------+   +-----------------------+  |
|  | Gemini AI Parsing   |   | Anti-Cheating & HMAC  |   | Global Leaderboard &  |  |
|  | (Syllabus/Textbook) |   | Verification Engine   |   | Social Metrics API    |  |
|  +---------------------+   +-----------------------+   +-----------------------+  |
+-----------------------------------------------------------------------------------+
```

---

## 2. Local AI & Adaptive Question Delivery Engine

The local AI engine runs purely on the client side without needing internet connectivity.

### 2.1 Metric Tracking Vector
For each user session, the local engine computes a **Performance Vector** $V_u$:
$$V_u = \{ \text{Accuracy Rate (last 20)}, \text{Avg Reading Time (sec)}, \text{Error Velocity}, \text{Topic Mastery Map} \}$$

### 2.2 Adaptive Difficulty Algorithm
1. **Target Accuracy**: Keep user in the flow zone ($70\% - 85\%$ accuracy).
2. **Adjustment**:
   - If accuracy $>85\%$ and avg time $< \text{threshold}$: Upgrade question difficulty index $D \rightarrow D + 1$.
   - If accuracy $<65\%$ or error velocity high: Downgrade difficulty $D \rightarrow \max(1, D - 1)$ and inject a revision question from the **Mistake Vault**.
3. **Spaced Repetition Schedule**:
   - Injects incorrectly answered questions at intervals: $N+1$ session, $N+3$ session, and $N+7$ session.

---

## 3. Wrong Answer Explanation Algorithm (WAEA)

When a participant selects an incorrect option $O_{\text{selected}}$ instead of the correct answer $O_{\text{correct}}$:

1. **Distractor Analysis**:
   - Identify the misconception behind $O_{\text{selected}}$ (e.g., misreading keywords, calculation inversion, conceptual confusion).
2. **3-Part Explanatory Structure**:
   - **Why $O_{\text{selected}}$ is tempting but incorrect**: Explicitly addresses the reading trap.
   - **Why $O_{\text{correct}}$ is logically sound**: Step-by-step reasoning tied directly to the text snippet/formula.
   - **Key Takeaway / Memory Hook**: A 1-sentence memorable rule to retain for next time.

---

## 4. Anti-Cheating & Validation Architecture

To ensure fair competitive leaderboards, the system enforces multi-layer anti-cheat protocols:

1. **Blur & Unfocus Guard**:
   - Monitors `window.onblur` and `document.visibilitychange`.
   - On tab switch, immediately pauses the quiz timer, logs an unfocus event, and invalidates speed records for that session.
2. **Text Protection**:
   - CSS properties `user-select: none;` on question text to prevent quick copy-pasting to search tools.
   - Disables right-click context menus during active ranked quizzes.
3. **Cryptographic Score Verification**:
   - High score payloads submitted to the server include a client-generated HMAC token:
     `HMAC_SHA256(userId + score + correctCount + timeSpentMs + timestamp, SESSION_SECRET)`
   - Server verifies time spent vs. question word count before accepting leaderboard entries.

---

## 5. Age-Adaptive UI Specification

### Layout Profile Config (`/src/types.ts`)

```typescript
export type AgeGroup = 'toddler' | 'primary' | 'secondary' | 'adult';

export interface UIThemeConfig {
  ageGroup: AgeGroup;
  fontSize: {
    heading: string;
    body: string;
    button: string;
  };
  padding: string;
  borderRadius: string;
  colors: {
    background: string;
    cardBg: string;
    primary: string;
    accent: string;
    text: string;
  };
  optionsCount: 2 | 3 | 4;
  showAudioAutoRead: boolean;
  enableTimer: boolean;
  enableMemeFeedback: boolean;
}
```

---

## 6. Syllabus & Past Paper Parsing Pipeline

1. **Input**: User uploads Syllabus, Textbook excerpt, or Past Exam Paper (PDF / Text / Image).
2. **Processing Pipeline**:
   - **Extractor**: Converts file input to clean Markdown or text stream.
   - **Gemini AI Prompt Framework**:
     - System prompt instructs Gemini to output structured JSON matching `QuizQuestion[]`.
     - Extracts: Question text, 4 options, correct answer index, difficulty, topic tag, detailed explanation for *each* option, and reading key takeaway.
3. **Storage & Offline Cache**:
   - Quiz sets are saved locally in IndexedDB for immediate and offline reuse.
