import { certificates, experience, kindWords, principles, recognition, toolbox } from '../data/content';
import Section from './Section';

function Facts({ title, items }) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-ink">{title}</p>
      <ul className="space-y-3 text-[15px] text-ink-2">
        {items.map((r) => (
          <li key={r.what}>
            <span className="block font-mono text-xs text-ink-3">{r.when}</span>
            {r.what}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <>
      <Section id="about" label="How I work">
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {principles.map((p, i) => (
            <li key={p.title}>
              <p className="font-serif text-2xl text-ink">
                <span className="mr-2 text-accent">{i + 1}.</span>
                {p.title}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Experience">
        <ul className="space-y-10">
          {experience.map((e) => (
            <li key={e.title} className="grid gap-2 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
              <span className="font-mono text-xs text-ink-3 tabular-nums sm:pt-1.5">{e.period}</span>
              <div>
                <p className="font-serif text-2xl text-ink">{e.title}</p>
                <p className="text-sm text-ink-3">{e.place}</p>
                <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">{e.body}</p>
                {e.points && (
                  <ul className="mt-3 max-w-[60ch] space-y-1.5 text-[15px] leading-relaxed text-ink-2">
                    {e.points.map((pt) => (
                      <li key={pt} className="relative pl-5 before:absolute before:left-0 before:text-ink-3 before:content-['–']">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 rounded-lg bg-paper-2 p-6 sm:grid-cols-2">
          <Facts title="Recognition" items={recognition} />
          <Facts title="Certificates" items={certificates} />
        </div>
      </Section>

      <Section label="Kind words">
        <div className="grid gap-10 sm:grid-cols-2">
          {kindWords.map((k) => (
            <figure key={k.who}>
              <blockquote className="font-serif text-2xl leading-snug text-ink">
                <span className="text-accent">“</span>{k.quote}<span className="text-accent">”</span>
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="text-ink">{k.who}</span>
                <span className="text-ink-3"> · {k.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink-3">From recommendations on LinkedIn.</p>
      </Section>

      <Section label="Toolbox">
        <dl className="space-y-4 text-[15px]">
          {toolbox.map((t) => (
            <div key={t.label} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
              <dt className="text-ink-3">{t.label}</dt>
              <dd className="leading-relaxed text-ink">{t.items}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
