import React, { useState, useEffect } from 'react';
import { Question, AgeGroup } from '../types';
import { Volume2, CheckCircle2, XCircle, ArrowRight, Lightbulb, AlertTriangle, HelpCircle } from 'lucide-react';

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
  unfocusViolations
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    // If toddler mode and new question, optionally auto-speak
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
      utterance.onstart = () => setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Age group specific theme layout styles
  const isToddler = ageGroup === 'toddler';
  const isPrimary = ageGroup === 'primary';
  const isAdult = ageGroup === 'adult';

  const cardContainerClass = isToddler
    ? 'bg-amber-50/90 border-4 border-amber-300 rounded-3xl p-6 shadow-xl'
    : isPrimary
    ? 'bg-white border-2 border-emerald-300 rounded-2xl p-6 shadow-lg'
    : isAdult
    ? 'bg-slate-900 border border-slate-800 text-slate-100 rounded-xl p-6 shadow-2xl'
    : 'bg-white border border-slate-200 rounded-2xl p-6 shadow-md';

  const optionButtonClass = (index: number) => {
    const isChosen = selectedOption === index;
    const isCorrect = index === question.correctAnswerIndex;

    if (!isSubmitted) {
      if (isToddler) {
        return 'w-full py-5 px-6 rounded-2xl text-xl font-black transition-all border-4 bg-white hover:bg-amber-100 border-amber-400 text-amber-900 text-left flex items-center justify-between shadow-md active:scale-98';
      }
      if (isPrimary) {
        return 'w-full py-4 px-5 rounded-xl text-lg font-bold transition-all border-2 bg-white hover:bg-emerald-50 border-emerald-300 text-slate-800 text-left flex items-center justify-between shadow-xs active:scale-99';
      }
      if (isAdult) {
        return `w-full py-3 px-4 rounded-lg text-sm font-semibold transition-all border ${
          isChosen ? 'border-cyan-400 bg-cyan-950/60 text-cyan-200' : 'border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200'
        } text-left flex items-center justify-between`;
      }
      return `w-full py-3.5 px-4 rounded-xl text-base font-medium transition-all border ${
        isChosen ? 'border-indigo-600 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-500/20' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
      } text-left flex items-center justify-between`;
    }

    // Submitted state colors
    if (isCorrect) {
      return 'w-full py-4 px-5 rounded-xl text-base font-bold bg-emerald-100 border-2 border-emerald-500 text-emerald-950 text-left flex items-center justify-between shadow-xs';
    }
    if (isChosen && !isCorrect) {
      return 'w-full py-4 px-5 rounded-xl text-base font-bold bg-rose-100 border-2 border-rose-500 text-rose-950 text-left flex items-center justify-between shadow-xs';
    }
    return 'w-full py-3.5 px-4 rounded-xl text-base font-medium bg-slate-100/60 border border-slate-200 text-slate-400 text-left flex items-center justify-between opacity-60';
  };

  return (
    <div className={`max-w-3xl mx-auto my-4 ${cardContainerClass}`}>
      
      {/* Top Header & Progress */}
      <div className="flex items-center justify-between mb-4 border-b border-slate-200/40 pb-3">
        <div className="flex items-center space-x-2">
          <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
            isAdult ? 'bg-cyan-950 text-cyan-400 border border-cyan-800' : 'bg-indigo-100 text-indigo-800'
          }`}>
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
            isAdult ? 'text-slate-400' : 'text-slate-500 bg-slate-100'
          }`}>
            Topic: {question.topicTag || question.category}
          </span>
        </div>

        {/* Audio Read-Aloud Button */}
        <button
          onClick={speakQuestionText}
          className={`p-2 rounded-full transition-transform active:scale-90 ${
            isPlayingAudio ? 'bg-amber-400 text-slate-900 animate-bounce' : isAdult ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
          title="Read question aloud"
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      {/* Anti-Cheat Warning Badge */}
      {unfocusViolations > 0 && (
        <div className="mb-4 bg-amber-50 border border-amber-300 text-amber-900 px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-pulse">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Tab switch recorded ({unfocusViolations} unfocus event). Maintain focus for full streak points!</span>
        </div>
      )}

      {/* Reading Passage Box (if available) */}
      {question.passageText && (
        <div className={`mb-4 p-4 rounded-xl border ${
          isAdult ? 'bg-slate-800/60 border-slate-700 text-slate-200' : 'bg-amber-50/70 border-amber-200 text-slate-800'
        }`}>
          <div className="flex items-center space-x-2 mb-1 text-xs font-bold text-amber-700 uppercase tracking-wide">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Reading Passage / Excerpt</span>
          </div>
          <p className="text-sm italic font-serif leading-relaxed font-normal">
            "{question.passageText}"
          </p>
        </div>
      )}

      {/* Instruction Text */}
      {question.instructionText && (
        <div className="mb-2 text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg inline-block">
          💡 Guide: {question.instructionText}
        </div>
      )}

      {/* Main Question Text */}
      <h2 className={`font-bold my-3 leading-snug ${
        isToddler ? 'text-2xl text-amber-950' : isAdult ? 'text-lg text-slate-100' : 'text-xl text-slate-900'
      }`}>
        {question.questionText}
      </h2>

      {/* MCQ Options */}
      <div className="space-y-3 my-6">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            disabled={isSubmitted}
            onClick={() => onSelectOption(idx)}
            className={optionButtonClass(idx)}
          >
            <div className="flex items-center space-x-3">
              <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                isSubmitted && idx === question.correctAnswerIndex
                  ? 'bg-emerald-600 text-white'
                  : isSubmitted && selectedOption === idx
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-200 text-slate-700'
              }`}>
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{option}</span>
            </div>

            {isSubmitted && idx === question.correctAnswerIndex && (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />
            )}
            {isSubmitted && selectedOption === idx && idx !== question.correctAnswerIndex && (
              <XCircle className="w-5 h-5 text-rose-600 shrink-0 ml-2" />
            )}
          </button>
        ))}
      </div>

      {/* Post-Answer Detailed Reading Explanation */}
      {isSubmitted && (
        <div className="mt-6 pt-5 border-t border-slate-200/60 animate-fade-in space-y-4">
          
          {/* Explanation Box */}
          <div className={`p-4 rounded-xl border ${
            selectedOption === question.correctAnswerIndex
              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
              : 'bg-rose-50/80 border-rose-200 text-rose-950'
          }`}>
            <h3 className="font-bold text-sm flex items-center space-x-2 mb-2">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>
                {selectedOption === question.correctAnswerIndex
                  ? 'Great Job! Here is why your answer is correct:'
                  : 'Explanation & Reading Analysis:'}
              </span>
            </h3>

            <p className="text-sm leading-relaxed mb-3">
              {question.explanation}
            </p>

            {/* Individual Option Evaluator */}
            {selectedOption !== null && question.optionExplanations && question.optionExplanations[selectedOption] && (
              <div className="text-xs bg-white/80 p-2.5 rounded-lg border border-slate-200/80 font-medium text-slate-700">
                <strong>Your choice ({String.fromCharCode(65 + selectedOption)}):</strong> {question.optionExplanations[selectedOption]}
              </div>
            )}
          </div>

          {/* Key Takeaway Memory Hook */}
          {question.keyTakeaway && (
            <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-xl flex items-start space-x-2.5">
              <span className="text-lg">📌</span>
              <div>
                <span className="text-xs font-bold text-indigo-900 block uppercase tracking-wide">Key Rule to Remember</span>
                <p className="text-xs font-semibold text-indigo-800">{question.keyTakeaway}</p>
              </div>
            </div>
          )}

          {/* Next Button */}
          <div className="flex justify-end pt-2">
            <button
              onClick={onNextQuestion}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md flex items-center space-x-2 transition-transform active:scale-95"
            >
              <span>{currentIndex + 1 < totalQuestions ? 'Next Question' : 'Complete Session'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
