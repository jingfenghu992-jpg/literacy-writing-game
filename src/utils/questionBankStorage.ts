import { defaultQuestionBank } from '../data/defaultQuestionBank';
import type { QuestionBank } from '../types';

export const QUESTION_BANK_STORAGE_KEY = 'literacy_game_question_bank_v1';

export function loadQuestionBank(): QuestionBank {
  try {
    const raw = window.localStorage.getItem(QUESTION_BANK_STORAGE_KEY);
    if (!raw) return structuredClone(defaultQuestionBank);
    const parsed = JSON.parse(raw) as QuestionBank;
    if (!parsed?.levels || parsed.levels.length !== 8) return structuredClone(defaultQuestionBank);
    return parsed;
  } catch {
    return structuredClone(defaultQuestionBank);
  }
}

export function saveQuestionBank(bank: QuestionBank) {
  window.localStorage.setItem(QUESTION_BANK_STORAGE_KEY, JSON.stringify(bank));
}

export function resetQuestionBank(): QuestionBank {
  window.localStorage.removeItem(QUESTION_BANK_STORAGE_KEY);
  return structuredClone(defaultQuestionBank);
}
