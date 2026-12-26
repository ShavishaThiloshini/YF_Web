/**
 * Q&A Quiz configuration — EXACTLY 10 written-answer questions.
 * Each question is worth 1 mark (maximum score: 10).
 *
 * Fields:
 * - question_id: stable unique identifier (used to key participant answers)
 * - question_order: 1..10 display order
 * - question_text: prompt displayed to the participant
 * - correctAnswer: primary predefined answer (never shown before submission)
 * - acceptedAlternatives: additional accepted spellings/phrasings (case-insensitive)
 * - is_active: true
 *
 * NOTE: Replace these sample fellowship/general Bible quiz questions with your
 * final approved 10 questions, correct answers, and accepted alternatives.
 */
export const MAX_QUIZ_SCORE = 10;

export const quizQuestions = [
  {
    question_id: 'q-01',
    question_order: 1,
    question_text: 'In which city is St. Andrew’s Church located?',
    correctAnswer: 'Batticaloa',
    acceptedAlternatives: ['Batti'],
    is_active: true,
  },
  {
    question_id: 'q-02',
    question_order: 2,
    question_text: 'What is the very first book of the Bible?',
    correctAnswer: 'Genesis',
    acceptedAlternatives: ['Book of Genesis'],
    is_active: true,
  },
  {
    question_id: 'q-03',
    question_order: 3,
    question_text: 'How many disciples (apostles) did Jesus originally choose?',
    correctAnswer: '12',
    acceptedAlternatives: ['twelve', '12 disciples', 'twelve disciples'],
    is_active: true,
  },
  {
    question_id: 'q-04',
    question_order: 4,
    question_text: 'Which apostle is known as the patron saint of St. Andrew’s Church?',
    correctAnswer: 'Andrew',
    acceptedAlternatives: ['Saint Andrew', 'St Andrew', 'St. Andrew', 'Apostle Andrew'],
    is_active: true,
  },
  {
    question_id: 'q-05',
    question_order: 5,
    question_text: 'In which town was Jesus born?',
    correctAnswer: 'Bethlehem',
    acceptedAlternatives: ['Bethlehem of Judea'],
    is_active: true,
  },
  {
    question_id: 'q-06',
    question_order: 6,
    question_text: 'How many days and nights did it rain during Noah’s flood?',
    correctAnswer: '40',
    acceptedAlternatives: ['forty', '40 days', 'forty days'],
    is_active: true,
  },
  {
    question_id: 'q-07',
    question_order: 7,
    question_text: 'Who built the ark as commanded by God?',
    correctAnswer: 'Noah',
    acceptedAlternatives: [],
    is_active: true,
  },
  {
    question_id: 'q-08',
    question_order: 8,
    question_text: 'What is the final book of the Bible?',
    correctAnswer: 'Revelation',
    acceptedAlternatives: ['Revelations', 'Book of Revelation'],
    is_active: true,
  },
  {
    question_id: 'q-09',
    question_order: 9,
    question_text: 'Which month marks the celebration of Christmas?',
    correctAnswer: 'December',
    acceptedAlternatives: ['Dec'],
    is_active: true,
  },
  {
    question_id: 'q-10',
    question_order: 10,
    question_text: 'What is the very first month of the New Year?',
    correctAnswer: 'January',
    acceptedAlternatives: ['Jan'],
    is_active: true,
  },
];
