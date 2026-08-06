# Product Requirements Document (PRD)
## Project: Universal Adaptive Learning & MCQ Platform (Ages 2 – 99)

---

## 1. Executive Summary & Vision
The **Universal Adaptive Learning & MCQ Platform** is a cross-platform (Web & Mobile) educational application designed to foster deep reading, retention, and competitive learning for users aged 2 to 99. 

While the interface uses Multiple Choice Questions (MCQ) for streamlined tracking and assessment, the primary pedagogical goal is **deep engagement with written material**: reading the question carefully, comprehending instructions, evaluating nuanced options, and absorbing detailed explanations.

---

## 2. Target Demographic & Age-Adaptive UI Matrix

| Age Group | Target Profile | Key UI / UX Adaptations | Cognitive & Pedagogical Focus |
| :--- | :--- | :--- | :--- |
| **Toddlers & Juniors** *(Ages 2–5)* | Early Learners, Preschoolers | Giant touch targets (≥64px), playful themes, audio auto-read aloud, image/emoji-heavy MCQs, immediate positive feedback, simplified 2–3 options. | Phonetics, basic shapes, numbers, colors, visual recognition. |
| **Primary / Elementary** *(Ages 6–12)* | School Children | Cartoon & gamified arcade theme, avatar upgrades, sound effects, bright badges, daily streak animations, standard 4-choice MCQs. | Reading comprehension, vocabulary, elementary math & science, fun trivia. |
| **Secondary / High School** *(Ages 13–18)* | Exam Prep & Teenagers | Clean focus mode, dark/light toggle, syllabus & past-paper mode, timer pressure, topic breakdown analytics, competitive school leaderboards. | Textbook comprehension, exam strategy, STEM & Humanities past papers. |
| **University & Adults** *(Ages 19–99)* | Higher Ed & Lifelong Learners | Sleek executive dashboard, high-density analytical graphs, speed drills, deep explanation algorithms, professional certifications & lifelong trivia. | Advanced concepts, research papers, professional skills, speed & accuracy balance. |

---

## 3. Detailed Functional Requirements

### 3.1 Core Quiz & Reading Engine
- **Primary Design Directive**: Ensure the participant actively reads before answering.
- **Enforced Reading Timer (Optional Mode)**: Minimum reading time on instructions and long passages before answer submission unlocks.
- **Highlightable Passages & Explanations**: Interactive text highlighting in questions and explanations to encourage active comprehension.
- **Dynamic Humor & Creativity**: Infuse humor, clever wordplay, creative scenarios, and fun trivia into age-appropriate question banks.

### 3.2 Syllabus, Textbook & Past Paper Upload Parser
- **Supported File Formats**: PDF, TXT, Markdown, JSON, images (OCR scanning for past exam papers).
- **Target Groups**: Primary, Secondary, and University students.
- **Auto-Chunking & AI Generation**:
  - Automatically extracts key concepts, definitions, and formulas.
  - Generates custom MCQs categorized by subject, chapter, difficulty, and bloom taxonomy level.

### 3.3 Offline Local AI & Pattern Engine
- **Zero-Latency Offline Mode**: Complete capability to run quizzes, track progress, and log mistakes without internet access.
- **Local Adaptive Delivery Algorithm**:
  - Monitors user metrics locally using lightweight pattern matching (e.g., response time, accuracy per topic, error velocity, drop-off time).
  - Adjusts question difficulty in real-time (Spaced Repetition & Adaptive Difficulty).
  - Pre-generates and caches customized quiz packages when connected or idle locally.

### 3.4 Mistake Vault & Wrong Question Redo System
- **Automatic Mistake Bank**: Every incorrectly answered question is saved to the user's personal "Mistake Vault".
- **Wrong Answer Explanation Algorithm**:
  - Explains **why** the chosen option was incorrect.
  - Explains **why** the correct option is right.
  - Provides a "Key Takeaway" rule or memory hook to prevent repeating the mistake.
- **Redo Modes**:
  - *Instant Retry*: Try the missed question again with shuffled options.
  - *Spaced Redo*: Re-inject missed questions after 1 day, 3 days, and 7 days until 3 consecutive correct answers are achieved.

### 3.5 Anti-Cheating & Integrity Framework
- **Tab & Blur Detection**: Detects window unfocus, tab switching, or multi-window splitting during timed/ranked quizzes and logs violations.
- **Copy/Paste & Context Menu Prevention**: Prevents copying question text directly to search engines or external AI tools.
- **Randomization Matrix**: Shuffles question sequences and option indices per user/session.
- **Time-Delta Sanity Checks**: Flags impossible answer speeds (<500ms for long text reading) as invalid attempts.
- **Encrypted Local Signatures**: Signs local high scores with SHA-256 HMAC tokens before syncing to global leaderboards to block client-side score injection.

### 3.6 Gamification & Competition Engine
- **Streaks & Retention**:
  - *Unbroken Day Login*: Tracks consecutive daily active logins with "Streak Freeze" safeguards.
  - *Most Consecutive Correct Answers*: Tracks max accuracy streaks during single runs or across sessions.
  - *Fastest Time & High Score Streaks*: Displayed on global and age-filtered leaderboards.
- **Global & Local Leaderboards**:
  - Filterable by Timeframe (Daily, Weekly, Monthly, All-Time).
  - Filterable by Category (Age Group, Subject, Past Papers, Speed Drill).
- **Unlockable Badges & Achievements**:
  - Categories: *Speed Demon*, *Bookworm*, *Mistake Eraser*, *Century Master (100 days)*, *Syllabus Conqueror*.
- **Social Sharing**:
  - Generates custom graphic cards (PNG/SVG) detailing streak milestones, badge unlocks, and top percentile ranks for sharing on social platforms or messaging apps.
- **Personalized Daily Reminders**:
  - Local/Web notifications tuned to the user's optimal study time based on past activity patterns.

---

## 4. Technical Stack & Standards
- **Frontend**: React 18+ / TypeScript, Vite, Tailwind CSS v4, Motion (for smooth micro-interactions).
- **Backend / API**: Express / Node.js, RESTful API endpoints for optional cloud syncing & AI fallback.
- **AI Integration**: `@google/genai` (Gemini API) for server-side smart question parsing, with local rule-based AI engine fallback for offline operation.
- **Storage**:
  - *Client*: IndexedDB / localStorage for full offline performance, local mistake vault, and local pattern metrics.
  - *Cloud Sync*: Cloud Firestore / Express endpoints for global leaderboard, authentication, and cross-device sync.

---

## 5. Non-Functional Requirements
1. **Accessibility**: Full WCAG 2.1 AA compliance, high contrast themes, keyboard navigation, screen reader aria-labels.
2. **Performance**: Initial load time <1.5s, quiz frame rate 60 FPS, zero render lag on option selection.
3. **Privacy & Security**: Zero collection of personal data for users under 13 without parental consent. Local data stays on device unless synced by choice.
