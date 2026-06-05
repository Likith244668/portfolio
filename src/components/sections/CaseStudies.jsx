import { useCallback, useId, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import Section, { SectionHeading } from "../ui/Section";
import AnimatedText from "../ui/AnimatedText";
import Tag from "../ui/Tag";
import { easeExpo, fadeUp, stagger } from "../../lib/motion";
import { caseStudies } from "../../data/caseStudies";

const MotionDiv = motion.div;
const MotionSpan = motion.span;
const MotionH3 = motion.h3;
const MotionA = motion.a;
const MotionCircle = motion.circle;
const MotionPath = motion.path;

const BEATS = [
  { key: "problem", label: "Problem" },
  { key: "approach", label: "Approach" },
  { key: "built", label: "What I Built" },
  { key: "impact", label: "Impact" },
];

/* ------------------------------------------------------------------ */
/* ArchTrace — the architecture dataflow diagram inside Hero chrome.   */
/* Fixed-aspect canvas + fixed SVG viewBox so path d-strings are       */
/* static across breakpoints (no ResizeObserver, no recompute).        */
/* ------------------------------------------------------------------ */

const VIEW_W = 400;
const VIEW_H = 200;
const NODE_W = 78;
const NODE_H = 54;

const deviceChrome = {
  phone: "system.trace · mobile",
  browser: "system.trace · web",
  dashboard: "system.trace · data",
};

/** Evenly distribute n node centers across the canvas with side padding. */
const nodeLayout = (count) => {
  const padX = 26;
  const usable = VIEW_W - padX * 2 - NODE_W;
  const cy = VIEW_H / 2;
  return Array.from({ length: count }, (_, i) => {
    const cx = padX + NODE_W / 2 + (count === 1 ? usable / 2 : (usable * i) / (count - 1));
    return { cx, cy };
  });
};

const ArchTrace = ({ study, activeTech, reduceMotion }) => {
  const titleId = useId();
  const rootRef = useRef(null);
  // Only run the looping packet while the section is on-screen (it is the only
  // repeat:Infinity animation in the app — no need to tick when scrolled away).
  const inView = useInView(rootRef, { margin: "0px 0px -10% 0px" });
  const nodes = study.nodes;

  const { centers, connectors, packetPath } = useMemo(() => {
    const centers = nodeLayout(nodes.length);
    const connectors = [];
    let packetPath = "";
    for (let i = 0; i < centers.length - 1; i += 1) {
      const a = centers[i];
      const b = centers[i + 1];
      const x1 = a.cx + NODE_W / 2;
      const x2 = b.cx - NODE_W / 2;
      const d = `M ${x1} ${a.cy} L ${x2} ${b.cy}`;
      connectors.push(d);
      packetPath += i === 0 ? `M ${x1} ${a.cy} L ${x2} ${b.cy}` : ` L ${x2} ${b.cy}`;
    }
    return { centers, connectors, packetPath };
  }, [nodes]);

  const ariaLabel = `Architecture data path: ${nodes
    .map((n) => `${n.label} (${n.tech})`)
    .join(" to ")}`;

  return (
    <div ref={rootRef} className="relative w-full">
      <div className="absolute -inset-px rounded-xl bg-gradient-to-b from-marigold-500/15 to-transparent opacity-60 blur-xl" />
      <div className="relative overflow-hidden rounded-xl border border-line bg-ink-850/90 shadow-2xl shadow-black/50 backdrop-blur">
        {/* Hero CodeCard chrome — three dots + mono filename */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-marigold-500/70" />
          <span className="ml-3 font-mono text-[0.7rem] text-bone-500">
            {deviceChrome[study.device] ?? "system.trace"}
          </span>
        </div>

        {/* Fixed-aspect canvas */}
        <div className="relative aspect-[16/9] w-full">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="xMidYMid meet"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-labelledby={titleId}
          >
            <title id={titleId}>{ariaLabel}</title>

            {/* Connectors — draw-in once on reveal (static at full length when reduced) */}
            <g aria-hidden="true">
              {connectors.map((d, i) => (
                <MotionPath
                  key={d}
                  d={d}
                  fill="none"
                  stroke="rgba(215,226,234,0.2)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.9, ease: easeExpo, delay: 0.2 + i * 0.12 }
                  }
                />
              ))}
            </g>

            {/* Node cards */}
            <g>
              {nodes.map((n, i) => {
                const c = centers[i];
                const isMatch = activeTech && n.tech === activeTech;
                const dimmed = activeTech && !isMatch;
                return (
                  <g
                    key={n.id}
                    style={{
                      opacity: dimmed ? 0.4 : 1,
                      transition: "opacity 0.3s ease-out",
                    }}
                  >
                    <rect
                      x={c.cx - NODE_W / 2}
                      y={c.cy - NODE_H / 2}
                      width={NODE_W}
                      height={NODE_H}
                      rx={8}
                      fill="#151515"
                      stroke={
                        isMatch ? "rgba(192,97,180,0.55)" : "rgba(215,226,234,0.1)"
                      }
                      strokeWidth={isMatch ? 2 : 1}
                      vectorEffect="non-scaling-stroke"
                      style={{ transition: "stroke 0.3s ease-out" }}
                    />
                    <text
                      x={c.cx}
                      y={c.cy - 4}
                      textAnchor="middle"
                      fill="#eef3f7"
                      style={{ font: "600 11px Kanit, sans-serif" }}
                    >
                      {n.label}
                    </text>
                    <text
                      x={c.cx}
                      y={c.cy + 12}
                      textAnchor="middle"
                      fill="#8896a0"
                      style={{ font: "9px 'JetBrains Mono', monospace" }}
                    >
                      {n.tech}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Travelling packet — single circle on offsetPath. Hidden when
                reduced-motion or when offset-path is unsupported (CSS @supports). */}
            {!reduceMotion && packetPath && (
              <MotionCircle
                r={3}
                fill="#c061b4"
                aria-hidden="true"
                className="case-packet"
                style={{
                  offsetPath: `path('${packetPath}')`,
                  willChange: "transform",
                }}
                animate={inView ? { offsetDistance: ["0%", "100%"] } : { offsetDistance: "0%" }}
                transition={{ duration: 8, ease: "linear", repeat: Infinity }}
              />
            )}
          </svg>

          {/* @supports fallback: if offset-path is unsupported, hide the packet so
              nothing breaks — the drawn connectors carry the diagram. */}
          <style>{`
            @supports not ((offset-path: path('M0 0')) or (-webkit-offset-path: path('M0 0'))) {
              .case-packet { display: none; }
            }
          `}</style>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* BeatBlock — one narrative beat: mono label + AnimatedText paragraph. */
/* ------------------------------------------------------------------ */

const BeatBlock = ({ label, text, last, reduceMotion }) => (
  <MotionDiv variants={reduceMotion ? undefined : fadeUp} className={last ? "" : "pb-7"}>
    <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-marigold-500">
      {label}
    </div>
    <AnimatedText
      text={text}
      className="mt-3 max-w-2xl leading-relaxed text-bone-300"
    />
    {!last && <span className="mt-7 block h-px w-full bg-line" />}
  </MotionDiv>
);

/* ------------------------------------------------------------------ */
/* CaseStage — exactly ONE case study, type-set on swap.               */
/* ------------------------------------------------------------------ */

const CaseStage = ({ study, activeTech, setActiveTech, reduceMotion }) => {
  const container = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } }
    : stagger(0.06);

  return (
    <div
      className="lg:col-span-8"
      role="group"
      aria-label={`Case study: ${study.title}`}
    >
      {/* concise status for AT — the full article lives OUTSIDE the live region */}
      <div aria-live="polite" className="sr-only">
        {`Case ${study.caseNo}: ${study.title}`}
      </div>
      <div>
        <AnimatePresence mode="wait">
          <MotionDiv
            key={study.id}
            variants={container}
            initial="hidden"
            animate="show"
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.15 } }
                : { opacity: 0, y: -12, transition: { duration: 0.3, ease: easeExpo } }
            }
          >
            {/* Kicker */}
            <MotionSpan
              variants={reduceMotion ? undefined : fadeUp}
              className="block font-mono text-[0.72rem] uppercase tracking-[0.22em] text-bone-400"
            >
              Case {study.caseNo} · {study.year}
            </MotionSpan>

            {/* Silver title */}
            <MotionH3
              variants={reduceMotion ? undefined : fadeUp}
              className="hero-heading mt-3 max-w-2xl text-3xl font-black uppercase leading-[0.98] tracking-tight sm:text-4xl"
            >
              {study.title}
            </MotionH3>

            {/* ArchTrace */}
            <MotionDiv variants={reduceMotion ? undefined : fadeUp} className="mt-8">
              <ArchTrace
                study={study}
                activeTech={activeTech}
                reduceMotion={reduceMotion}
              />
            </MotionDiv>

            {/* Beats */}
            <div className="mt-9">
              {BEATS.map((b, i) => (
                <BeatBlock
                  key={b.key}
                  label={b.label}
                  text={study[b.key]}
                  last={i === BEATS.length - 1}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>

            {/* Impact metric chips — mirrors the Education grid pattern */}
            {study.metrics && study.metrics.length > 0 && (
              <MotionDiv
                variants={reduceMotion ? undefined : fadeUp}
                className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3"
              >
                {study.metrics.map((m) => (
                  <div key={m.label} className="bg-ink-850 p-5">
                    <div className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-bone-500">
                      {m.label}
                    </div>
                    <div className="mt-2 font-mono text-sm text-bone-100">{m.value}</div>
                  </div>
                ))}
              </MotionDiv>
            )}

            {/* Tech tags — hovering a matching tag spotlights its ArchTrace node */}
            <MotionDiv
              variants={reduceMotion ? undefined : fadeUp}
              className="mt-7 flex flex-wrap gap-2"
              onMouseLeave={() => setActiveTech(null)}
            >
              {study.nodes.map((n) => (
                <span key={n.id} onMouseEnter={() => setActiveTech(n.tech)}>
                  <Tag>{n.tech}</Tag>
                </span>
              ))}
            </MotionDiv>

            {/* Visit site — verbatim Experience.jsx markup */}
            {study.link && (
              <MotionDiv variants={reduceMotion ? undefined : fadeUp}>
                <MotionA
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-7 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-marigold-400 transition-colors duration-300 hover:text-marigold-300"
                >
                  Visit site
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    &#8599;
                  </span>
                </MotionA>
              </MotionDiv>
            )}
          </MotionDiv>
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* LedgerIndex — persistent listbox (left). Owns the layoutId marker.  */
/* ------------------------------------------------------------------ */

const LedgerIndex = ({ items, activeId, onSelect, reduceMotion }) => {
  const refs = useRef([]);
  const activeIndex = items.findIndex((it) => it.id === activeId);

  const focusRow = (idx) => {
    const el = refs.current[idx];
    if (el) el.focus();
  };

  const onKeyDown = (e) => {
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight")
      next = Math.min(items.length - 1, activeIndex + 1);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = Math.max(0, activeIndex - 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      return; // selection already follows arrows (listbox idiom)
    } else return;

    e.preventDefault();
    onSelect(items[next].id);
    focusRow(next);
  };

  return (
    <div className="hidden lg:col-span-4 lg:block lg:sticky lg:top-28 lg:self-start">
      <ul
        role="listbox"
        aria-label="Case studies"
        aria-orientation="vertical"
        className="flex flex-col"
        onKeyDown={onKeyDown}
      >
        {items.map((it, i) => {
          const active = it.id === activeId;
          return (
            <li key={it.id} role="presentation">
              <button
                type="button"
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="option"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => onSelect(it.id)}
                className="group relative flex w-full items-start gap-4 border-b border-line py-4 text-left outline-none"
              >
                {/* active marker — lives in the persistent column */}
                {active && (
                  <MotionSpan
                    layoutId="ledger-active"
                    className="absolute left-0 top-1/2 -mt-1 h-2 w-2 -translate-x-3.5 rounded-full bg-marigold-500"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 34 }
                    }
                  />
                )}
                {active && (
                  <MotionSpan
                    layoutId="ledger-active-rule"
                    className="absolute bottom-0 left-0 h-px w-full bg-marigold-400"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 34 }
                    }
                  />
                )}

                <span
                  className={`flex-none font-mono text-xs tabular-nums transition-colors duration-300 ${
                    active ? "text-marigold-500" : "text-bone-500"
                  }`}
                >
                  {it.caseNo}
                </span>

                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span
                    className={`text-sm font-medium leading-snug transition-colors duration-300 ${
                      active
                        ? "text-bone-50"
                        : "text-bone-400 group-hover:text-bone-200"
                    }`}
                  >
                    {it.title}
                  </span>
                </span>

                <span className="flex-none font-mono text-[0.7rem] tabular-nums text-bone-500">
                  {it.year}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* MobileRail — under-lg snap chip rail. No sticky / scroll-sync / Magnet. */
/* ------------------------------------------------------------------ */

const shortTitle = (title) => title.split(" — ")[0];

const MobileRail = ({ items, activeId, onSelect }) => (
  <div
    className="-mx-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-6 pb-2 lg:hidden"
    role="radiogroup"
    aria-label="Case studies"
  >
    {items.map((it) => {
      const active = it.id === activeId;
      return (
        <button
          key={it.id}
          type="button"
          role="radio"
          aria-checked={active}
          onClick={() => onSelect(it.id)}
          className={`flex min-h-[44px] flex-none snap-start items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-colors duration-300 ${
            active
              ? "border-marigold-500/40 bg-ink-800/60 text-bone-50"
              : "border-line bg-ink-800/40 text-bone-400 hover:text-bone-200"
          }`}
        >
          <span className={active ? "text-marigold-500" : "text-bone-500"}>
            {it.caseNo}
          </span>
          {shortTitle(it.title)}
        </button>
      );
    })}
  </div>
);

/* ------------------------------------------------------------------ */
/* CaseStudies — the section.                                          */
/* ------------------------------------------------------------------ */

const CaseStudies = () => {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(caseStudies[0].id);
  const [activeTech, setActiveTech] = useState(null);
  const userClickedRef = useRef(0);

  const active = useMemo(
    () => caseStudies.find((c) => c.id === activeId) ?? caseStudies[0],
    [activeId]
  );

  const handleSelect = useCallback((id) => {
    userClickedRef.current = Date.now();
    setActiveTech(null);
    setActiveId(id);
  }, []);

  return (
    <Section id="case-studies">
      <SectionHeading
        index="05"
        label="Selected Work"
        title="CASE STUDIES, NOT A CARD GRID."
      />

      <MobileRail items={caseStudies} activeId={activeId} onSelect={handleSelect} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <LedgerIndex
          items={caseStudies}
          activeId={activeId}
          onSelect={handleSelect}
          reduceMotion={reduceMotion}
        />
        <CaseStage
          study={active}
          activeTech={activeTech}
          setActiveTech={setActiveTech}
          reduceMotion={reduceMotion}
        />
      </div>
    </Section>
  );
};

export default CaseStudies;
