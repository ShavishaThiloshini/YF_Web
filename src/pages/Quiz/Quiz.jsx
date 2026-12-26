import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  PartyPopper,
  Pencil,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { QuizProgress } from '../../components/QuizProgress';
import { quizQuestions } from '../../data/quizQuestions';
import { formatTwoDigits } from '../../utils';

const STAGE = {
  QUESTION: 'question',
  REVIEW: 'review',
  COMPLETED: 'completed',
};

/**
 * Q&A Quiz (`/quiz`) — individual 10-question open-ended written-answer quiz.
 * Rules (01_PRD.md, 02_TRD.md, 03_APP_FLOW.md):
 * - Exactly ten written-answer questions, one at a time.
 * - NO MCQ options, NO leaderboard, NO team competition, NO automatic grading.
 * - Previous/Next navigation preserves typed answers keyed by stable `question_id`.
 * - Blank-answer policy is unconfirmed (`03_APP_FLOW.md` §8), so blank answers
 *   are clearly shown in review and permitted on submit in this prototype.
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

  const [stage, setStage] = useState(STAGE.QUESTION);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [editingFromReview, setEditingFromReview] = useState(false);
  const [submittedAt, setSubmittedAt] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const headingRef = useRef(null);
  const textareaRef = useRef(null);
  const hasMountedRef = useRef(false);

  const currentQuestion = activeQuestions[currentIndex] ?? null;
  const currentAnswer = currentQuestion ? (answers[currentQuestion.question_id] ?? '') : '';

  const answeredCount = useMemo(
    () =>
      activeQuestions.filter((question) => Boolean((answers[question.question_id] ?? '').trim()))
        .length,
    [activeQuestions, answers]
  );

  // Move focus cleanly when switching steps or questions (skip initial mount so header stays visible)
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (stage === STAGE.QUESTION) {
      textareaRef.current?.focus();
    } else {
      headingRef.current?.focus();
    }
  }, [stage, currentIndex]);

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
      return;
    }
    setEditingFromReview(false);
    setStage(STAGE.REVIEW);
  };

  const handleEditQuestion = (index) => {
    setCurrentIndex(index);
    setEditingFromReview(true);
    setStage(STAGE.QUESTION);
  };

  const handleReturnToReview = () => {
    setEditingFromReview(false);
    setStage(STAGE.REVIEW);
  };

  const handleSubmit = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmittedAt(new Date().toISOString());
    setEditingFromReview(false);
    setStage(STAGE.COMPLETED);
    setIsSubmitting(false);
  };

  const handlePlayAgain = () => {
    setAnswers({});
    setCurrentIndex(0);
    setEditingFromReview(false);
    setSubmittedAt(null);
    setStage(STAGE.QUESTION);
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
          <span>Individual Reflection Quiz</span>
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-royal-blue sm:text-4xl">
          Q&amp;A Quiz
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-royal-blue/75 sm:text-base">
          Share your own written answers to ten year-end questions — no scores, no right or wrong,
          just fellowship memories.
        </p>
      </div>

      {/* Stage 1: Single Question View */}
      {stage === STAGE.QUESTION && currentQuestion && (
        <section
          aria-label={`Question ${currentIndex + 1} of ${totalQuestions}`}
          className="relative rounded-3xl border-2 border-soft-blue bg-white p-6 shadow-md sm:p-8"
        >
          <Sparkles
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-5 h-4 w-4 text-silver-blue"
          />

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
              rows={5}
              value={currentAnswer}
              onChange={handleAnswerChange}
              placeholder="Write your answer here..."
              className="mt-4 w-full resize-y rounded-2xl border border-soft-blue bg-icy-blue/60 px-4 py-3.5 text-base leading-relaxed text-royal-blue placeholder:text-royal-blue/45 focus:border-royal-blue-bright focus:bg-white"
            />
            <p className="mt-2 text-xs font-medium text-royal-blue/55">
              Your answer is saved automatically as you move between questions.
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

            <div className="flex flex-wrap items-center gap-2.5">
              {editingFromReview && (
                <button
                  type="button"
                  onClick={handleReturnToReview}
                  className="inline-flex items-center gap-2 rounded-full border border-soft-blue bg-white px-5 py-2.5 text-sm font-bold text-royal-blue transition-colors hover:bg-icy-blue"
                >
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Review</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98]"
              >
                <span>{isLastQuestion ? 'Review Answers' : 'Next'}</span>
                {isLastQuestion ? (
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Stage 2: Review All 10 Answers Before Submission */}
      {stage === STAGE.REVIEW && (
        <section
          aria-labelledby="quiz-review-heading"
          className="rounded-3xl border-2 border-soft-blue bg-white p-6 shadow-md sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-soft-blue pb-5">
            <div>
              <h2
                ref={headingRef}
                id="quiz-review-heading"
                tabIndex={-1}
                className="font-display text-2xl font-bold text-royal-blue focus:outline-none"
              >
                Review Your Answers
              </h2>
              <p className="mt-1 text-sm text-royal-blue/75">
                Look over all {totalQuestions} answers below. Select <strong>Edit</strong> on any
                question to make changes before submitting.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full bg-icy-blue px-3.5 py-1.5 text-xs font-bold text-royal-blue">
              {answeredCount}/{totalQuestions} answered
            </span>
          </div>

          <ol className="mt-5 flex flex-col gap-3.5">
            {activeQuestions.map((question, index) => {
              const rawAnswer = answers[question.question_id] ?? '';
              const trimmed = rawAnswer.trim();

              return (
                <li
                  key={question.question_id}
                  className="rounded-2xl border border-soft-blue bg-icy-blue/45 p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-royal-blue/60">
                        Question {formatTwoDigits(index + 1)}/{formatTwoDigits(totalQuestions)}
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold text-royal-blue sm:text-lg">
                        {question.question_text}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleEditQuestion(index)}
                      aria-label={`Edit answer for question ${index + 1}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-royal-blue shadow-xs transition-colors hover:bg-soft-blue"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                  </div>

                  {trimmed ? (
                    <p className="mt-3 whitespace-pre-wrap break-words rounded-xl bg-white px-4 py-3 text-sm leading-relaxed text-royal-blue">
                      {rawAnswer}
                    </p>
                  ) : (
                    <p className="mt-3 rounded-xl border border-dashed border-silver-blue bg-white/70 px-4 py-2.5 text-sm italic text-royal-blue/55">
                      No answer written yet.
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-soft-blue pt-5">
            <button
              type="button"
              onClick={() => {
                setCurrentIndex(totalQuestions - 1);
                setEditingFromReview(false);
                setStage(STAGE.QUESTION);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-icy-blue px-5 py-2.5 text-sm font-bold text-royal-blue transition-colors hover:bg-soft-blue"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Question {formatTwoDigits(totalQuestions)}</span>
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98] disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Answers</span>
            </button>
          </div>
        </section>
      )}

      {/* Stage 3: Completion Summary (All 10 Submitted Answers + Play Again) */}
      {stage === STAGE.COMPLETED && (
        <section
          aria-labelledby="quiz-complete-heading"
          className="rounded-3xl border-2 border-soft-blue bg-white p-6 shadow-md sm:p-8"
        >
          <div className="flex flex-col items-center border-b border-soft-blue pb-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-soft-blue text-royal-blue shadow-xs">
              <PartyPopper className="h-8 w-8" aria-hidden="true" />
            </span>

            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-icy-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal-blue">
              <CheckCircle2 className="h-3.5 w-3.5 text-royal-blue-bright" aria-hidden="true" />
              <span>Quiz Complete</span>
            </span>

            <h2
              ref={headingRef}
              id="quiz-complete-heading"
              tabIndex={-1}
              className="mt-3 font-display text-2xl font-bold text-royal-blue focus:outline-none sm:text-3xl"
            >
              Thank You for Sharing Your Reflections!
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-royal-blue/75 sm:text-base">
              Here is a summary of all ten submitted answers from your year-end reflection. Wishing
              you a blessed and joyful New Year!
            </p>

            {submittedAt && (
              <p className="mt-2 text-xs font-semibold text-royal-blue/55">
                Completed on{' '}
                {new Date(submittedAt).toLocaleString(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            )}
          </div>

          <ol className="mt-6 flex flex-col gap-3.5">
            {activeQuestions.map((question, index) => {
              const rawAnswer = answers[question.question_id] ?? '';
              const trimmed = rawAnswer.trim();

              return (
                <li
                  key={question.question_id}
                  className="rounded-2xl border border-soft-blue bg-icy-blue/45 p-4 sm:p-5"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-royal-blue/60">
                    {formatTwoDigits(index + 1)}/{formatTwoDigits(totalQuestions)}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-royal-blue">
                    {question.question_text}
                  </h3>
                  {trimmed ? (
                    <p className="mt-2.5 whitespace-pre-wrap break-words rounded-xl bg-white px-4 py-3 text-sm leading-relaxed text-royal-blue">
                      {rawAnswer}
                    </p>
                  ) : (
                    <p className="mt-2.5 rounded-xl bg-white/70 px-4 py-2.5 text-sm italic text-royal-blue/55">
                      (No answer written)
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex justify-center border-t border-soft-blue pt-6">
            <button
              type="button"
              onClick={handlePlayAgain}
              className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-7 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Play Again</span>
            </button>
          </div>
        </section>
      )}

      <p className="text-center text-xs font-medium text-royal-blue/60">
        Prototype note: quiz answers stay in this browser session and reset when you refresh or
        select Play Again.
      </p>
    </div>
  );
}
