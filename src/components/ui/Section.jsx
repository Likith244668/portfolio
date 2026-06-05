import Reveal from "./Reveal";

/** Editorial section header: index · rule · label, then a serif title. */
export const SectionHeading = ({ index, label, title, align = "left" }) => (
  <Reveal className={`mb-12 sm:mb-16 ${align === "center" ? "text-center" : ""}`}>
    <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
      {index && <span className="font-mono text-xs text-marigold-500">{index}</span>}
      <span className="h-px w-8 bg-line-strong" />
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-bone-400">
        {label}
      </span>
    </div>
    {title && (
      <h2 className="hero-heading mt-5 max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
        {title}
      </h2>
    )}
  </Reveal>
);

/** Consistent section shell: vertical rhythm + centered max-width container. */
const Section = ({ id, className = "", children }) => (
  <section id={id} className={`relative scroll-mt-24 py-24 sm:py-32 ${className}`}>
    <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">{children}</div>
  </section>
);

export default Section;
