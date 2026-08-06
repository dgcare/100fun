# Universal Adaptive Learning & MCQ Platform (Ages 2 – 99)

A mobile-friendly and web-accessible adaptive learning platform designed to make users of all ages actively read, comprehend, and excel through AI-driven MCQs, past-paper uploads, offline pattern tracking, mistake redo vaults, anti-cheat leaderboards, and gamified reward systems.

---

## 📚 Documentation Index
- 📄 **[Product Requirements Document (PRD)](/REQUIREMENTS.md)**: Full breakdown of target demographics, features, reading pedagogical model, and non-functional requirements.
- 📐 **[System Architecture](/ARCHITECTURE.md)**: Data flows, Local AI adaptive delivery algorithm, Wrong Answer Explanation Algorithm (WAEA), Anti-Cheat security specs, and Age Theme configs.
- 🤖 **[AI Agent & Developer Guide](/AGENTS.md)**: Directory layout, state conventions, component blueprints, and onboarding instructions for AI agents.

---

## 🌟 Key Features Overview

### 1. Age-Adaptive Experience (Ages 2 to 99)
- **Toddlers (Ages 2–5)**: Large touch controls, playful themes, audio speech synthesis, visual MCQs.
- **Primary (Ages 6–12)**: Arcade gamification, comic aesthetics, avatar streak badges.
- **Secondary (Ages 13–18)**: High school syllabus alignment, past paper prep, focus timer.
- **University & Adults (Ages 19–99)**: Professional certifications, higher ed research papers, speed drills, analytical insights.

### 2. Deep Reading Focus
Designed around active comprehension: participants read the text, instructions, and multi-option explanations thoroughly before answering.

### 3. Syllabus, Textbook & Past Paper Uploads
Upload PDFs, text files, or scan exam papers. The integrated Gemini AI parsing engine generates custom, topic-specific MCQs instantly.

### 4. Local AI Engine & Offline First
Tracks accuracy, answer velocity, and topic weakness vectors on-device without requiring an internet connection.

### 5. Mistake Vault & Explanations
Automatically stores incorrectly answered questions. Generates detailed multi-step explanations breaking down *why* wrong options are incorrect and *why* the right answer is logically sound.

### 6. Gamification & Leaderboards
- Unbroken Day Login Streaks
- Consecutive Correct Streaks
- Fastest Speed Drills & High Scores
- Unlockable Badges
- Social Graphic Card Generator for sharing milestones

### 7. Anti-Cheating System
Tab-switch detection, text selection copy blocks, randomized question keys, and HMAC token signature verification.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```
