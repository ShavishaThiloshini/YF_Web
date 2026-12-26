import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  HelpCircle,
  PartyPopper,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { QuizConfetti } from '../../components/QuizConfetti';
import { QuizOtherMarks } from '../../components/QuizOtherMarks';
import { QuizProgress } from '../../components/QuizProgress';
import { quizQuestions } from '../../data/quizQuestions';
import { formatTwoDigits } from '../../utils';
import { getQuizResults, saveQuizResult } from '../../utils/quizResultsStorage';
import { calculateQuizScore, getEncouragingMessage } from '../../utils/quizScoring';

const STAGE = {
  NAME: 'name',
  QUESTION: 'question',
  RESULTS: 'results',
  OTHER_MARKS: 'other_marks',
};

/**
 * Q&A Quiz (`/quiz`) — 10-question written-answer quiz with automatic scoring
 * and a local Other Marks panel.
 *
 * Rules:
 * - Compulsory name entry before starting.
 * - Exactly 10 written-answer questions, 1 mark each, total score out of 10.
 * - NO MCQs and NO correct answers shown before submission.
 * - Scoring logic lives in `src/utils/quizScoring.js`.
 * - Temporary single-device persistence lives in `src/utils/quizResultsStorage.js`.
 */
export function Quiz() {
  const activeQuestions = useMemo(
    () =>
      quizQuestions
        .filter((question) => question.is_active)
        .sort((a, b) => (a.question_order ?? 0) - (b.question_order ?? 0)),
    []
  );

  const totalQuestions = activeQuestions.length;

  const [stage, setStage] = useState(STAGE.NAME);
  const [participantName, setParticipantName] = useState('');
  const [nameError, setNameError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [latestResult, setLatestResult] = useState(null);
  const [savedResults, setSavedResults] = useState(() => getQuizResults());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameInputRef = useRef(null);
  const textareaRef = useRef(null);
  const headingRef = useRef(null);
  const hasMountedRef = useRef(false);
  const hasSubmittedRef = useRef(false);

  const currentQuestion = activeQuestions[currentIndex] ?? null;
  const currentAnswer = currentQuestion ? (answers[currentQuestion.question_id] ?? '') : '';

  const answeredCount = useMemo(
    () =>
      activeQuestions.filter((question) => Boolean((answers[question.question_id] ?? '').trim()))
        .length,
    [activeQuestions, answers]
  );

  // Move focus cleanly across transitions (skip initial mount so page header stays visible)
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (stage === STAGE.NAME) {
      nameInputRef.current?.focus();
    } else if (stage === STAGE.QUESTION) {
      textareaRef.current?.focus();
    } else {
      headingRef.current?.focus();
    }
  }, [stage, currentIndex]);

  const handleStartQuiz = (event) => {
    event.preventDefault();
    const trimmedName = participantName.trim();

    if (!trimmedName) {
      setNameError('Please enter your name to start the quiz.');
      nameInputRef.current?.focus();
      return;
    }

    setParticipantName(trimmedName);
    setNameError('');
    setCurrentIndex(0);
    setAnswers({});
    setLatestResult(null);
    hasSubmittedRef.current = false;
    setIsSubmitting(false);
    setStage(STAGE.QUESTION);
  };

  const handleAnswerChange = (event) => {
    if (!currentQuestion) return;
    const { value } = event.target;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.question_id]: value,
    }));
  };

  const handlePrevious = () => {
    if (currentIndex <= 0) return;
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleSubmitQuiz = () => {
    // Synchronous ref guard prevents duplicate submissions from rapid clicks
    if (hasSubmittedRef.current || isSubmitting) return;
    hasSubmittedRef.current = true;
    setIsSubmitting(true);

    const { score, total } = calculateQuizScore(activeQuestions, answers);
    const submittedAt = new Date().toISOString();
    const resultId = `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    const record = {
      id: resultId,
      name: participantName.trim(),
      score,
      total,
      submittedAt,
    };

    const nextResults = saveQuizResult(record);
    setLatestResult(record);
    setSavedResults(nextResults);
    setStage(STAGE.RESULTS);
  };

  const handleOpenOtherMarks = () => {
    // Refresh from localStorage so latest saved entries on this browser are shown
    setSavedResults(getQuizResults());
    setStage(STAGE.OTHER_MARKS);
  };

  const handleBackToResult = () => {
    setStage(STAGE.RESULTS);
  };

  const handleNewParticipant = () => {
    setParticipantName('');
    setNameError('');
    setCurrentIndex(0);
    setAnswers({});
    setLatestResult(null);
    hasSubmittedRef.current = false;
    setIsSubmitting(false);
    setStage(STAGE.NAME);
  };

  const isLastQuestion = currentIndex === totalQuestions - 1;

  if (totalQuestions === 0) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-soft-blue bg-white p-8 text-center shadow-sm">
          <HelpCircle className="mx-auto h-10 w-10 text-silver-blue" aria-hidden="true" />
          <h1 className="mt-4 font-display text-2xl font-bold text-royal-blue">Q&amp;A Quiz</h1>
          <p className="mt-2 text-sm text-royal-blue/75">
            No quiz questions are configured yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12">
      {/* Page Header */}
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal-blue">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Youth Fellowship Quiz</span>
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-royal-blue sm:text-4xl">
          Q&amp;A Quiz
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-royal-blue/75 sm:text-base">
          Answer ten written questions — 1 mark each for a total score out of {totalQuestions}.
        </p>
      </div>

      {/* Stage 1: Name Entry Screen */}
      {stage === STAGE.NAME && (
        <section
          aria-labelledby="quiz-entry-heading"
          className="relative rounded-3xl border-2 border-soft-blue bg-white p-6 shadow-md sm:p-8"
        >
          <Sparkles
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-5 h-5 w-5 text-silver-blue"
          />

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-icy-blue px-3.5 py-1 text-xs font-bold text-royal-blue">
              {totalQuestions} Questions
            </span>
            <span className="rounded-full bg-icy-blue px-3.5 py-1 text-xs font-bold text-royal-blue">
              1 Mark Each
            </span>
            <span className="rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold text-royal-blue">
              Total: {totalQuestions} Marks
            </span>
          </div>

          <h2
            id="quiz-entry-heading"
            className="mt-5 font-display text-2xl font-bold text-royal-blue sm:text-3xl"
          >
            Ready to Begin?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-royal-blue/75 sm:text-base">
            Enter your name below to start the quiz. You&apos;ll type your own answer for each
            question — no multiple-choice options!
          </p>

          <form onSubmit={handleStartQuiz} noValidate className="mt-6 flex flex-col gap-5">
            <div>
              <label
                htmlFor="quiz-participant-name"
                className="mb-1.5 flex items-center gap-1 text-sm font-bold text-royal-blue"
              >
                <span>Your Name</span>
                <span className="text-royal-blue-bright" aria-hidden="true">
                  *
                </span>
              </label>
              <div className="relative">
                <User
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-royal-blue/50"
                />
                <input
                  ref={nameInputRef}
                  id="quiz-participant-name"
                  name="participantName"
                  type="text"
                  required
                  value={participantName}
                  onChange={(event) => {
                    setParticipantName(event.target.value);
                    if (nameError) setNameError('');
                  }}
                  placeholder="Enter your name"
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? 'quiz-name-error' : undefined}
                  className="w-full rounded-2xl border border-soft-blue bg-icy-blue/60 py-3.5 pl-11 pr-4 text-base font-semibold text-royal-blue placeholder:text-royal-blue/45 focus:border-royal-blue-bright focus:bg-white"
                />
              </div>
              {nameError && (
                <p
                  id="quiz-name-error"
                  role="alert"
                  className="mt-2 text-xs font-bold text-[#9E1F36]"
                >
                  {nameError}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              {savedResults.length > 0 && (
                <button
                  type="button"
                  onClick={handleOpenOtherMarks}
                  className="inline-flex items-center gap-2 rounded-full bg-icy-blue px-5 py-2.5 text-sm font-bold text-royal-blue transition-colors hover:bg-soft-blue"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Other Marks</span>
                </button>
              )}

              <button
                type="submit"
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-royal-blue px-7 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98]"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start Quiz</span>
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Stage 2: One Question at a Time */}
      {stage === STAGE.QUESTION && currentQuestion && (
        <section
          aria-label={`Question ${currentIndex + 1} of ${totalQuestions}`}
          className="relative rounded-3xl border-2 border-soft-blue bg-white p-6 shadow-md sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-icy-blue px-3 py-1 text-xs font-bold text-royal-blue">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="max-w-44 truncate">{participantName}</span>
            </span>
            <span className="text-xs font-bold text-royal-blue/65">1 mark</span>
          </div>

          <QuizProgress current={currentIndex + 1} total={totalQuestions} />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-royal-blue/65">
            <span>
              Question {formatTwoDigits(currentIndex + 1)} of {formatTwoDigits(totalQuestions)}
            </span>
            <span>
              {answeredCount} of {totalQuestions} answered
            </span>
          </div>

          <div className="mt-6">
            <label
              htmlFor="quiz-answer-input"
              className="block font-display text-xl font-semibold leading-snug text-royal-blue sm:text-2xl"
            >
              {currentQuestion.question_text}
            </label>

            <textarea
              ref={textareaRef}
              id="quiz-answer-input"
              name={`answer-${currentQuestion.question_id}`}
              rows={4}
              value={currentAnswer}
              onChange={handleAnswerChange}
              placeholder="Type your answer here..."
              className="mt-4 w-full resize-y rounded-2xl border border-soft-blue bg-icy-blue/60 px-4 py-3.5 text-base leading-relaxed text-royal-blue placeholder:text-royal-blue/45 focus:border-royal-blue-bright focus:bg-white"
            />
            <p className="mt-2 text-xs font-medium text-royal-blue/55">
              Answers are preserved as you move between questions. Letter case and extra spaces
              don&apos;t affect your score.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-soft-blue pt-5">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2 rounded-full bg-icy-blue px-5 py-2.5 text-sm font-bold text-royal-blue transition-colors hover:bg-soft-blue disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {isLastQuestion ? (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleSubmitQuiz}
                className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Quiz</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98]"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      )}

      {/* Stage 3: Results Screen */}
      {stage === STAGE.RESULTS && latestResult && (
        <section
          aria-labelledby="quiz-results-heading"
          className="relative overflow-hidden rounded-3xl border-2 border-soft-blue bg-white px-6 py-10 text-center shadow-md sm:px-10 sm:py-12"
        >
          <QuizConfetti />

          <div className="relative z-10 flex flex-col items-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-soft-blue text-royal-blue shadow-xs">
              <PartyPopper className="h-8 w-8" aria-hidden="true" />
            </span>

            <p className="mt-4 text-sm font-bold uppercase tracking-wider text-royal-blue/65">
              Quiz Complete
            </p>

            <h2
              ref={headingRef}
              id="quiz-results-heading"
              tabIndex={-1}
              className="mt-1 break-words font-display text-2xl font-bold text-royal-blue focus:outline-none sm:text-3xl"
            >
              Well done, {latestResult.name}!
            </h2>

            {/* Prominent Score Highlight */}
            <div className="mt-7 flex h-36 w-36 flex-col items-center justify-center rounded-full border-4 border-soft-blue bg-icy-blue shadow-inner sm:h-44 sm:w-44">
              <span className="font-display text-5xl font-bold leading-none tabular-nums text-royal-blue sm:text-6xl">
                {latestResult.score}
                <span className="text-2xl font-semibold text-royal-blue/50 sm:text-3xl">
                  /{latestResult.total}
                </span>
              </span>
              <span className="mt-1.5 text-[11px] font-bold uppercase tracking-wider text-royal-blue/65">
                Marks
              </span>
            </div>

            <p className="mt-6 max-w-md text-base leading-relaxed text-royal-blue/80">
              {getEncouragingMessage(latestResult.score, latestResult.total)}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleOpenOtherMarks}
                className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-7 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98]"
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Other Marks</span>
              </button>

              <button
                type="button"
                onClick={handleNewParticipant}
                className="inline-flex items-center gap-2 rounded-full bg-icy-blue px-6 py-3 text-sm font-bold text-royal-blue transition-colors hover:bg-soft-blue"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Play Again</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Stage 4: Other Marks Panel */}
      {stage === STAGE.OTHER_MARKS && (
        <QuizOtherMarks
          results={savedResults}
          currentResultId={latestResult?.id ?? null}
          headingRef={headingRef}
          onBack={latestResult ? handleBackToResult : () => setStage(STAGE.NAME)}
        />
      )}
    </div>
  );
}
