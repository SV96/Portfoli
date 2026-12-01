import { intro, profile } from '../data/content';

export default function Intro() {
  return (
    <section className="pt-14 pb-20 sm:pt-24 sm:pb-28">
      <p className="rise rise-1 mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-3">
        <span>{profile.role}</span>
        <span aria-hidden="true">·</span>
        <span>{profile.location}</span>
        {profile.openToWork && (
          <>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2 text-ink-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Open to new roles
            </span>
          </>
        )}
      </p>

      <h1 className="rise rise-2 max-w-[22ch] font-serif text-[2.6rem] leading-[1.08] tracking-[-0.01em] text-ink sm:text-6xl">
        {intro.headline.map((part, i) =>
          typeof part === 'string' ? part : <em key={i} className="text-accent">{part.em}</em>
        )}
      </h1>

      <div className="rise rise-3 mt-10 max-w-[60ch] space-y-4 text-[1.0625rem] leading-relaxed text-ink-2">
        {intro.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
        <a
          href="#contact"
          className="rounded-full bg-ink px-5 py-2.5 font-medium text-paper hover:bg-accent active:scale-[0.98] transition"
        >
          Get in touch
        </a>
        <a href="#work" className="link">See selected work</a>
      </div>
    </section>
  );
}
