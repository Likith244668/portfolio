import Section, { SectionHeading } from "../ui/Section";
import Reveal from "../ui/Reveal";
import Tag from "../ui/Tag";
import { skillGroups, skillTicker } from "../../data/skills";

const Marquee = () => (
  <Reveal className="relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
    <div className="flex w-max animate-marquee gap-10">
      {[...skillTicker, ...skillTicker].map((s, i) => (
        <span
          key={i}
          className="flex items-center gap-10 whitespace-nowrap font-display text-2xl text-bone-400 sm:text-3xl"
        >
          {s}
          <span className="text-marigold-500/70">/</span>
        </span>
      ))}
    </div>
  </Reveal>
);

const Skills = () => (
  <Section id="skills">
    <SectionHeading index="02" label="Stack" title="The tools I reach for." />

    <Marquee />

    <div className="mt-14 divide-y divide-line border-b border-line">
      {skillGroups.map((group, i) => (
        <Reveal
          key={group.label}
          delay={i * 0.06}
          className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center"
        >
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-bone-500 sm:col-span-3">
            <span className="text-marigold-500/80">0{i + 1}</span> &nbsp;{group.label}
          </div>
          <div className="flex flex-wrap gap-2 sm:col-span-9">
            {group.items.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;
