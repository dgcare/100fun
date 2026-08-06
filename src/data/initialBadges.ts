import { Badge } from '../types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'first_step',
    name: 'First Reader',
    description: 'Complete your first reading MCQ quiz session',
    icon: '🐣',
    category: 'daily',
    requiredCount: 1,
    color: 'from-amber-400 to-orange-500'
  },
  {
    id: 'login_3',
    name: '3-Day Unbroken Streak',
    description: 'Log in and read for 3 consecutive days',
    icon: '🔥',
    category: 'streak',
    requiredCount: 3,
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 'login_7',
    name: 'Weekly Scholar',
    description: 'Maintain a 7-day unbroken login streak',
    icon: '⚡',
    category: 'weekly',
    requiredCount: 7,
    color: 'from-amber-500 to-yellow-400'
  },
  {
    id: 'login_30',
    name: 'Monthly Mastermind',
    description: 'Achieve a 30-day unbroken learning streak',
    icon: '👑',
    category: 'monthly',
    requiredCount: 30,
    color: 'from-purple-500 to-indigo-600'
  },
  {
    id: 'combo_5',
    name: '5-in-a-Row Sharpshooter',
    description: 'Answer 5 questions correctly in a row without making a mistake',
    icon: '🎯',
    category: 'streak',
    requiredCount: 5,
    color: 'from-emerald-400 to-teal-600'
  },
  {
    id: 'combo_15',
    name: '15 Consecutive Master',
    description: 'Hit a 15 consecutive correct answer streak',
    icon: '🚀',
    category: 'streak',
    requiredCount: 15,
    color: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'mistake_cleaner',
    name: 'Mistake Vault Eraser',
    description: 'Redo and master 5 previously missed questions in the Mistake Vault',
    icon: '🧹',
    category: 'mastery',
    requiredCount: 5,
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 'syllabus_hero',
    name: 'Syllabus Conqueror',
    description: 'Upload a textbook syllabus or past paper and generate AI questions',
    icon: '📜',
    category: 'mastery',
    requiredCount: 1,
    color: 'from-violet-500 to-purple-700'
  },
  {
    id: 'speed_demon',
    name: 'Lightning Reader',
    description: 'Complete a 5-question speed drill in under 45 seconds with >80% accuracy',
    icon: '⚡',
    category: 'daily',
    requiredCount: 1,
    color: 'from-cyan-400 to-blue-600'
  },
  {
    id: 'deep_reader',
    name: 'Deep Reading Champion',
    description: 'Accumulate over 10 minutes of active reading time across explanations and passages',
    icon: '📖',
    category: 'mastery',
    requiredCount: 600,
    color: 'from-emerald-500 to-green-700'
  }
];
