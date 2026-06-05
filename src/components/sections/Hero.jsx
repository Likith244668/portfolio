import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
  animate,
} from "motion/react";
import FadeIn from "../ui/FadeIn";
import Magnet from "../ui/Magnet";
import ContactButton from "../ui/ContactButton";
import TiltStage from "../ui/TiltStage";
import BlueprintField from "../effects/BlueprintField";
import { profile } from "../../data/site";
import { scrollToId } from "../../lib/scroll";
import {
  PARALLAX_NAME,
  PARALLAX_GRID,
  PARALLAX_CARD,
  POINTER_SPRING,
} from "../../data/hero";
import resumeUrl from "../../assets/Profile.pdf";

const MotionH1 = motion.h1;

/* Magnetic, syntax-highlighted editor card — the hero centerpiece (in place of a
   portrait). Doubles as proof-of-craft for a developer. */
const CodeCard = () => (
  <div className="relative w-full">
    <div className="absolute -inset-px rounded-xl bg-gradient-to-b from-marigold-500/20 to-transparent opacity-60 blur-xl" />
    <div className="relative overflow-hidden rounded-xl border border-line bg-ink-850/90 shadow-2xl shadow-black/50 backdrop-blur" style={{ transform: "translateZ(0)" }}>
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
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);

  // Raw pointer inputs (relative to the section rect). px/py are normalized to
  // -0.5..0.5 for tilt + parallax; maskRaw* are absolute px for the reveal mask.
  const maskRawX = useMotionValue(-9999);
  const maskRawY = useMotionValue(-9999);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  // Everything pointer-reactive is spring-smoothed so nothing snaps.
  const spMaskX = useSpring(maskRawX, POINTER_SPRING);
  const spMaskY = useSpring(maskRawY, POINTER_SPRING);
  const spx = useSpring(px, POINTER_SPRING);
  const spy = useSpring(py, POINTER_SPRING);

  // One-time mount sweep that fades the grid in under the card.
  const gridReveal = useMotionValue(reduced ? 1 : 0);

  // ONE passive mousemove listener (fine pointer only) feeding all MotionValues —
  // zero React re-renders. Mirrors CursorGlow's passive-listener pattern.
  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const move = (e) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      maskRawX.set(localX);
      maskRawY.set(localY);
      px.set(rect.width ? localX / rect.width - 0.5 : 0);
      py.set(rect.height ? localY / rect.height - 0.5 : 0);
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [reduced, maskRawX, maskRawY, px, py]);

  // Grid mount sweep — StrictMode-safe (animate() returns a stoppable control).
  useEffect(() => {
    if (reduced) {
      gridReveal.set(1);
      return;
    }
    gridReveal.set(0);
    const controls = animate(gridReveal, 1, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [reduced, gridReveal]);

  // Subtle dolly-out as the hero scrolls away (NOT a floor tilt).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Card recede + scale + blur + fade on exit.
  const cardZ = useTransform(scrollYProgress, [0, 0.6], [0, -120]);
  const cardScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.94]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  // `none` (the identity) while parked at the top, so the 3D tilt node carries no
  // filter-compositing pass when idle; switches to a real blur only once scrolling.
  const cardBlur = useTransform(scrollYProgress, (v) =>
    v < 0.001 ? "none" : `blur(${(Math.min(v, 0.6) / 0.6) * 3}px)`,
  );

  // Name drifts up faster than the card; grid fades + drifts behind everything.
  const nameScrollY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const fieldY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fieldOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  // Layered pointer parallax (<12px). Name slowest, grid mid, card nearest.
  const nameParX = useTransform(spx, [-0.5, 0.5], [PARALLAX_NAME, -PARALLAX_NAME]);
  const nameParY = useTransform(spy, [-0.5, 0.5], [PARALLAX_NAME, -PARALLAX_NAME]);
  const gridParY = useTransform(spy, [-0.5, 0.5], [PARALLAX_GRID, -PARALLAX_GRID]);
  const cardLayerX = useTransform(spx, [-0.5, 0.5], [-PARALLAX_CARD, PARALLAX_CARD]);
  const cardLayerY = useTransform(spy, [-0.5, 0.5], [-PARALLAX_CARD, PARALLAX_CARD]);

  // Composed values (scroll + pointer). Hooks always run; the reduced/coarse paths
  // simply don't bind these to a style. Coarse-pointer detection guards the field.
  const fieldYCombined = useTransform([fieldY, gridParY], ([f, g]) => f + g);
  const nameYCombined = useTransform([nameScrollY, nameParY], ([s, p]) => s + p);

  const coarse =
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(pointer: coarse)").matches;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex h-screen flex-col overflow-hidden"
      style={{ overflowX: "clip" }}
    >
      {/* Quiet Grid blueprint field — deepest layer, behind the name and card. */}
      <BlueprintField
        spMaskX={spMaskX}
        spMaskY={spMaskY}
        gridReveal={gridReveal}
        fieldY={reduced ? 0 : fieldYCombined}
        fieldOpacity={reduced ? 1 : fieldOpacity}
        reduced={!!reduced}
        coarse={coarse}
      />

      {/* Magnetic code card — centerpiece. Positioning on the outer div so it never
          fights FadeIn's / Magnet's transforms; TiltStage owns the 3D + parallax,
          Magnet keeps its own inner translate on a separate node. */}
      <div className="absolute left-1/2 top-[44%] z-10 w-[290px] -translate-x-1/2 -translate-y-1/2 sm:w-[380px] md:w-[450px]">
        <TiltStage
          spx={spx}
          spy={spy}
          layerX={reduced ? 0 : cardLayerX}
          layerY={reduced ? 0 : cardLayerY}
          cardZ={cardZ}
          cardScale={cardScale}
          cardOpacity={cardOpacity}
          cardBlur={cardBlur}
          reduced={!!reduced}
        >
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
        </TiltStage>
      </div>

      {/* Giant name + bottom bar pinned low */}
      <div className="mt-auto w-full">
        <FadeIn delay={0.15} y={40} className="overflow-hidden">
          <MotionH1
            className="hero-heading w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]"
            style={
              reduced
                ? undefined
                : { x: nameParX, y: nameYCombined, willChange: "transform" }
            }
          >
            Hi, i&apos;m likith
          </MotionH1>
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
