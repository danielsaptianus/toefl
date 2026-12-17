/**
 * Dataset registry for Standard TOEFL ITP vs Beginner Practice Mode
 */
import { TOEFL_DATA } from './questions.js';
import { BEGINNER_TOEFL_DATA } from './beginnerQuestions.js';

export const DATASETS = {
  standard: {
    ...TOEFL_DATA,
    id: 'standard',
    label: 'Standar TOEFL ITP',
    badge: 'Standar (B1–C1)'
  },
  beginner: BEGINNER_TOEFL_DATA
};

export function getDataset(difficulty = 'standard') {
  return difficulty === 'beginner' ? DATASETS.beginner : DATASETS.standard;
}
