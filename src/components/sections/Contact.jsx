import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { profile, languages, socials } from "../../data/site";

const Contact = () => (
  <Section id="contact">
    <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
      {/* Statement + CTA */}
      <div className="lg:col-span-7">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-marigold-500">04</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-bone-400">
              Contact
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05} as="h2" className="hero-heading mt-6 text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-6xl">
          Let&rsquo;s build
          <br />
          something that matters.
        </Reveal>

        <Reveal delay={0.1} as="p" className="mt-6 max-w-md leading-relaxed text-bone-300">
          I&rsquo;m open to full-time roles and meaningful collaborations. The fastest way to
          reach me is a direct email.
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-10 inline-flex flex-col gap-2"
          >
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-bone-500">
              Write to me
            </span>
            <span className="flex items-center gap-3 break-all font-display text-2xl text-bone-50 transition-colors duration-300 group-hover:text-marigold-400 sm:text-4xl">
              {profile.email}
              <span className="text-marigold-500 transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </span>
            <span className="h-px w-0 bg-marigold-500 transition-all duration-500 ease-out group-hover:w-full" />
          </a>
        </Reveal>
      </div>

      {/* Meta panel */}
      <div className="lg:col-span-5">
        <Reveal delay={0.1} className="divide-y divide-line rounded-xl border border-line bg-ink-850/60">
          <div className="flex items-center justify-between p-6">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-bone-500">
              Status
            </span>
            <span className="flex items-center gap-2 text-sm text-bone-100">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marigold-500/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-marigold-500" />
              </span>
              {profile.available ? "Available for work" : "Currently engaged"}
            </span>
          </div>

          <div className="flex items-center justify-between p-6">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-bone-500">
              Based in
            </span>
            <span className="text-right text-sm text-bone-100">
              {profile.location}
              <span className="block text-xs text-bone-500">{profile.timezone}</span>
            </span>
          </div>

          <div className="p-6">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-bone-500">
              Languages
            </span>
            <div className="mt-3 flex flex-col gap-2">
              {languages.map((l) => (
                <div key={l.name} className="flex items-baseline justify-between">
                  <span className="text-sm text-bone-100">{l.name}</span>
                  <span className="font-mono text-xs text-bone-500">{l.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-bone-500">
              Connect
            </span>
            <div className="mt-3 flex flex-col">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-t border-line/60 py-3 first:border-t-0"
                >
                  <span className="text-sm text-bone-100 transition-colors group-hover:text-marigold-400">
                    {s.label}
                  </span>
                  <span className="font-mono text-xs text-bone-500 transition-colors group-hover:text-bone-300">
                    {s.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </Section>
);

export default Contact;
