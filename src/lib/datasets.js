/**
 * Dataset registry for Standard TOEFL ITP, Beginner Practice, PTESOL UPI, and Practice PTESOL
 */
import { TOEFL_DATA } from './questions.js';
import { BEGINNER_TOEFL_DATA } from './beginnerQuestions.js';
import { PTESOL_DATA } from './ptesolQuestions.js';
import { PTESOL_PRACTICE_DATA } from './ptesolPracticeQuestions.js';

export const DIFFICULTIES = ['standard', 'beginner', 'ptesol', 'ptesol_practice'];

export const DATASETS = {
  standard: {
    ...TOEFL_DATA,
    id: 'standard',
    label: 'Standar TOEFL ITP',
    badge: 'Standar (B1–C1)'
  },
  beginner: BEGINNER_TOEFL_DATA,
  ptesol: PTESOL_DATA,
  ptesol_practice: PTESOL_PRACTICE_DATA
};

export function getDataset(difficulty = 'standard') {
  return DATASETS[difficulty] || DATASETS.standard;
}
