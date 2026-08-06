import React from 'react';
import { MistakeEntry, Question, AgeGroup } from '../types';
import { RefreshCw, CheckCircle, ShieldAlert, BookOpen } from 'lucide-react';
import { Language, t } from '../services/i18n';

interface MistakeVaultViewProps {
  vault: MistakeEntry[];
  ageGroup: AgeGroup;
  onStartRedoSession: (questions: Question[]) => void;
  currentLanguage: Language;
}

export const MistakeVaultView: React.FC<MistakeVaultViewProps> = ({
  vault,
  ageGroup,
  onStartRedoSession,
  currentLanguage
}) => {
  const handleRedoAll = () => {
    if (vault.length === 0) return;
    const questionsToRedo = vault.map((v) => v.question);
    onStartRedoSession(questionsToRedo);
  };

  return (
    <div className="max-w-3xl mx-auto my-6 px-4">
      {/* Header Banner */}
      <div className="bg-zinc-900 rounded-xl p-5 text-white shadow-xs mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-black">{t('mistakeVaultBannerTitle', currentLanguage)}</h1>
          </div>

          <button
            disabled={vault.length === 0}
            onClick={handleRedoAll}
            className={`px-4 py-2 rounded-md font-bold text-xs flex items-center space-x-1.5 transition-all whitespace-nowrap cursor-pointer ${
              vault.length > 0
                ? 'bg-white text-zinc-900 hover:bg-zinc-100'
                : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t('redoAllBtn', currentLanguage, { count: vault.length })}</span>
          </button>
        </div>
      </div>

      {/* Vault List */}
      {vault.length === 0 ? (
        <div className="bg-white rounded-xl border-2 border-zinc-200 p-10 text-center shadow-xs">
          <div className="w-12 h-12 bg-zinc-900 text-white rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-zinc-900">{t('emptyVaultTitle', currentLanguage)}</h3>
        </div>
      ) : (
        <div className="space-y-3">
          {vault.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-lg border-2 border-zinc-200 p-4 shadow-xs hover:border-zinc-900 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div className="space-y-1.5 max-w-xl">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold bg-zinc-900 text-white px-2 py-0.5 rounded-md">
                    {t('missedTimes', currentLanguage, { count: entry.count })}
                  </span>
                  <span className="text-[10px] font-bold bg-zinc-100 text-zinc-800 border border-zinc-200 px-2 py-0.5 rounded-md">
                    {t('streakToErase', currentLanguage, { count: entry.consecutiveCorrect })}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-medium">
                    {entry.question.topicTag || entry.question.category}
                  </span>
                </div>

                <h3 className="font-bold text-zinc-900 text-sm">
                  {entry.question.questionText}
                </h3>
              </div>

              <button
                onClick={() => onStartRedoSession([entry.question])}
                className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-md text-xs flex items-center space-x-1 self-start md:self-center whitespace-nowrap cursor-pointer transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t('practiceQuestionBtn', currentLanguage)}</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
