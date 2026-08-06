import React from 'react';
import { AgeGroup, UserProfile } from '../types';
import { X, CheckCircle, Sparkles, Smile, GraduationCap, Briefcase } from 'lucide-react';
import { Language, t } from '../services/i18n';

interface AgeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  onSelectAgeGroup: (ageGroup: AgeGroup, name: string, age: number) => void;
  currentLanguage: Language;
}

export const AgeSelector: React.FC<AgeSelectorProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onSelectAgeGroup,
  currentLanguage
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
  }[] = [
    {
      id: 'toddler',
      title: t('toddlerTitle', currentLanguage),
      ageRange: t('toddlerRange', currentLanguage),
      defaultAge: 4,
      avatar: '🐣',
      icon: <Smile className="w-6 h-6 text-amber-500" />,
      color: 'border-amber-400 bg-amber-50/50 hover:bg-amber-50',
      description: t('toddlerDesc', currentLanguage),
    },
    {
      id: 'primary',
      title: t('primaryTitle', currentLanguage),
      ageRange: t('primaryRange', currentLanguage),
      defaultAge: 9,
      avatar: '🦁',
      icon: <Sparkles className="w-6 h-6 text-emerald-500" />,
      color: 'border-emerald-400 bg-emerald-50/50 hover:bg-emerald-50',
      description: t('primaryDesc', currentLanguage),
    },
    {
      id: 'secondary',
      title: t('secondaryTitle', currentLanguage),
      ageRange: t('secondaryRange', currentLanguage),
      defaultAge: 16,
      avatar: '🦊',
      icon: <GraduationCap className="w-6 h-6 text-indigo-500" />,
      color: 'border-indigo-400 bg-indigo-50/50 hover:bg-indigo-50',
      description: t('secondaryDesc', currentLanguage),
    },
    {
      id: 'adult',
      title: t('adultTitle', currentLanguage),
      ageRange: t('adultRange', currentLanguage),
      defaultAge: 25,
      avatar: '🧠',
      icon: <Briefcase className="w-6 h-6 text-slate-700" />,
      color: 'border-slate-400 bg-slate-50/50 hover:bg-slate-50',
      description: t('adultDesc', currentLanguage),
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{t('ageModalTitle', currentLanguage)}</h2>
            <p className="text-sm text-slate-500">
              {t('ageModalSubtitle', currentLanguage)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-5">
          {ageOptions.map((opt) => {
            const isSelected = currentProfile.ageGroup === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => {
                  onSelectAgeGroup(opt.id, `${opt.title}`, opt.defaultAge);
                  onClose();
                }}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'border-zinc-900 bg-zinc-900 text-white shadow-xs'
                    : 'border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-900'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{opt.avatar}</span>
                  <div>
                    <h3 className="font-bold text-sm">{opt.title}</h3>
                    <span className={`text-[10px] font-semibold ${isSelected ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      {opt.ageRange}
                    </span>
                  </div>
                </div>

                {isSelected && <CheckCircle className="w-5 h-5 text-white" />}
              </div>
            );
          })}
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {t('confirmSelection', currentLanguage)}
          </button>
        </div>
      </div>
    </div>
  );
};
