import { Fragment, useRef, type CSSProperties } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

type CharProps = {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
};

/** One character: an invisible placeholder holds layout, an absolute span fades 0.2 → 1. */
const Char = ({ char, range, progress }: CharProps) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="opacity-0">{char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
};

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: CSSProperties;
  /**
   * Optional external progress driver (0 → 1). When supplied, the reveal follows
   * this value instead of scroll position — used by the assistant's typewriter to
   * reuse the exact same char-fade. When omitted, behaviour is scroll-driven as before.
   */
  progress?: MotionValue<number>;
};

/**
 * Character-by-character reveal. Words are kept whole (no mid-word line breaks)
 * while each character lights up in sequence — driven by scroll position by default,
 * or by an external `progress` MotionValue when provided.
 * Honors prefers-reduced-motion by rendering plain, fully-visible text.
 */
const AnimatedText = ({ text, className, style, progress }: AnimatedTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.4"],
  });
  const driver = progress ?? scrollYProgress;

  if (reduceMotion) {
    return (
      <p ref={ref} className={className} style={style}>
        {text}
      </p>
    );
  }

  const words = text.split(" ");
  const total = text.length;
  let cursor = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wi) => {
        const start = cursor;
        cursor += word.length + 1; // account for the trailing space
        return (
          <Fragment key={wi}>
            <span className="inline-block">
              {word.split("").map((char, ci) => {
                const index = start + ci;
                return (
                  <Char
                    key={ci}
                    char={char}
                    range={[index / total, (index + 1) / total]}
                    progress={driver}
                  />
                );
              })}
            </span>
            {wi < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </p>
  );
};

export default AnimatedText;
