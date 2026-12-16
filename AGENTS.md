# AI Agent Onboarding & Development Guidelines

Welcome to the **Universal Adaptive Learning & MCQ Platform** codebase. This document outlines the design principles, state management conventions, UI system, and feature implementations for all AI agents and developers working on this application.

---

## 1. Primary Mandates & Architectural Scope

1. **Respect Intent & Scope Discipline**:
   - The platform serves ages 2 through 99. The UI **MUST** adapt seamlessly based on the selected user profile.
   - Core focus is **Deep Reading**: ensure questions, instructions, and explanations are front-and-center.
2. **Offline First**:
   - All quiz features, local pattern tracking, mistake vault storage, and badges must work reliably without an active network connection using client-side state (`localStorage` / `IndexedDB`).
3. **No Decorative AI Slop**:
   - Use clean, accessible Tailwind v4 layout styling with mathematically balanced typography and spacing.
   - Do NOT use low-contrast text, glowing dark mode gradients, or non-functional placeholder buttons.

---

## 2. Directory Structure & File Organization

```
/
├── REQUIREMENTS.md          # Comprehensive Product Requirements Document (PRD)
├── ARCHITECTURE.md          # Architectural specs, AI algorithms & security
├── AGENTS.md                # Agent instructions & onboarding guide (This file)
├── index.html               # Entry HTML
├── package.json             # NPM dependencies
├── src/
│   ├── main.tsx             # React mounting entry point
│   ├── App.tsx              # Main App root component & view router
│   ├── index.css            # Global Tailwind v4 CSS imports
│   ├── types.ts             # Global TypeScript interfaces, enums, & schemas
│   ├── data/                # Seed questions, default badges, past paper samples
│   │   ├── ageQuestionBanks.ts
│   │   ├── initialBadges.ts
│   │   └── sampleSyllabus.ts
│   ├── services/            # Business logic & AI services
│   │   ├── localAI.ts       # Adaptive difficulty & offline pattern engine
│   │   ├── mistakeVault.ts  # Wrong question tracking & spaced redo engine
│   │   ├── antiCheat.ts     # Unfocus detection, HMAC signature, time checks
│   │   ├── geminiParser.ts  # Syllabus/PDF text-to-MCQ generator via Gemini
│   │   └── storage.ts       # IndexedDB / localStorage wrapper
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── AgeSelector.tsx
│   │   ├── QuizCard.tsx
│   │   ├── ExplanationModal.tsx
│   │   ├── MistakeVaultView.tsx
│   │   ├── LeaderboardView.tsx
│   │   ├── UploadSyllabusView.tsx
│   │   ├── BadgesView.tsx
│   │   ├── SocialShareCard.tsx
│   │   └── DailyReminderBanner.tsx
│   └── hooks/               # Custom React hooks
│       ├── useQuizEngine.ts
│       ├── useAntiCheat.ts
│       └── useLocalAI.ts
```

---

## 3. Core Component & Service Blueprint

### 3.1 Types (`src/types.ts`)
Must define strictly typed data models for:
- `UserProfile` (age, ageGroup, streakDays, unbrokenLogin, maxConsecutiveCorrect, highScores, badges, totalReadingTimeSec)
- `Question` (id, questionText, passageText, instructionText, options, correctAnswerIndex, explanation, optionExplanations, keyTakeaway, category, difficulty, ageGroup, source)
- `QuizSession` (sessionId, questions, currentIndex, answers, score, timeSpentMs, unfocusViolations, isAntiCheatPassed)
- `MistakeEntry` (question, wrongAnswerIndex, count, lastMissedTimestamp, nextReviewTimestamp, consecutiveCorrect)
- `LeaderboardEntry` (userId, displayName, avatar, score, consecutiveStreak, fastestTimeSec, ageGroup, timestamp)

### 3.2 Age Adaptive Theme Engine
Ensure components evaluate `userProfile.ageGroup` to apply appropriate styling:
- `'toddler'`: Extra large text (`text-2xl`), simple 2-choice buttons, bright playful colors (amber/emerald/sky), auto-speech audio button.
- `'primary'`: Colorful comic/arcade accents, animated badges, sound toggles, standard 4 choices.
- `'secondary'`: Clean indigo/slate styling, focus timer bar, past-paper exam mode.
- `'adult'`: High-density executive dashboard, statistical analytics breakdown, speed challenge mode.

### 3.3 Anti-Cheating Implementation Rules
- Wrap quiz execution container with tab switch detection:
```typescript
document.addEventListener('visibilitychange', () => {
  if (document.hidden && isQuizActive) {
    logViolation('tab_switch');
  }
});
```
- Disable context menu & selection during active test:
```typescript
<div className={isQuizActive ? "select-none" : ""} onContextMenu={(e) => isQuizActive && e.preventDefault()}>
```

---

## 4. Testing & Verification Checklist
Before finishing any modification or component:
1. Run `compile_applet` to ensure there are no TypeScript or build errors.
2. Verify all buttons and state switches work without silent failures.
3. Check offline compatibility by verifying `localStorage` / `IndexedDB` sync works without internet dependencies.

## Follow-up agent

    ### What this is
    Adaptive learning and MCQ site for ages 2–99. Vite + React.

    ### How to run
    npm install
npm run dev

    ### Who wrote most of it
    AI Studio Agent. Current branch `main`. The branch name is the agent label when it starts with claude-code, codex, mac-cursor, or mac-codex.

    ### Rules for the next agent
    - Clone this repository on a new machine. Do not copy the Mac folder.
    - Never commit `venv`, `.venv`, `node_modules`, `__pycache__`, or `.DS_Store`.
    - Never commit `.env`, API keys, cookies, or secret files. They stay on the machine that uses them.
    - Never commit a file larger than 50 MB. Leave it on disk. GitHub will reject the push.
    - Never hardcode `/Users/six` or a Windows drive letter. Use an environment variable and `pathlib` or `path.join`.
    - A Mac virtualenv does not run on Windows or Linux. Create a new one and reinstall.
    - Do not delete large files that were left out of git. They exist only on the Mac until someone copies them on purpose.
