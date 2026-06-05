import { useEffect, useState } from "react";
import { motion, useMotionTemplate } from "motion/react";
import { depthTicks, REVEAL_RADIUS, STATIC_GRID_OPACITY } from "../../data/hero";

const MotionDiv = motion.div;

/* Flattened survivor of the original single orchid glow — a low, wide elliptical
   band so the grid dissolves to pure ink-900 at the edges. On a fine pointer with
   motion it draws one slow ambient breath; otherwise it sits still. */
const HorizonBand = ({ reduced, coarse }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 ${
      reduced || coarse ? "" : "animate-float-slow"
    }`}
    style={{
      background:
        "radial-gradient(ellipse 140% 60% at 50% 78%, var(--color-marigold-600), transparent 70%)",
      opacity: 0.1,
    }}
  />
);

/* 5–6 tiny CAD annotations at grid intersections — frames the field as a
   draftsman's drawing. They sit inside the same reveal mask as the grid, so they
   surface around the cursor on a fine pointer (and are dropped on coarse). */
const DepthTicks = ({ coarse }) =>
  coarse ? null : (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      {depthTicks.map((t) => (
        <span
          key={t.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[0.6rem] uppercase tracking-wide text-bone-600"
          style={{ left: `${t.x}%`, top: `${t.y}%` }}
        >
          {t.label}
        </span>
      ))}
    </div>
  );

/* Top-left editorial micro-beat: types 'build.status: RESOLVING…' then snaps to
   'READY' once on mount. Reduced motion → renders 'READY' immediately (never a
   frozen half-typed state). Decorative → aria-hidden. */
const RESOLVING = "RESOLVING…";

const StatusReadout = ({ reduced }) => {
  const [value, setValue] = useState(reduced ? "READY" : "");
  const [done, setDone] = useState(reduced);

  useEffect(() => {
    const timers = [];
    const ready = () => {
      setValue("READY");
      setDone(true);
    };

    if (reduced) {
      // Async snap (never a synchronous setState in the effect body) — also covers
      // a live OS reduced-motion toggle without leaving a frozen half-typed state.
      timers.push(window.setTimeout(ready, 0));
      return () => timers.forEach((t) => window.clearTimeout(t));
    }

    let i = 0;
    const step = () => {
      i += 1;
      setValue(RESOLVING.slice(0, i));
      if (i < RESOLVING.length) {
        timers.push(window.setTimeout(step, 75));
      } else {
        timers.push(window.setTimeout(ready, 300));
      }
    };

    // Reset (for a fresh run after a dep change) and start — both deferred so no
    // setState ever runs synchronously inside the effect body.
    timers.push(
      window.setTimeout(() => {
        setValue("");
        setDone(false);
      }, 0),
    );
    timers.push(window.setTimeout(step, 600));

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-6 top-24 z-10 font-mono text-[0.6rem] uppercase tracking-[0.2em] md:left-10"
    >
      <span className="text-bone-500">build.status: </span>
      <span className={done ? "text-bone-200" : "text-bone-400"}>{value}</span>
      {!done && (
        <span className="ml-0.5 inline-block h-[0.7em] w-[0.45em] -translate-y-px bg-marigold-500 align-middle animate-blink" />
      )}
    </div>
  );
};

/**
 * Full-bleed, decorative blueprint field behind all hero content. Renders the
 * hairline coordinate grid (64px minor + 256px major), the flattened orchid
 * horizon, CAD ticks, and the one-shot status readout. On a fine pointer it owns
 * the signature cursor-tracked radial reveal mask; on coarse / reduced motion it
 * shows a calm static grid (no mask, no springs) — never a broken state.
 */
const BlueprintField = ({
  spMaskX,
  spMaskY,
  gridReveal,
  fieldY,
  fieldOpacity,
  reduced,
  coarse,
}) => {
  const useMask = !reduced && !coarse;

  // Compositor-friendly radial reveal — provide BOTH -webkit- and standard.
  const mask = useMotionTemplate`radial-gradient(${REVEAL_RADIUS}px at ${spMaskX}px ${spMaskY}px, #000 0%, transparent 70%)`;

  const gridStyle = {
    backgroundImage: [
      // minor grid (64px) in --color-line
      "repeating-linear-gradient(to right, var(--color-line) 0, var(--color-line) 1px, transparent 1px, transparent 64px)",
      "repeating-linear-gradient(to bottom, var(--color-line) 0, var(--color-line) 1px, transparent 1px, transparent 64px)",
      // major grid (256px) in --color-line-strong at ~40%
      "repeating-linear-gradient(to right, var(--color-line-strong) 0, var(--color-line-strong) 1px, transparent 1px, transparent 256px)",
      "repeating-linear-gradient(to bottom, var(--color-line-strong) 0, var(--color-line-strong) 1px, transparent 1px, transparent 256px)",
    ].join(", "),
  };

  if (useMask) {
    gridStyle.WebkitMaskImage = mask;
    gridStyle.maskImage = mask;
  }

  return (
    <MotionDiv
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
      style={{ y: fieldY, opacity: fieldOpacity, willChange: "transform" }}
    >
      <HorizonBand reduced={reduced} coarse={coarse} />

      {/* Grid plane — masked to the cursor on fine pointers, otherwise a calm
          static field. gridReveal drives the one-time mount fade-in. */}
      <MotionDiv
        className="absolute inset-0"
        style={{
          ...gridStyle,
          opacity: useMask ? gridReveal : STATIC_GRID_OPACITY,
          willChange: "transform",
        }}
      >
        <DepthTicks coarse={coarse} />
      </MotionDiv>

      <StatusReadout reduced={reduced} />
    </MotionDiv>
  );
};

export default BlueprintField;
