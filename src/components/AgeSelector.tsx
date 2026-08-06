import React from 'react';
import { AgeGroup, UserProfile } from '../types';
import { X, CheckCircle, Sparkles, Smile, GraduationCap, Briefcase } from 'lucide-react';

interface AgeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  onSelectAgeGroup: (ageGroup: AgeGroup, name: string, age: number) => void;
}

export const AgeSelector: React.FC<AgeSelectorProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onSelectAgeGroup
}) => {
  if (!isOpen) return null;

  const ageOptions: {
    id: AgeGroup;
    title: string;
    ageRange: string;
    defaultAge: number;
    avatar: string;
    icon: React.ReactNode;
    color: string;
    description: string;
    features: string[];
  }[] = [
    {
      id: 'toddler',
      title: 'Preschool & Toddlers',
      ageRange: 'Ages 2 – 5',
      defaultAge: 4,
      avatar: '🐣',
      icon: <Smile className="w-6 h-6 text-amber-500" />,
      color: 'border-amber-400 bg-amber-50/50 hover:bg-amber-50',
      description: 'Extra-large touch controls, audio auto-read aloud, playful colors, and simple 2-3 option questions.',
      features: ['Audio voice read-aloud', 'Giant touch targets', 'Visual & phonetic MCQs', 'Emoji rewards']
    },
    {
      id: 'primary',
      title: 'Primary / Elementary',
      ageRange: 'Ages 6 – 12',
      defaultAge: 9,
      avatar: '🦁',
      icon: <Sparkles className="w-6 h-6 text-emerald-500" />,
      color: 'border-emerald-400 bg-emerald-50/50 hover:bg-emerald-50',
      description: 'Fun comic arcade theme, animated avatar badges, humorous stories, and standard 4-choice questions.',
      features: ['Comic & arcade layout', 'Story comprehension', 'Unlockable avatars', 'Streak combo badges']
    },
    {
      id: 'secondary',
      title: 'Secondary / High School',
      ageRange: 'Ages 13 – 18',
      defaultAge: 16,
      avatar: '🦊',
      icon: <GraduationCap className="w-6 h-6 text-indigo-500" />,
      color: 'border-indigo-400 bg-indigo-50/50 hover:bg-indigo-50',
      description: 'Clean focus mode, textbook syllabus past-paper prep, timer pressure, and deep explanation breakdowns.',
      features: ['Past paper exam mode', 'Syllabus PDF upload', 'Focus timer bar', 'Topic mastery analytics']
    },
    {
      id: 'adult',
      title: 'University & Lifelong Adults',
      ageRange: 'Ages 19 – 99',
      defaultAge: 25,
      avatar: '🧠',
      icon: <Briefcase className="w-6 h-6 text-slate-700" />,
      color: 'border-slate-400 bg-slate-50/50 hover:bg-slate-50',
      description: 'High-density executive dashboard, statistical analytics, speed challenge drills, and professional certifications.',
      features: ['Executive dashboard', 'Speed drills & high score streaks', 'Research paper MCQs', 'Deep rule hooks']
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Select Participant Age Group</h2>
            <p className="text-sm text-slate-500">
              The interface layout, typography, options, and question complexity adapt automatically!
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          {ageOptions.map((opt) => {
            const isSelected = currentProfile.ageGroup === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => {
                  onSelectAgeGroup(opt.id, `${opt.title} Learner`, opt.defaultAge);
                  onClose();
                }}
                className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                  isSelected ? 'border-indigo-600 bg-indigo-50/80 shadow-md ring-2 ring-indigo-500/30' : opt.color
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{opt.avatar}</span>
                    <div>
                      <h3 className="font-bold text-slate-900 flex items-center gap-2">
                        {opt.title}
                      </h3>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/80 text-slate-700 border border-slate-200 inline-block mt-0.5">
                        {opt.ageRange}
                      </span>
                    </div>
                  </div>
                  {isSelected && <CheckCircle className="w-6 h-6 text-indigo-600 fill-indigo-100" />}
                </div>

                <p className="text-xs text-slate-600 mt-3 leading-relaxed">{opt.description}</p>

                <div className="mt-4 pt-3 border-t border-slate-200/60 grid grid-cols-2 gap-1.5">
                  {opt.features.map((feat, i) => (
                    <span key={i} className="text-[11px] font-medium text-slate-600 flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1.5"></span>
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors"
          >
            Confirm Selection
          </button>
        </div>
      </div>
    </div>
  );
};
