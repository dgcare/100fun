import React, { useState } from 'react';
import { SyllabusUpload, AgeGroup, Question } from '../types';
import { SAMPLE_SYLLABUSES } from '../data/sampleSyllabus';
import { GeminiParserService } from '../services/geminiParser';
import { Upload, Sparkles, BookOpen, FileText, Loader2 } from 'lucide-react';
import { Language, t } from '../services/i18n';

interface UploadSyllabusViewProps {
  ageGroup: AgeGroup;
  savedUploads: SyllabusUpload[];
  onSyllabusCreated: (syllabus: SyllabusUpload) => void;
  onStartQuizFromSyllabus: (questions: Question[], title: string) => void;
  currentLanguage: Language;
}

export const UploadSyllabusView: React.FC<UploadSyllabusViewProps> = ({
  ageGroup,
  savedUploads,
  onSyllabusCreated,
  onStartQuizFromSyllabus,
  currentLanguage
}) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Science');
  const [content, setContent] = useState('');
  const [isParsing, setIsParsing] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !title.trim()) return;

    setIsParsing(true);
    try {
      const generated = await GeminiParserService.parseSyllabusToMCQs(
        title,
        subject,
        content,
        ageGroup,
        4
      );
      onSyllabusCreated(generated);
      setTitle('');
      setContent('');
      setIsParsing(false);
      onStartQuizFromSyllabus(generated.parsedQuestions, generated.title);
    } catch (err) {
      console.error('Parsing failed:', err);
      setIsParsing(false);
    }
  };

  const handleLoadSample = (sample: SyllabusUpload) => {
    onSyllabusCreated(sample);
    onStartQuizFromSyllabus(sample.parsedQuestions, sample.title);
  };

  return (
    <div className="max-w-3xl mx-auto my-6 px-4">
      {/* Header Banner */}
      <div className="bg-zinc-900 rounded-xl p-5 text-white shadow-xs mb-6">
        <h1 className="text-xl font-black">{t('uploadSyllabusTitle', currentLanguage)}</h1>
      </div>

      {/* Pre-loaded Sample Syllabuses */}
      <div className="mb-6">
        <h3 className="text-xs font-bold text-zinc-800 uppercase tracking-wide mb-2.5 flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-zinc-900" />
          <span>{t('trySampleSyllabus', currentLanguage)}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SAMPLE_SYLLABUSES.map((sample) => (
            <div
              key={sample.id}
              className="bg-white p-3.5 rounded-lg border-2 border-zinc-200 shadow-xs hover:border-zinc-900 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-800 border border-zinc-200 inline-block mb-1.5">
                  {sample.subject}
                </span>
                <h4 className="font-bold text-zinc-900 text-xs mb-1">{sample.title}</h4>
              </div>

              <button
                onClick={() => handleLoadSample(sample)}
                className="mt-3 w-full py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-md transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>{t('practiceSampleBtn', currentLanguage, { count: sample.parsedQuestions.length })}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Upload Form */}
      <div className="bg-white rounded-xl border-2 border-zinc-900 p-5 shadow-xs mb-6">
        <h2 className="text-sm font-black text-zinc-900 mb-3 flex items-center gap-1.5">
          <Upload className="w-4 h-4 text-zinc-900" />
          <span>{t('uploadCustomTextTitle', currentLanguage)}</span>
        </h2>

        <form onSubmit={handleGenerate} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-zinc-700 uppercase mb-1">
                {t('materialTitleLabel', currentLanguage)}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Chapter 4 Cellular Biology"
                className="w-full px-3 py-2 rounded-md border border-zinc-300 text-xs focus:ring-1 focus:ring-zinc-900 focus:border-zinc-900 outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-zinc-700 uppercase mb-1">
                {t('subjectCategoryLabel', currentLanguage)}
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-zinc-300 text-xs focus:ring-1 focus:ring-zinc-900 focus:border-zinc-900 outline-none bg-white"
              >
                <option value="Science">Science</option>
                <option value="Physics">Physics</option>
                <option value="Biology">Biology</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Literature">Literature & Reading</option>
                <option value="Economics">Economics & Business</option>
                <option value="General">General Knowledge</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-700 uppercase mb-1">
              {t('textbookContentLabel', currentLanguage)}
            </label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste syllabus text or notes here..."
              className="w-full px-3 py-2 rounded-md border border-zinc-300 text-xs focus:ring-1 focus:ring-zinc-900 focus:border-zinc-900 outline-none font-sans"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={isParsing}
              className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs rounded-md shadow-xs transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              {isParsing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{t('parsingWithAi', currentLanguage)}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t('generateMcqsBtn', currentLanguage)}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Previously Uploaded Syllabuses */}
      {savedUploads.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600" />
            <span>{t('previouslyParsedTitle', currentLanguage, { count: savedUploads.length })}</span>
          </h3>

          <div className="divide-y divide-slate-100 bg-white rounded-xl border border-slate-200">
            {savedUploads.map((syl) => (
              <div key={syl.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{syl.title}</h4>
                  <span className="text-xs text-slate-400">
                    {syl.subject} • {syl.parsedQuestions.length} Questions Generated
                  </span>
                </div>

                <button
                  onClick={() => onStartQuizFromSyllabus(syl.parsedQuestions, syl.title)}
                  className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{t('practiceSessionBtn', currentLanguage)}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
