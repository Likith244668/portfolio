import { motion, useReducedMotion } from "motion/react";
import Tag from "../ui/Tag.jsx";
import { prompts } from "../../data/assistant.js";
import { stagger, easeExpo } from "../../lib/motion.js";
import { useAssistant } from "./assistantStore.js";

const MotionUl = motion.ul;
const MotionLi = motion.li;

/**
 * The 5 suggested-prompt Tags wrapping above the composer; clicking submits that
 * thread verbatim. Real <button>s, horizontal/wrap stagger.
 */
const PromptRail = () => {
  const { submit } = useAssistant();
  const reduceMotion = useReducedMotion();

  const item = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, x: 12 },
        show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easeExpo } },
      };

  return (
    <MotionUl
      variants={stagger(0.05)}
      initial="hidden"
      animate="show"
      className="flex flex-wrap gap-2"
    >
      {prompts.map((p) => (
        <MotionLi key={p} variants={item}>
          <button
            type="button"
            onClick={() => submit(p)}
            className="rounded-full focus-visible:outline-none"
          >
            <Tag>{p}</Tag>
          </button>
        </MotionLi>
      ))}
    </MotionUl>
  );
};

export default PromptRail;
