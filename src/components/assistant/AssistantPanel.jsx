import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
} from "motion/react";
import TranscriptTurn from "./TranscriptTurn.jsx";
import PromptRail from "./PromptRail.jsx";
import Composer from "./Composer.jsx";
import LiveClock from "./LiveClock.jsx";
import useFocusTrap from "../../hooks/useFocusTrap.js";
import { easeExpo } from "../../lib/motion.js";
import { useAssistant } from "./assistantStore.js";

const MotionDiv = motion.div;
const HEADING_ID = "ask-likith-heading";

const useIsCoarse = () =>
  useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
  )[0];

/**
 * The focus-trapped dialog sheet: header (index + live clock + ESC), the
 * scrolling transcript column, the prompt rail, and the composer. Desktop:
 * a bottom-right card that scales up from its corner. Mobile / coarse pointer:
 * a full-width dvh bottom sheet that rises.
 */
const AssistantPanel = () => {
  const { close, transcript } = useAssistant();
  const reduceMotion = useReducedMotion();
  const isCoarse = useIsCoarse();

  const panelRef = useRef(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useFocusTrap(panelRef, true);

  // Move focus into the composer on open.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (inputRef.current) inputRef.current.focus();
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // ESC + outside-click close.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    const onDown = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) close();
    };
    window.addEventListener("keydown", onKey);
    // pointerdown covers mouse, touch, and pen uniformly (mousedown is unreliable
    // for outside-tap dismiss on iOS Safari).
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [close]);

  // On coarse pointers, size the bottom-sheet to the visual viewport so the soft
  // keyboard never covers the composer (dvh + bottom:0 do not react to the keyboard).
  const [sheet, setSheet] = useState(null);
  useEffect(() => {
    if (!isCoarse) return;
    const vv = window.visualViewport;
    if (!vv) return;
    const onResize = () => {
      // Keep the ~88% feel when no keyboard; shrink to the visible area when it opens.
      const capped = Math.min(vv.height, Math.round(window.innerHeight * 0.88));
      setSheet({
        height: capped,
        bottom: Math.max(0, window.innerHeight - vv.height - vv.offsetTop),
      });
    };
    onResize();
    vv.addEventListener("resize", onResize);
    vv.addEventListener("scroll", onResize);
    return () => {
      vv.removeEventListener("resize", onResize);
      vv.removeEventListener("scroll", onResize);
    };
  }, [isCoarse]);

  // Spring-eased auto-scroll, but only pin to bottom when the user is already
  // near the bottom (don't yank someone who scrolled up to re-read).
  const scrollTarget = useMotionValue(0);
  const scrollSpring = useSpring(scrollTarget, {
    stiffness: 260,
    damping: 32,
    mass: 0.4,
  });
  useMotionValueEvent(scrollSpring, "change", (v) => {
    if (scrollRef.current && !reduceMotion) scrollRef.current.scrollTop = v;
  });

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const target = el.scrollHeight;
    if (reduceMotion) {
      el.scrollTop = target;
      return;
    }
    if (distanceFromBottom < 80 || transcript.length <= 1) {
      scrollTarget.set(el.scrollTop);
      scrollSpring.set(el.scrollTop);
      scrollTarget.set(target);
    }
  }, [transcript.length, reduceMotion, scrollTarget, scrollSpring]);

  const open =
    reduceMotion
      ? { opacity: 1 }
      : isCoarse
      ? { opacity: 1, y: 0 }
      : { opacity: 1, scale: 1, y: 0 };
  const initial =
    reduceMotion
      ? { opacity: 0 }
      : isCoarse
      ? { opacity: 0, y: "100%" }
      : { opacity: 0, scale: 0.96, y: 12 };

  const lastIndex = transcript.length - 1;

  return (
    <MotionDiv
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={HEADING_ID}
      initial={initial}
      animate={open}
      exit={initial}
      transition={reduceMotion ? { duration: 0.15 } : { duration: 0.45, ease: easeExpo }}
      style={{
        originX: 1,
        originY: 1,
        ...(sheet
          ? { height: sheet.height, maxHeight: sheet.height, bottom: sheet.bottom }
          : null),
      }}
      className={
        "pointer-events-auto fixed z-[55] flex flex-col overflow-hidden rounded-xl border border-line-strong bg-ink-900 " +
        "inset-x-0 bottom-0 h-[88dvh] max-h-[88dvh] rounded-b-none " +
        "sm:inset-x-auto sm:bottom-3.5 sm:right-3.5 sm:h-[min(70vh,640px)] sm:max-h-[min(70vh,640px)] sm:w-[400px] sm:rounded-b-xl"
      }
    >
      {/* Faint inset top-glow — single static gradient, decorative */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-marigold-500/[0.07] blur-[60px]"
      />

      {/* HEADER */}
      <div className="relative flex items-center justify-between gap-3 border-b border-line px-6 pb-4 pt-6 sm:px-7 sm:pt-7">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-[0.72rem] tracking-tight text-marigold-500">
            00 /
          </span>
          <h2
            id={HEADING_ID}
            className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-bone-200"
          >
            Transcript
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <LiveClock />
          <button
            type="button"
            onClick={close}
            aria-label="Close transcript"
            className="font-mono text-[0.7rem] uppercase tracking-widest text-bone-400 transition-colors duration-300 hover:text-bone-50"
          >
            ESC
          </button>
        </div>
      </div>

      {/* BODY — scrolling transcript */}
      <div
        ref={scrollRef}
        className="relative flex-1 overflow-y-auto px-6 py-6 sm:px-7"
      >
        {transcript.length === 0 ? (
          <p className="font-sans text-[0.95rem] leading-relaxed text-bone-400">
            A digital version of me — ask about the work, the stack, an
            architecture decision, or whether I&apos;m available. Pick a thread
            below, or just type.
          </p>
        ) : (
          <div className="flex flex-col gap-9">
            {transcript.map((turn, i) => (
              <TranscriptTurn
                key={turn.id}
                turn={turn}
                isLatest={i === lastIndex}
              />
            ))}
          </div>
        )}
      </div>

      {/* FOOTER — prompts + composer */}
      <div
        className="relative flex flex-col gap-4 border-t border-line px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-7"
      >
        <PromptRail />
        <Composer ref={inputRef} />
      </div>
    </MotionDiv>
  );
};

export default AssistantPanel;
