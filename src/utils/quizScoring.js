/**
 * Pure automatic scoring logic for the 10-question written-answer Q&A Quiz.
 * Kept completely separate from UI components so it can be reused or tested easily.
 */

/**
 * Normalize a participant or reference answer for fair comparison:
 * - Convert null/undefined to ''
 * - Trim leading and trailing spaces
 * - Collapse repeated internal spaces to a single space
 * - Ignore uppercase/lowercase differences
 */
export function normalizeAnswer(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/**
 * Check whether a participant's written answer matches the predefined
 * correct answer or any configured accepted alternative.
 * Empty answers always return false (0 marks).
 */
export function isAnswerCorrect(userAnswer, question) {
  const normalizedUser = normalizeAnswer(userAnswer);
  if (!normalizedUser || !question) return false;

  const candidates = [question.correctAnswer, ...(question.acceptedAlternatives ?? [])]
    .map(normalizeAnswer)
    .filter(Boolean);

  return candidates.includes(normalizedUser);
}

/**
 * Score a full quiz submission:
 * - 1 mark per correct answer
 * - 0 marks per incorrect or empty answer
 * - Total calculated out of the active question count (10)
 */
export function calculateQuizScore(questions, answersById = {}) {
  const safeQuestions = Array.isArray(questions) ? questions : [];

  const breakdown = safeQuestions.map((question) => {
    const rawAnswer = answersById[question.question_id] ?? '';
    const isCorrect = isAnswerCorrect(rawAnswer, question);
    return {
      question_id: question.question_id,
      marks: isCorrect ? 1 : 0,
      isCorrect,
    };
  });

  const score = breakdown.reduce((sum, item) => sum + item.marks, 0);

  return {
    score,
    total: safeQuestions.length,
    breakdown,
  };
}

/**
 * Return a warm, encouraging message tailored to the participant's score out of 10.
 */
export function getEncouragingMessage(score, total = 10) {
  const ratio = total > 0 ? score / total : 0;

  if (ratio === 1) {
    return 'Perfect score! What an amazing way to celebrate the year — you nailed every single question!';
  }
  if (ratio >= 0.8) {
    return 'Awesome job! You know your stuff — thank you for bringing such great energy to the celebration!';
  }
  if (ratio >= 0.5) {
    return 'Well done! Great effort and spirit — wishing you a joyful and blessed New Year ahead!';
  }
  if (ratio > 0) {
    return 'Nice try! Every memory and smile counts more than the score — thanks for joining the fun!';
  }
  return 'Thanks for taking part! Here is to fresh memories, laughter, and blessings in the coming year!';
}
