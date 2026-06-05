import FadeIn from "../ui/FadeIn";
import Magnet from "../ui/Magnet";
import ContactButton from "../ui/ContactButton";
import { profile } from "../../data/site";
import { scrollToId } from "../../lib/scroll";
import resumeUrl from "../../assets/Profile.pdf";

/* Magnetic, syntax-highlighted editor card — the hero centerpiece (in place of a
   portrait). Doubles as proof-of-craft for a developer. */
const CodeCard = () => (
  <div className="relative w-full">
    <div className="absolute -inset-px rounded-xl bg-gradient-to-b from-marigold-500/20 to-transparent opacity-60 blur-xl" />
    <div className="relative overflow-hidden rounded-xl border border-line bg-ink-850/90 shadow-2xl shadow-black/50 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-marigold-500/70" />
        <span className="ml-3 font-mono text-[0.7rem] text-bone-500">developer.ts</span>
      </div>
      <pre className="overflow-x-auto px-5 py-4 font-mono text-[0.78rem] leading-relaxed text-bone-300">
        <code>
          <span className="text-marigold-400">const</span>{" "}
          <span className="text-bone-100">developer</span>{" "}
          <span className="text-bone-500">= {"{"}</span>
          {"\n  "}
          <span className="text-bone-400">name</span>
          <span className="text-bone-500">:</span>{" "}
          <span className="text-marigold-300">'Likith Kalyan'</span>
          <span className="text-bone-500">,</span>
          {"\n  "}
          <span className="text-bone-400">role</span>
          <span className="text-bone-500">:</span>{" "}
          <span className="text-marigold-300">'Software Engineer'</span>
          <span className="text-bone-500">,</span>
          {"\n  "}
          <span className="text-bone-400">building</span>
          <span className="text-bone-500">:</span>{" "}
          <span className="text-marigold-300">'CropWings'</span>
          <span className="text-bone-500">,</span>
          {"\n  "}
          <span className="text-bone-400">stack</span>
          <span className="text-bone-500">: [</span>
          <span className="text-marigold-300">'React'</span>
          <span className="text-bone-500">,</span>{" "}
          <span className="text-marigold-300">'React Native'</span>
          <span className="text-bone-500">,</span>
          {"\n          "}
          <span className="text-marigold-300">'TypeScript'</span>
          <span className="text-bone-500">,</span>{" "}
          <span className="text-marigold-300">'GraphQL'</span>
          <span className="text-bone-500">],</span>
          {"\n  "}
          <span className="text-bone-400">openToWork</span>
          <span className="text-bone-500">:</span>{" "}
          <span className="text-marigold-400">true</span>
          <span className="text-bone-500">,</span>
          {"\n"}
          <span className="text-bone-500">{"};"}</span>
          <span className="ml-0.5 inline-block h-4 w-2 -translate-y-px bg-marigold-500 align-middle animate-blink" />
        </code>
      </pre>
    </div>
  </div>
);

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex h-screen flex-col overflow-hidden"
      style={{ overflowX: "clip" }}
    >
      {/* soft glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-marigold-600/10 blur-[130px]" />

      {/* Magnetic code card — centerpiece. Positioning on the outer div so it never
          fights FadeIn's / Magnet's transforms. */}
      <div className="absolute left-1/2 top-[44%] z-10 w-[290px] -translate-x-1/2 -translate-y-1/2 sm:w-[380px] md:w-[450px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <CodeCard />
          </Magnet>
        </FadeIn>
      </div>

      {/* Giant name + bottom bar pinned low */}
      <div className="mt-auto w-full">
        <FadeIn delay={0.15} y={40} className="overflow-hidden">
          <h1 className="hero-heading w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
            Hi, i&apos;m likith
          </h1>
        </FadeIn>

        <div className="flex items-end justify-between gap-4 px-6 pb-7 md:px-10 sm:pb-8 md:pb-10">
          <FadeIn
            as="p"
            delay={0.35}
            y={20}
            className="max-w-[180px] font-light uppercase leading-snug tracking-wide text-bone-200 sm:max-w-[240px] md:max-w-[300px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.45rem)" }}
          >
            {profile.specialty} crafting fast, polished web &amp; mobile products
          </FadeIn>

          <FadeIn delay={0.5} y={20} className="flex flex-col items-end gap-3">
            <ContactButton label="Get in touch" onClick={() => scrollToId("contact")} />
            <a
              href={resumeUrl}
              download
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-bone-400 transition-colors duration-200 hover:text-bone-100"
            >
              &darr; Résumé
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Hero;
