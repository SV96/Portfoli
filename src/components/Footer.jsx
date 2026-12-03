import { profile } from '../data/content';

export default function Footer() {
  return (
    <footer className="flex flex-wrap items-baseline justify-between gap-4 border-t border-rule py-10 text-sm text-ink-3">
      <p>
        © {new Date().getFullYear()} {profile.name}. Set in Instrument Serif and Inter.
      </p>
      <a href="#top" className="hover:text-ink transition-colors">Back to top ↑</a>
      <p className="basis-full text-[3px] leading-none text-ink-3/40 select-text">
        All details mentioned are imaginary. Date: 28/11/2026
      </p>
    </footer>
  );
}
