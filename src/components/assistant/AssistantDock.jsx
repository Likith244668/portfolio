import { motion, useReducedMotion } from "motion/react";
import Magnet from "../ui/Magnet.tsx";
import { easeExpo } from "../../lib/motion.js";
import { useAssistant } from "./assistantStore.js";

const MotionSpan = motion.span;

/**
 * The idle launcher capsule — the "Ask Likith —" footnote field: a breathing
 * marigold dot, mono label, "press /" hint, and a blinking caret. Magnet-wrapped
 * (auto-disabled on coarse pointers). Fixed bottom-right desktop, bottom-center
 * mobile. The dot "breathes" once only when a new message lands while closed.
 */
const AssistantDock = ({ pulseKey, animateBreath = false }) => {
  const { isOpen, open } = useAssistant();
  const reduceMotion = useReducedMotion();

  const onActivate = () => open();
  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      open();
    }
  };

  // The breath is a one-shot on (re)mount; the parent remounts via `pulseKey`
  // only when a fresh message arrives while closed. Steady at rest otherwise.
  const dotBreath =
    reduceMotion || !animateBreath
      ? undefined
      : {
          scale: [1, 1.25, 1],
          transition: { duration: 0.5, ease: easeExpo },
        };

  return (
    <div
      className={
        "pointer-events-none fixed z-[55] " +
        "bottom-3.5 left-1/2 -translate-x-1/2 sm:left-auto sm:right-3.5 sm:translate-x-0"
      }
      aria-hidden={isOpen}
    >
      <Magnet padding={80} strength={4} innerClassName="pointer-events-auto">
        <div
          role="button"
          tabIndex={isOpen ? -1 : 0}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label="Ask Likith — open chat"
          onClick={onActivate}
          onKeyDown={onKeyDown}
          className="inline-flex max-w-[260px] cursor-pointer items-center gap-2.5 rounded-full border border-line-strong bg-ink-850 px-4 py-2.5 transition-colors duration-300 hover:border-marigold-500/40"
        >
          <MotionSpan
            aria-hidden
            key={pulseKey || "rest"}
            animate={dotBreath}
            className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-marigold-400"
          />
          <span className="font-mono text-[0.72rem] uppercase tracking-widest text-bone-400">
            Ask Likith
          </span>
          <span
            aria-hidden
            className="font-mono text-[0.66rem] tracking-tight text-bone-500"
          >
            press /
          </span>
          <span
            aria-hidden
            className="animate-blink inline-block h-[0.85em] w-[2px] bg-marigold-500"
          />
        </div>
      </Magnet>
    </div>
  );
};

export default AssistantDock;
