// XAT 2027 marking scheme, shared by the calculator, leaderboard, percentile
// estimate and score graph so the rules live in one place.
//
// Part 1 (VALR, Decision Making, QA & DI):
//   +1 per correct answer, -0.25 per wrong answer.
//   The first 12 unattempted questions are free; each one beyond 12 costs 0.10.
//   (XAT 2026 and earlier allowed only 8 free skips.)
// Part 2 (General Knowledge): +1 per correct answer, no negative marking.
//   GK is not counted in the XAT percentile.

export const XAT_EXAM_YEAR = 2027;
export const XAT_CORRECT_MARK = 1;
export const XAT_WRONG_PENALTY = 0.25;
export const XAT_FREE_SKIPS = 12;
export const XAT_SKIP_PENALTY = 0.1;

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Part 1 section score before the skip penalty. */
export function xatSectionScore(correct: number, wrong: number): number {
  return (correct || 0) * XAT_CORRECT_MARK - (wrong || 0) * XAT_WRONG_PENALTY;
}

/** GK (Part 2) score: no negative marking. */
export function xatGkScore(correct: number): number {
  return (correct || 0) * XAT_CORRECT_MARK;
}

/** Penalty for unattempted Part 1 questions beyond the free limit. */
export function xatSkipPenalty(totalSkippedPart1: number): number {
  const extra = Math.max(0, (totalSkippedPart1 || 0) - XAT_FREE_SKIPS);
  return round2(extra * XAT_SKIP_PENALTY);
}

export interface XatSectionCounts {
  correct: number;
  wrong: number;
  skipped?: number;
}

/** Final Part 1 score (what the XAT percentile is based on). */
export function xatPart1Score(sections: XatSectionCounts[]): number {
  const raw = sections.reduce((s, x) => s + xatSectionScore(x.correct, x.wrong), 0);
  const skipped = sections.reduce((s, x) => s + (x.skipped || 0), 0);
  return round2(raw - xatSkipPenalty(skipped));
}

/** Part 1 score from a row of the xat_results table. */
export function xatScoreFromRow(row: {
  valr_correct?: number | null; valr_wrong?: number | null; valr_skipped?: number | null;
  dm_correct?: number | null; dm_wrong?: number | null; dm_skipped?: number | null;
  qa_correct?: number | null; qa_wrong?: number | null; qa_skipped?: number | null;
}): number {
  return xatPart1Score([
    { correct: row.valr_correct || 0, wrong: row.valr_wrong || 0, skipped: row.valr_skipped || 0 },
    { correct: row.dm_correct || 0, wrong: row.dm_wrong || 0, skipped: row.dm_skipped || 0 },
    { correct: row.qa_correct || 0, wrong: row.qa_wrong || 0, skipped: row.qa_skipped || 0 },
  ]);
}
