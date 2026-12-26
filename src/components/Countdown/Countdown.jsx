import { useEffect, useState } from 'react';
import { PartyPopper } from 'lucide-react';
import { formatTwoDigits, getCountdownParts } from '../../utils';

export function Countdown({ targetIso }) {
  const [countdown, setCountdown] = useState(() => getCountdownParts(targetIso));

  useEffect(() => {
    setCountdown(getCountdownParts(targetIso));
    const timerId = window.setInterval(() => {
      setCountdown(getCountdownParts(targetIso));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetIso]);

  if (countdown.isExpired) {
    return (
      <div
        role="status"
        className="inline-flex items-center gap-3 rounded-3xl border border-soft-blue bg-white px-6 py-4 text-royal-blue shadow-sm"
      >
        <PartyPopper className="h-6 w-6 text-royal-blue-bright" aria-hidden="true" />
        <p className="font-display text-lg font-semibold sm:text-xl">
          {countdown.isInvalid
            ? 'Celebration date is waiting to be configured.'
            : "It's Celebration Time! Happy New Year!"}
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: formatTwoDigits(countdown.days) },
    { label: 'Hours', value: formatTwoDigits(countdown.hours) },
    { label: 'Minutes', value: formatTwoDigits(countdown.minutes) },
    { label: 'Seconds', value: formatTwoDigits(countdown.seconds) },
  ];

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label="Countdown to the Youth Fellowship Year-End Celebration"
      className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
    >
      {units.map(({ label, value }) => (
        <div
          key={label}
          className="flex min-w-24 flex-col items-center rounded-3xl border border-soft-blue bg-white px-5 py-4 shadow-sm"
        >
          <span className="font-display text-3xl font-bold tabular-nums text-royal-blue sm:text-5xl">
            {value}
          </span>
          <span className="mt-1 text-xs font-bold uppercase tracking-wider text-royal-blue/65">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
