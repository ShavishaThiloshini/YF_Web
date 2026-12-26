import { Link } from 'react-router-dom';
import { Sparkles, Star } from 'lucide-react';
import fellowshipLogo from '../../assets/Logo.jpeg';
import { siteConfig } from '../../data/siteConfig';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/memo-walls', label: 'Memo Walls' },
  { to: '/quiz', label: 'Q&A Quiz' },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-soft-blue bg-royal-blue text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 pb-20 pt-8 text-center sm:px-6 sm:pb-10">
        <div className="h-14 w-14 overflow-hidden rounded-full bg-royal-blue shadow-md ring-2 ring-white/30">
          <img
            src={fellowshipLogo}
            alt="St. Andrew's Church — Batticaloa Youth Fellowship official logo"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-soft-blue">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{siteConfig.footer.greeting}</span>
          <Star className="h-3 w-3" aria-hidden="true" />
        </div>

        <p className="max-w-xl text-sm leading-relaxed text-icy-blue">
          {siteConfig.footer.message}
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-2">
          {footerLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-soft-blue transition-colors hover:bg-white/10 hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        <p className="text-xs font-semibold text-silver-blue">
          {siteConfig.footer.festiveNote} · {siteConfig.siteTitle}
        </p>
      </div>
    </footer>
  );
}
