// Two-column editorial layout: a small label in the margin, content beside it.
export default function Section({ id, label, children }) {
  return (
    <section id={id} className="border-t border-rule py-16 sm:py-20">
      <div className="grid gap-6 md:grid-cols-[9rem_1fr] md:gap-10">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 md:pt-2">
          {label}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
