import { Fragment, useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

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
};

/**
 * Scroll-driven, character-by-character reveal. Words are kept whole (no mid-word
 * line breaks) while each character lights up in sequence as the paragraph passes.
 */
const AnimatedText = ({ text, className, style }: AnimatedTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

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
                    progress={scrollYProgress}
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
