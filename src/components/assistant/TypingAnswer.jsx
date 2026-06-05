import { useEffect, useRef, useState } from "react";
import { animate, useMotionValue, useReducedMotion } from "motion/react";
import AnimatedText from "../ui/AnimatedText.tsx";
import { easeExpo } from "../../lib/motion.js";

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * The believable typewriter — reuses AnimatedText's per-char fade, driven by an
 * animate()-driven MotionValue at ~38 cps instead of scroll. A marigold caret
 * trails the write-head and is removed on complete. Click-to-skip completes it
 * instantly. Reduced motion → full text immediately, no caret. When a newer turn
 * arrives this component simply unmounts (its turn is no longer latest) and the
 * full text renders as a static <p>, so prior answers always read complete.
 */
const TypingAnswer = ({ text, className, onDone }) => {
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    progress.set(1);
    setDone(true);
    if (onDone) onDone();
  };

  useEffect(() => {
    if (reduceMotion) {
      finish();
      return undefined;
    }
    const duration = clamp(text.length / 38, 0.6, 3.0);
    const controls = animate(progress, 1, {
      duration,
      ease: easeExpo,
      onComplete: finish,
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, reduceMotion]);

  const showCaret = !reduceMotion && !done;

  // AnimatedText renders a <p>; we make it flow inline so the trailing caret
  // sits on the answer's last line. Wrapper is a <div> (valid <p> parent).
  return (
    <div className="relative cursor-default" onClick={finish} role="presentation">
      <AnimatedText
        text={text}
        className={`inline ${className}`}
        progress={reduceMotion ? undefined : progress}
      />
      {showCaret ? (
        <span
          aria-hidden
          className="animate-blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-marigold-500 align-baseline"
        />
      ) : null}
    </div>
  );
};

export default TypingAnswer;
