import { GoogleGenAI } from '@google/genai';
import { Question, AgeGroup, SyllabusUpload } from '../types';

export class GeminiParserService {
  /**
   * Generates structured MCQ questions from syllabus/textbook/past-paper text using Gemini
   */
  static async parseSyllabusToMCQs(
    title: string,
    subject: string,
    text: string,
    ageGroup: AgeGroup,
    questionCount: number = 4
  ): Promise<SyllabusUpload> {
    const apiKey = process.env.GEMINI_API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `
You are an expert educator creating high-quality reading comprehension and assessment multiple choice questions (MCQs) for students in the age group: "${ageGroup}".

Topic / Subject: ${subject}
Title: ${title}
Content Source Text:
"""
${text}
"""

Requirements:
1. Generate exactly ${questionCount} multiple choice questions (MCQs).
2. Each question MUST encourage careful reading of the text or passage.
3. For each question, provide:
   - questionText: clear, engaging question
   - passageText: short relevant snippet or passage from the text
   - instructionText: guided reading instruction
   - options: array of 4 distinct plausible options (for 'toddler' age group, 2-3 simple options)
   - correctAnswerIndex: 0-indexed integer of the correct option
   - explanation: thorough step-by-step reasoning
   - optionExplanations: array of 4 strings explaining WHY each option is right or wrong
   - keyTakeaway: 1 memorable rule or memory hook
   - difficulty: 'easy', 'medium', or 'hard'
   - topicTag: key subtopic

Format your output strictly as a JSON array of question objects without any markdown around it or with json block syntax.
`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json'
          }
        });

        const rawJson = response.text || '';
        const parsed = JSON.parse(rawJson);

        if (Array.isArray(parsed) && parsed.length > 0) {
          const questions: Question[] = parsed.map((item: any, idx: number) => ({
            id: `gen_${Date.now()}_${idx}`,
            questionText: item.questionText || `Question ${idx + 1} from ${title}`,
            passageText: item.passageText || text.substring(0, 200),
            instructionText: item.instructionText || 'Read the excerpt carefully before answering.',
            options: Array.isArray(item.options) ? item.options : ['Option A', 'Option B', 'Option C', 'Option D'],
            correctAnswerIndex: typeof item.correctAnswerIndex === 'number' ? item.correctAnswerIndex : 0,
            explanation: item.explanation || 'Detailed explanation based on the uploaded syllabus.',
            optionExplanations: Array.isArray(item.optionExplanations)
              ? item.optionExplanations
              : ['Option evaluation A', 'Option evaluation B', 'Option evaluation C', 'Option evaluation D'],
            keyTakeaway: item.keyTakeaway || 'Key concept from reading material.',
            category: subject,
            difficulty: item.difficulty || 'medium',
            ageGroup,
            source: 'ai',
            topicTag: item.topicTag || subject
          }));

          return {
            id: `syl_${Date.now()}`,
            title,
            ageGroup,
            subject,
            content: text,
            parsedQuestions: questions,
            createdAt: Date.now()
          };
        }
      } catch (err) {
        console.warn('Gemini API call failed or key not configured, falling back to local offline parser:', err);
      }
    }

    // Offline / Fallback Generator
    return this.generateOfflineSyllabusQuestions(title, subject, text, ageGroup, questionCount);
  }

  /**
   * Offline rule-based parser as fallback when offline or without API key
   */
  private static generateOfflineSyllabusQuestions(
    title: string,
    subject: string,
    text: string,
    ageGroup: AgeGroup,
    count: number
  ): SyllabusUpload {
    const sentences = text
      .split(/[.!?]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 15);

    const questions: Question[] = [];
    const loopCount = Math.min(count, Math.max(1, Math.floor(sentences.length / 2)));

    for (let i = 0; i < loopCount; i++) {
      const sentence = sentences[i * 2] || sentences[0];
      const keywords = sentence.split(' ').filter((w) => w.length > 5);
      const keyConcept = keywords[0] || 'Concept';

      questions.push({
        id: `off_${Date.now()}_${i}`,
        questionText: `Based on the reading passage, what is the main takeaway regarding "${keyConcept}"?`,
        passageText: sentence,
        instructionText: 'Read the passage snippet above carefully to spot the stated fact.',
        options: [
          sentence,
          `"${keyConcept}" has no relation to ${subject} according to the text.`,
          `The text contradicts ${sentence.toLowerCase()}.`,
          `This concept is only relevant in opposite conditions.`
        ],
        correctAnswerIndex: 0,
        explanation: `The passage explicitly states: "${sentence}". Careful reading confirms option A is directly supported.`,
        optionExplanations: [
          `Correct! Directly quoted from the reading passage: "${sentence}".`,
          `Incorrect. The text affirms ${keyConcept} as central to ${subject}.`,
          `Incorrect. The text directly supports this statement rather than contradicting it.`,
          `Incorrect. The passage gives a direct definition without opposite conditions.`
        ],
        keyTakeaway: `Key Rule: ${sentence}`,
        category: subject,
        difficulty: i % 2 === 0 ? 'easy' : 'medium',
        ageGroup,
        source: 'syllabus',
        topicTag: keyConcept
      });
    }

    return {
      id: `syl_offline_${Date.now()}`,
      title,
      ageGroup,
      subject,
      content: text,
      parsedQuestions: questions,
      createdAt: Date.now()
    };
  }
}
