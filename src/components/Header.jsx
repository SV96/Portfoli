import { profile } from '../data/content';
import { useTheme } from '../hooks/useTheme';

const nav = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const { dark, toggle } = useTheme();

  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-8 text-sm">
      <a href="#top" className="font-serif text-2xl leading-none text-ink hover:text-accent transition-colors">
        {profile.name}
      </a>

      <nav aria-label="Primary" className="flex items-center gap-5 text-ink-2">
        {nav.map((item) => (
          <a key={item.href} href={item.href} className="hover:text-ink transition-colors">
            {item.label}
          </a>
        ))}
        <a href={profile.resume} target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">
          Résumé&nbsp;↗
        </a>
        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="grid h-8 w-8 place-items-center rounded-full border border-rule text-ink-2 hover:border-ink-3 hover:text-ink active:scale-95 transition"
        >
          <span aria-hidden="true" className="text-[13px] leading-none">{dark ? '☼' : '☾'}</span>
        </button>
      </nav>
    </header>
  );
}
