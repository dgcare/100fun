import React, { useState } from 'react';
import { SyllabusUpload, AgeGroup, Question } from '../types';
import { SAMPLE_SYLLABUSES } from '../data/sampleSyllabus';
import { GeminiParserService } from '../services/geminiParser';
import { Upload, Sparkles, BookOpen, FileText, CheckCircle2, Loader2 } from 'lucide-react';

interface UploadSyllabusViewProps {
  ageGroup: AgeGroup;
  savedUploads: SyllabusUpload[];
  onSyllabusCreated: (syllabus: SyllabusUpload) => void;
  onStartQuizFromSyllabus: (questions: Question[], title: string) => void;
}

export const UploadSyllabusView: React.FC<UploadSyllabusViewProps> = ({
  ageGroup,
  savedUploads,
  onSyllabusCreated,
  onStartQuizFromSyllabus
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
    <div className="max-w-4xl mx-auto my-6 px-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl mb-6">
        <div className="flex items-center space-x-2 text-amber-200 text-xs font-bold uppercase tracking-wider mb-1">
          <Sparkles className="w-4 h-4" />
          <span>Syllabus, Textbook & Past Paper MCQ Generator</span>
        </div>
        <h1 className="text-2xl font-black">Upload Study Material</h1>
        <p className="text-sm text-amber-100 mt-1 max-w-xl">
          Upload or paste any textbook chapter, exam past paper, or syllabus text. AI will instantly generate deep reading MCQs with explanations!
        </p>
      </div>

      {/* Pre-loaded Sample Syllabuses */}
      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-600" />
          <span>Or Try A Pre-Loaded Sample Syllabus</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAMPLE_SYLLABUSES.map((sample) => (
            <div
              key={sample.id}
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 inline-block mb-2">
                  {sample.subject} • {sample.ageGroup}
                </span>
                <h4 className="font-bold text-slate-900 text-sm mb-1">{sample.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{sample.content}</p>
              </div>

              <button
                onClick={() => handleLoadSample(sample)}
                className="mt-4 w-full py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg shadow-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Practice Sample ({sample.parsedQuestions.length} Questions)</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Upload Form */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs mb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Upload className="w-5 h-5 text-indigo-600" />
          <span>Upload Custom Syllabus or Past Paper Text</span>
        </h2>

        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Material / Exam Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Chapter 4 Cellular Biology Past Paper"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Subject Category
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-none"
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
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Textbook Content, Excerpt, or Past Paper Text
            </label>
            <textarea
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste syllabus text, definitions, or exam questions here..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-none font-sans"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isParsing}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-transform active:scale-95 flex items-center space-x-2"
            >
              {isParsing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Parsing Text with AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Reading MCQs</span>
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
            <span>Your Previously Parsed Syllabuses ({savedUploads.length})</span>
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
                  className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-lg text-xs flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Practice Session</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
