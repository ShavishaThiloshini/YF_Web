const CONFETTI_PIECES = [
  { left: '6%', delay: '0s', duration: '2.5s', color: '#142477', size: 'h-2.5 w-2.5', shape: 'rounded-full' },
  { left: '14%', delay: '0.25s', duration: '2.8s', color: '#243BA8', size: 'h-2 w-4', shape: 'rounded-sm' },
  { left: '22%', delay: '0.1s', duration: '2.3s', color: '#B8C7E8', size: 'h-3 w-3', shape: 'rounded-full' },
  { left: '30%', delay: '0.35s', duration: '2.6s', color: '#DCE6FF', size: 'h-2.5 w-4', shape: 'rounded-sm' },
  { left: '38%', delay: '0.15s', duration: '2.9s', color: '#142477', size: 'h-2 w-2', shape: 'rounded-full' },
  { left: '46%', delay: '0.05s', duration: '2.4s', color: '#4A63C9', size: 'h-3 w-2', shape: 'rounded-sm' },
  { left: '54%', delay: '0.3s', duration: '2.7s', color: '#B8C7E8', size: 'h-2.5 w-2.5', shape: 'rounded-full' },
  { left: '62%', delay: '0.2s', duration: '2.5s', color: '#142477', size: 'h-2 w-4', shape: 'rounded-sm' },
  { left: '70%', delay: '0.4s', duration: '2.8s', color: '#243BA8', size: 'h-3 w-3', shape: 'rounded-full' },
  { left: '78%', delay: '0.12s', duration: '2.4s', color: '#DCE6FF', size: 'h-2.5 w-3.5', shape: 'rounded-sm' },
  { left: '86%', delay: '0.28s', duration: '2.6s', color: '#4A63C9', size: 'h-2.5 w-2.5', shape: 'rounded-full' },
  { left: '93%', delay: '0.18s', duration: '2.7s', color: '#142477', size: 'h-3 w-2', shape: 'rounded-sm' },
];

/**
 * Lightweight, pure-CSS blue/white celebration confetti overlay for the Quiz Results screen.
 * Respects `prefers-reduced-motion` via the global reduced-motion stylesheet rule.
 */
export function QuizConfetti() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
    >
      <style>{`
        @keyframes yf-quiz-confetti-fall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 0;
          }
          12% {
            opacity: 0.95;
          }
          100% {
            transform: translateY(340px) rotate(520deg);
            opacity: 0;
          }
        }
      `}</style>
      {CONFETTI_PIECES.map((piece, idx) => (
        <span
          key={idx}
          className={`absolute -top-4 ${piece.size} ${piece.shape}`}
          style={{
            left: piece.left,
            backgroundColor: piece.color,
            animation: `yf-quiz-confetti-fall ${piece.duration} ease-out ${piece.delay} forwards`,
          }}
        />
      ))}
    </div>
  );
}
