import React from 'react';
import { MistakeEntry, Question, AgeGroup } from '../types';
import { RefreshCw, CheckCircle, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';

interface MistakeVaultViewProps {
  vault: MistakeEntry[];
  ageGroup: AgeGroup;
  onStartRedoSession: (questions: Question[]) => void;
}

export const MistakeVaultView: React.FC<MistakeVaultViewProps> = ({
  vault,
  ageGroup,
  onStartRedoSession
}) => {
  const handleRedoAll = () => {
    if (vault.length === 0) return;
    const questionsToRedo = vault.map((v) => v.question);
    onStartRedoSession(questionsToRedo);
  };

  return (
    <div className="max-w-4xl mx-auto my-6 px-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 rounded-2xl p-6 text-white shadow-xl mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-rose-200 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldAlert className="w-4 h-4" />
              <span>Spaced Repetition & Learning Vault</span>
            </div>
            <h1 className="text-2xl font-black">Mistake Vault</h1>
            <p className="text-sm text-rose-100 mt-1 max-w-xl">
              Making mistakes is how real learning happens! Practice your missed questions again to achieve 3 consecutive correct answers and permanently erase them.
            </p>
          </div>

          <button
            disabled={vault.length === 0}
            onClick={handleRedoAll}
            className={`px-5 py-3 rounded-xl font-bold shadow-lg flex items-center space-x-2 transition-transform active:scale-95 ${
              vault.length > 0
                ? 'bg-white text-rose-700 hover:bg-rose-50'
                : 'bg-rose-800/50 text-rose-300 cursor-not-allowed'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Redo All ({vault.length})</span>
          </button>
        </div>
      </div>

      {/* Vault List */}
      {vault.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Your Mistake Vault is Empty!</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
            Fantastic job! You have erased all previous mistakes. Keep practicing quizzes to maintain your streak!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {vault.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-rose-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded-full">
                    Missed {entry.count} {entry.count === 1 ? 'time' : 'times'}
                  </span>
                  <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                    {entry.consecutiveCorrect}/3 Correct Streak to Erase
                  </span>
                  <span className="text-xs text-slate-400">
                    Topic: {entry.question.topicTag || entry.question.category}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-base">
                  {entry.question.questionText}
                </h3>

                {entry.question.keyTakeaway && (
                  <p className="text-xs text-indigo-700 bg-indigo-50 p-2 rounded-lg font-medium inline-block">
                    💡 Memory Rule: {entry.question.keyTakeaway}
                  </p>
                )}
              </div>

              <button
                onClick={() => onStartRedoSession([entry.question])}
                className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 rounded-xl text-xs flex items-center space-x-1.5 self-start md:self-center whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Practice Question</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
