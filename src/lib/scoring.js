/**
 * TOEFL ITP Scoring Engine (ES Module)
 * Converts raw section performance to authentic TOEFL ITP Scaled Scores (310 - 677)
 * and maps results to ETS CEFR proficiency levels.
 */

const LISTENING_CURVE = [
  [0.00, 31], [0.10, 33], [0.20, 37], [0.30, 41], [0.40, 44],
  [0.50, 48], [0.60, 51], [0.70, 54], [0.80, 58], [0.90, 62],
  [0.96, 66], [1.00, 68]
];

const STRUCTURE_CURVE = [
  [0.00, 31], [0.10, 33], [0.20, 37], [0.30, 40], [0.40, 43],
  [0.50, 46], [0.60, 50], [0.70, 53], [0.80, 57], [0.90, 61],
  [0.95, 65], [1.00, 68]
];

const READING_CURVE = [
  [0.00, 31], [0.10, 32], [0.20, 36], [0.30, 40], [0.40, 43],
  [0.50, 47], [0.60, 50], [0.70, 54], [0.80, 57], [0.90, 61],
  [0.96, 65], [1.00, 67]
];

function interpolateCurve(ratio, curve) {
  const clamped = Math.max(0, Math.min(1, ratio));
  for (let i = 0; i < curve.length - 1; i++) {
    const [x0, y0] = curve[i];
    const [x1, y1] = curve[i + 1];
    if (clamped >= x0 && clamped <= x1) {
      const t = (clamped - x0) / (x1 - x0);
      return Math.round(y0 + t * (y1 - y0));
    }
  }
  return curve[curve.length - 1][1];
}

export function getSectionScaledScore(sectionId, correctCount, totalCount) {
  if (!totalCount || totalCount <= 0) return 31;
  const ratio = correctCount / totalCount;
  switch (sectionId) {
    case 'listening':
      return interpolateCurve(ratio, LISTENING_CURVE);
    case 'structure':
      return interpolateCurve(ratio, STRUCTURE_CURVE);
    case 'reading':
      return interpolateCurve(ratio, READING_CURVE);
    default:
      return interpolateCurve(ratio, LISTENING_CURVE);
  }
}

export function calculateTotalScore(listeningScaled, structureScaled, readingScaled) {
  const rawTotal = ((listeningScaled + structureScaled + readingScaled) * 10) / 3;
  return Math.min(677, Math.max(310, Math.round(rawTotal)));
}

export function getCEFRLevel(totalScore) {
  if (totalScore >= 627) {
    return {
      level: 'C1',
      badge: 'Gold Certificate Level',
      title: 'Effective Operational Proficiency',
      summary: 'Sangat mahir memahami wacana akademik kompleks, struktur kalimat lanjut, dan nuansa makna tersirat.'
    };
  }
  if (totalScore >= 543) {
    return {
      level: 'B2',
      badge: 'Silver Certificate Level',
      title: 'Upper-Intermediate Academic',
      summary: 'Mampu mengikuti perkuliahan berbahasa Inggris dan memahami ide utama maupun detail teks akademik secara efektif.'
    };
  }
  if (totalScore >= 460) {
    return {
      level: 'B1',
      badge: 'Bronze Certificate Level',
      title: 'Intermediate Academic',
      summary: 'Memiliki pemahaman dasar yang baik untuk percakapan kampus dan teks akademik dengan kompleksitas sedang.'
    };
  }
  if (totalScore >= 337) {
    return {
      level: 'A2',
      badge: 'Elementary Foundation',
      title: 'Basic Academic User',
      summary: 'Mampu mengenali kosakata umum dan pola kalimat sederhana. Perbanyak latihan listening dan tata bahasa inti.'
    };
  }
  return {
    level: 'Below A2',
    badge: 'Foundation Stage',
    title: 'Beginner Level',
    summary: 'Disarankan memperkuat fondasi kosakata, tenses dasar, serta pemahaman bacaan bertahap.'
  };
}

export function getSectionFeedback(sectionId, scaledScore) {
  const high = scaledScore >= 58;
  const mid = scaledScore >= 48;

  const map = {
    listening: high
      ? 'Pemahaman konteks, inferensi, dan detail percakapan akademik sudah sangat kuat.'
      : mid
        ? 'Cukup baik menangkap ide utama; tingkatkan fokus pada makna tersirat (idiom & implied meaning).'
        : 'Latih mendengarkan percakapan pendek berbahasa Inggris dan fokus pada pembicara kedua di Part A.',
    structure: high
      ? 'Penguasaan tata bahasa akademik, klausa kompleks, dan paralelisme sudah sangat presisi.'
      : mid
        ? 'Pola kalimat utama sudah dipahami; perhatikan subject-verb agreement, reduced clauses, dan word form.'
        : 'Pelajari kembali struktur dasar kalimat (Subject + Verb), tenses, dan penggunaan preposisi.',
    reading: high
      ? 'Kecepatan membaca (skimming/scanning) dan analisis argumen teks akademik sangat baik.'
      : mid
        ? 'Mampu menemukan informasi tersurat; perbanyak latihan soal inferensi dan kosakata dalam konteks.'
        : 'Biasakan membaca kalimat topik tiap paragraf untuk memetakan ide utama sebelum menjawab detail.'
  };
  return map[sectionId] || '';
}
