import { work } from '../data/content';
import Section from './Section';

function Project({ project, defaultOpen }) {
  return (
    <details className="group border-b border-rule" open={defaultOpen}>
      <summary className="grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-4 py-6 sm:grid-cols-[6rem_1fr_auto]">
        <span className="font-mono text-xs text-ink-3 tabular-nums">{project.year}</span>
        <span>
          <span className="block font-serif text-2xl leading-snug text-ink group-hover:text-accent transition-colors sm:text-[1.7rem]">
            {project.title}
          </span>
          <span className="mt-1 block text-[15px] text-ink-2">{project.summary}</span>
        </span>
        <span className="marker text-xl leading-none text-ink-3 group-hover:text-ink" aria-hidden="true">+</span>
      </summary>

      <div className="details-body grid grid-cols-[4.5rem_1fr] gap-4 pb-8 sm:grid-cols-[6rem_1fr]">
        <span />
        <div className="max-w-[60ch] space-y-3 text-[15px] leading-relaxed text-ink-2">
          {project.notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
          <p className="flex flex-wrap items-baseline gap-x-5 gap-y-2 pt-2">
            <span className="font-mono text-xs text-ink-3">{project.stack.join('  /  ')}</span>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="link text-sm">
                Code on GitHub&nbsp;↗
              </a>
            )}
          </p>
        </div>
      </div>
    </details>
  );
}

export default function Work() {
  return (
    <Section id="work" label="Selected work">
      <p className="mb-6 max-w-[55ch] text-ink-2">
        A few things I've built, newest first. Open any of them for the longer story.
      </p>
      <div className="border-t border-rule">
        {work.map((project, i) => (
          <Project key={project.title} project={project} defaultOpen={i === 0} />
        ))}
      </div>
    </Section>
  );
}
