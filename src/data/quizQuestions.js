/**
 * Exactly ten open-ended written-answer quiz questions
 * (maps to logical `QuizQuestion` table in 05_DATABASE_SCHEMA.md).
 *
 * Rules (01_PRD.md & 02_TRD.md):
 * - No MCQ options.
 * - No automatic correctness grading.
 * - Individual quiz; no leaderboard or team competition.
 *
 * IMPORTANT: Replace placeholder questions with the approved final ten questions in Phase 6.
 */
export const quizQuestions = [
  {
    question_id: 'q-01',
    question_order: 1,
    question_text: 'What was your single favourite fellowship memory from this year?',
    is_active: true,
  },
  {
    question_id: 'q-02',
    question_order: 2,
    question_text: 'Which song or chorus reminded you most of our Youth Fellowship in 2026?',
    is_active: true,
  },
  {
    question_id: 'q-03',
    question_order: 3,
    question_text: 'Describe one funny moment from a fellowship meeting or outing this year.',
    is_active: true,
  },
  {
    question_id: 'q-04',
    question_order: 4,
    question_text: 'Who in the fellowship encouraged you the most this year, and why?',
    is_active: true,
  },
  {
    question_id: 'q-05',
    question_order: 5,
    question_text: 'What is one new lesson or insight you learned this year?',
    is_active: true,
  },
  {
    question_id: 'q-06',
    question_order: 6,
    question_text: 'If you could relive one day from this year with the group, which day would it be?',
    is_active: true,
  },
  {
    question_id: 'q-07',
    question_order: 7,
    question_text: 'What is one thing you are deeply grateful for as this year ends?',
    is_active: true,
  },
  {
    question_id: 'q-08',
    question_order: 8,
    question_text: 'What activity or event would you love our Youth Fellowship to try next year?',
    is_active: true,
  },
  {
    question_id: 'q-09',
    question_order: 9,
    question_text: 'Write one word or short phrase that sums up your 2026, and tell us why.',
    is_active: true,
  },
  {
    question_id: 'q-10',
    question_order: 10,
    question_text: 'What is your hope or New Year wish for our fellowship in the coming year?',
    is_active: true,
  },
];
