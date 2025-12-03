import { supabase } from "@/integrations/supabase/client";

export interface SummaryResponse {
  bullets: string[];
  keyPoints: string[];
}

export interface Question {
  question: string;
  options: string[];
  correct: number;
}

export interface QuizResponse {
  questions: Question[];
}

export interface Flashcard {
  term: string;
  definition: string;
}

export interface FlashcardsResponse {
  flashcards: Flashcard[];
}

export interface AskResponse {
  answer: string;
}

export async function generateSummary(notes: string): Promise<SummaryResponse> {
  const { data, error } = await supabase.functions.invoke('study-assistant', {
    body: { action: 'summarize', notes },
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function generateQuiz(notes: string): Promise<QuizResponse> {
  const { data, error } = await supabase.functions.invoke('study-assistant', {
    body: { action: 'quiz', notes },
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function generateFlashcards(notes: string): Promise<FlashcardsResponse> {
  const { data, error } = await supabase.functions.invoke('study-assistant', {
    body: { action: 'flashcards', notes },
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function askAI(question: string, context?: string): Promise<AskResponse> {
  const { data, error } = await supabase.functions.invoke('study-assistant', {
    body: { action: 'ask', question, context },
  });

  if (error) throw new Error(error.message);
  return data;
}
