import React, { useState, useEffect } from 'react';
import { Question, AgeGroup } from '../types';
import { Volume2, CheckCircle2, XCircle, ArrowRight, Lightbulb, AlertTriangle, HelpCircle } from 'lucide-react';
import { Language, t } from '../services/i18n';

interface QuizCardProps {
  question: Question;
  ageGroup: AgeGroup;
  selectedOption: number | null;
  isSubmitted: boolean;
  onSelectOption: (optionIndex: number) => void;
  onNextQuestion: () => void;
  currentIndex: number;
  totalQuestions: number;
  unfocusViolations: number;
  currentLanguage: Language;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  question,
  ageGroup,
  selectedOption,
  isSubmitted,
  onSelectOption,
  onNextQuestion,
  currentIndex,
  totalQuestions,
  unfocusViolations,
  currentLanguage
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    if (ageGroup === 'toddler' && !isSubmitted) {
      speakQuestionText();
    }
  }, [question.id, ageGroup]);

  const speakQuestionText = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToSpeak = `${question.questionText}. ${question.options.join('. ')}`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = ageGroup === 'toddler' ? 0.85 : 1.0;
      if (currentLanguage === 'zh-HK') utterance.lang = 'zh-HK';
      else if (currentLanguage === 'zh-CN') utterance.lang = 'zh-CN';
      else utterance.lang = 'en-GB';

      utterance.onstart = () => setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const optionButtonClass = (index: number) => {
    const isChosen = selectedOption === index;
    const isCorrect = index === question.correctAnswerIndex;

    if (!isSubmitted) {
      if (isChosen) {
        return 'w-full py-3.5 px-4 rounded-lg text-sm font-bold border-2 border-zinc-900 bg-zinc-900 text-white text-left flex items-center justify-between cursor-pointer transition-all';
      }
      return 'w-full py-3.5 px-4 rounded-lg text-sm font-bold border-2 border-zinc-200 bg-white hover:bg-zinc-100 hover:border-zinc-400 text-zinc-900 text-left flex items-center justify-between cursor-pointer transition-all';
    }

    // Submitted state
    if (isCorrect) {
      return 'w-full py-3.5 px-4 rounded-lg text-sm font-bold bg-zinc-900 text-white border-2 border-zinc-900 text-left flex items-center justify-between shadow-xs';
    }
    if (isChosen && !isCorrect) {
      return 'w-full py-3.5 px-4 rounded-lg text-sm font-bold bg-zinc-100 border-2 border-zinc-400 text-zinc-900 text-left flex items-center justify-between';
    }
    return 'w-full py-3.5 px-4 rounded-lg text-sm font-medium bg-zinc-50 border border-zinc-200 text-zinc-400 text-left flex items-center justify-between opacity-50';
  };

  return (
    <div className="max-w-2xl mx-auto my-4 bg-white border-2 border-zinc-900 rounded-xl p-6 shadow-xs">
      
      {/* Top Header & Progress */}
      <div className="flex items-center justify-between mb-4 border-b border-zinc-200 pb-3">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-black uppercase tracking-wider bg-zinc-900 text-white px-2.5 py-1 rounded-md">
            {t('questionProgress', currentLanguage, { current: currentIndex + 1, total: totalQuestions })}
          </span>
          <span className="text-xs font-bold text-zinc-600 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded-md">
            {question.topicTag || question.category}
          </span>
        </div>

        {/* Audio Button */}
        <button
          onClick={speakQuestionText}
          className={`p-2 rounded-md transition-transform active:scale-90 cursor-pointer ${
            isPlayingAudio ? 'bg-zinc-900 text-white animate-bounce' : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
          }`}
          title={t('readAloud', currentLanguage)}
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      {/* Anti-Cheat Warning Badge */}
      {unfocusViolations > 0 && (
        <div className="mb-4 bg-zinc-100 border border-zinc-900 text-zinc-900 px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{t('tabSwitchWarning', currentLanguage, { count: unfocusViolations })}</span>
        </div>
      )}

      {/* Reading Passage Box (if available) */}
      {question.passageText && (
        <div className="mb-4 p-3.5 rounded-lg border border-zinc-300 bg-zinc-50 text-zinc-900">
          <div className="flex items-center space-x-1.5 mb-1 text-xs font-bold uppercase tracking-wide text-zinc-600">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t('readingPassageTitle', currentLanguage)}</span>
          </div>
          <p className="text-sm italic font-serif leading-relaxed">
            "{question.passageText}"
          </p>
        </div>
      )}

      {/* Instruction Text */}
      {question.instructionText && (
        <div className="mb-2 text-xs font-bold text-zinc-700 bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-md inline-block">
          💡 {question.instructionText}
        </div>
      )}

      {/* Main Question Text */}
      <h2 className="text-lg font-black my-3 leading-snug text-zinc-900">
        {question.questionText}
      </h2>

      {/* MCQ Options */}
      <div className="space-y-2.5 my-5">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            disabled={isSubmitted}
            onClick={() => onSelectOption(idx)}
            className={optionButtonClass(idx)}
          >
            <div className="flex items-center space-x-3">
              <span className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                isSubmitted && idx === question.correctAnswerIndex
                  ? 'bg-white text-zinc-900'
                  : selectedOption === idx
                  ? 'bg-white text-zinc-900'
                  : 'bg-zinc-100 text-zinc-800 border border-zinc-300'
              }`}>
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{option}</span>
            </div>

            {isSubmitted && idx === question.correctAnswerIndex && (
              <CheckCircle2 className="w-5 h-5 text-white shrink-0 ml-2" />
            )}
            {isSubmitted && selectedOption === idx && idx !== question.correctAnswerIndex && (
              <XCircle className="w-5 h-5 text-zinc-900 shrink-0 ml-2" />
            )}
          </button>
        ))}
      </div>

      {/* Post-Answer Reading Explanation */}
      {isSubmitted && (
        <div className="mt-5 pt-4 border-t border-zinc-200 space-y-3">
          
          <div className="p-4 rounded-lg border border-zinc-300 bg-zinc-50 text-zinc-900">
            <h3 className="font-bold text-xs uppercase tracking-wide flex items-center space-x-1.5 mb-1.5 text-zinc-700">
              <Lightbulb className="w-4 h-4 text-zinc-900" />
              <span>
                {selectedOption === question.correctAnswerIndex
                  ? t('explanationTitleCorrect', currentLanguage)
                  : t('explanationTitleIncorrect', currentLanguage)}
              </span>
            </h3>

            <p className="text-xs leading-relaxed font-medium mb-2">
              {question.explanation}
            </p>

            {selectedOption !== null && question.optionExplanations && question.optionExplanations[selectedOption] && (
              <div className="text-xs bg-white p-2 rounded-md border border-zinc-200 font-medium text-zinc-700 mt-2">
                <strong>{t('yourChoice', currentLanguage)} ({String.fromCharCode(65 + selectedOption)}):</strong> {question.optionExplanations[selectedOption]}
              </div>
            )}
          </div>

          {/* Key Takeaway */}
          {question.keyTakeaway && (
            <div className="bg-zinc-900 text-white p-3 rounded-lg flex items-start space-x-2">
              <span className="text-sm">📌</span>
              <div>
                <span className="text-[10px] font-bold block uppercase tracking-wider text-zinc-400">{t('keyRuleTitle', currentLanguage)}</span>
                <p className="text-xs font-semibold">{question.keyTakeaway}</p>
              </div>
            </div>
          )}

          {/* Next Button */}
          <div className="flex justify-end pt-2">
            <button
              onClick={onNextQuestion}
              className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs rounded-md shadow-xs flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <span>{currentIndex + 1 < totalQuestions ? t('nextQuestionBtn', currentLanguage) : t('completeSessionBtn', currentLanguage)}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
