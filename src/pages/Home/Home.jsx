import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle, Pin, Sparkles } from 'lucide-react';
import { Countdown } from '../../components/Countdown';
import { siteConfig } from '../../data/siteConfig';

const featureLinks = [
  {
    to: '/memo-walls',
    title: 'Memo Walls',
    description: 'Pin a text note or photo memory onto our fellowship board.',
    icon: Pin,
  },
  {
    to: '/quiz',
    title: 'Q&A Quiz',
    description: 'Reflect on the year with ten open-ended written questions.',
    icon: HelpCircle,
  },
];

/**
 * Phase 1 Home page baseline.
 * NOTE: Because the repository started empty, this baseline shell holds the required
 * Home elements (logo slot, welcome message, live countdown, navigation to the three
 * feature pages). Replace with the approved Home page UI & official logo asset once supplied.
 */
export function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-4 py-12 sm:px-6 sm:py-16">
      <section className="flex max-w-3xl flex-col items-center text-center">
        {/* Official logo slot — replace with unchanged supplied fellowship logo */}
        <div
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-silver-blue bg-white text-center text-xs font-bold uppercase tracking-wide text-royal-blue shadow-sm sm:h-28 sm:w-28"
          aria-label="Official St. Andrew's Church Batticaloa Youth Fellowship logo placeholder"
        >
          Official Logo Slot
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-soft-blue px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-royal-blue">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{siteConfig.welcome.eyebrow}</span>
        </span>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-royal-blue sm:text-5xl">
          {siteConfig.welcome.title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-royal-blue/80 sm:text-lg">
          {siteConfig.welcome.message}
        </p>

        <div className="mt-8 w-full max-w-2xl">
          <Countdown targetIso={siteConfig.celebrationDateIso} />
          {!siteConfig.isDateConfirmed && (
            <p className="mt-3 text-xs font-medium text-royal-blue/65">
              Countdown target uses placeholder timezone: {siteConfig.celebrationTimezoneLabel}
            </p>
          )}
        </div>
      </section>

      <section
        aria-label="Explore celebration activities"
        className="grid w-full max-w-4xl gap-5 md:grid-cols-2"
      >
        {featureLinks.map(({ to, title, description, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group flex flex-col rounded-3xl border border-soft-blue bg-white p-6 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-icy-blue text-royal-blue transition-colors group-hover:bg-royal-blue group-hover:text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-royal-blue">{title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-royal-blue/75">{description}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-royal-blue">
              <span>Explore</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
