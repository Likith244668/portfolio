import Section, { SectionHeading } from "../ui/Section";
import Reveal from "../ui/Reveal";
import AnimatedText from "../ui/AnimatedText";
import Tag from "../ui/Tag";
import { experience, education } from "../../data/experience";

// Both CropWings roles are genuinely ongoing, but only the first current entry
// carries the animated ping — one "live" pulse keeps the accent meaningful.
const firstCurrentIdx = experience.findIndex((e) => e.current);

const Entry = ({ entry, last, delay, primaryCurrent }) => (
  <Reveal as="article" delay={delay} className="relative flex gap-6 sm:gap-10">
    {/* Timeline spine */}
    <div className="relative flex flex-col items-center pt-1.5">
      <span
        className={`relative z-10 h-3 w-3 rounded-full ring-4 ring-ink-900 ${
          entry.current ? "bg-marigold-500" : "bg-bone-600"
        }`}
      >
        {entry.current && primaryCurrent && (
          <span className="absolute inset-0 animate-ping rounded-full bg-marigold-500/60" />
        )}
      </span>
      {!last && <span className="mt-2 w-px flex-1 bg-line" />}
    </div>

    {/* Content */}
    <div className={`flex-1 ${last ? "pb-0" : "pb-14"}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.72rem] uppercase tracking-[0.12em]">
        <span className="text-marigold-500">{entry.period}</span>
        {entry.current && (
          <span className="rounded-full border border-marigold-500/40 px-2 py-0.5 text-[0.62rem] text-marigold-400">
            Now
          </span>
        )}
      </div>

      <h3 className="mt-3 text-2xl font-medium leading-snug text-bone-50 sm:text-[1.7rem]">
        {entry.title}
      </h3>
      <div className="mt-1.5 text-sm text-bone-400">
        {entry.company} <span className="text-bone-600">·</span> {entry.role}
        {entry.location && (
          <>
            <span className="text-bone-600"> · </span>
            <span className="text-bone-500">{entry.location}</span>
          </>
        )}
      </div>

      <AnimatedText
        text={entry.summary}
        className="mt-4 max-w-2xl leading-relaxed text-bone-300"
      />

      <ul className="mt-5 space-y-2">
        {entry.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-sm leading-relaxed text-bone-300">
            <span className="mt-2 h-px w-3 flex-none bg-marigold-500/70" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {entry.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      {entry.link && (
        <a
          href={entry.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-marigold-400 transition-colors duration-300 hover:text-marigold-300"
        >
          Visit site
          <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            &#8599;
          </span>
        </a>
      )}
    </div>
  </Reveal>
);

const Experience = () => (
  <Section id="work">
    <SectionHeading index="04" label="Work" title="Where I've made an impact." />

    <div className="mt-4">
      {experience.map((entry, i) => (
        <Entry
          key={entry.id}
          entry={entry}
          delay={i * 0.05}
          last={i === experience.length - 1}
          primaryCurrent={i === firstCurrentIdx}
        />
      ))}
    </div>

    {/* Education */}
    <Reveal className="mt-20">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-line-strong" />
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-bone-400">
          Education
        </span>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        {education.map((e) => (
          <div key={e.degree} className="bg-ink-850 p-6">
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-marigold-500">
              {e.period}
            </div>
            <h4 className="mt-3 text-lg font-medium leading-snug text-bone-50">{e.degree}</h4>
            <p className="mt-2 text-sm text-bone-400">{e.place}</p>
          </div>
        ))}
      </div>
    </Reveal>
  </Section>
);

export default Experience;
