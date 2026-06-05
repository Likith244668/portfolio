import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { profile, stats } from "../../data/site";
import { education } from "../../data/experience";

const facts = [
  { k: "Role", v: profile.role },
  { k: "Specialty", v: profile.specialty },
  { k: "Based in", v: profile.location },
  { k: "Education", v: education[0].degree.replace(" — ", " · ") },
];

const About = () => (
  <Section id="about">
    <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
      {/* Left rail */}
      <div className="lg:col-span-4">
        <Reveal className="lg:sticky lg:top-28">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-marigold-500">01</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-bone-400">
              About
            </span>
          </div>
          <h2 className="hero-heading mt-6 text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-5xl">
            Engineer first,
            <br />
            end to end.
          </h2>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-bone-500">
                  {f.k}
                </dt>
                <dd className="text-right text-sm text-bone-200">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Narrative */}
      <div className="lg:col-span-8 lg:pl-8">
        <div className="space-y-6">
          {profile.bio.map((para, i) => (
            <Reveal
              as="p"
              key={i}
              delay={i * 0.08}
              className={`text-bone-300 ${
                i === 0
                  ? "text-xl leading-relaxed text-bone-100 sm:text-2xl [&>strong]:text-bone-50"
                  : "leading-relaxed sm:text-lg"
              }`}
            >
              {para}
            </Reveal>
          ))}
        </div>

        {/* Stats */}
        <Reveal delay={0.1} className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-10">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl text-marigold-400 sm:text-5xl">{s.value}</div>
              <div className="mt-2 text-xs leading-snug text-bone-400 sm:text-sm">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  </Section>
);

export default About;
