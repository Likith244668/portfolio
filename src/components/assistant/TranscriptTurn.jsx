import { motion, useReducedMotion } from "motion/react";
import TypingAnswer from "./TypingAnswer.jsx";
import ProjectChips from "./ProjectChips.jsx";
import ContactButton from "../ui/ContactButton.tsx";
import { profile } from "../../data/site.js";
import { scrollToId } from "../../lib/scroll.js";
import { easeExpo } from "../../lib/motion.js";
import { useAssistant } from "./assistantStore.js";

const MotionDiv = motion.div;
const ANSWER_CLASS =
  "font-sans text-[0.95rem] leading-relaxed text-bone-200";

/**
 * One Q/A exchange. Only the latest turn mounts the TypingAnswer typewriter;
 * older turns render a static <p> for perf. The whole answer block is an
 * aria-live=polite region so screen readers get the text immediately,
 * independent of the visual char-fade.
 */
const TranscriptTurn = ({ turn, isLatest }) => {
  const { close } = useAssistant();
  const reduceMotion = useReducedMotion();

  const onDeepLink = (id) => {
    close();
    requestAnimationFrame(() => scrollToId(id));
  };

  const onCta = () => {
    window.location.href = `mailto:${profile.email}`;
  };

  const action = turn.action;
  const isAvailability = turn.intentId === "availability";

  return (
    <MotionDiv
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={
        reduceMotion
          ? { opacity: 1, transition: { duration: 0.3 } }
          : { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeExpo } }
      }
      className="flex flex-col gap-3"
    >
      {/* Visitor's line */}
      <p className="font-mono text-[0.78rem] leading-relaxed tracking-tight text-bone-500">
        <span className="text-marigold-500">Q—</span> {turn.q}
      </p>

      {/* Routing trace (honest, never a fabricated confidence metric) */}
      <MotionDiv
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.18, delay: 0.05 }}
        className="font-mono text-[0.7rem] tracking-tight text-bone-500"
      >
        {turn.trace}
      </MotionDiv>

      {/* Answer — accessible text present immediately */}
      <div aria-live="polite">
        {isLatest ? (
          <TypingAnswer text={turn.answer} className={ANSWER_CLASS} />
        ) : (
          <p className={ANSWER_CLASS}>{turn.answer}</p>
        )}

        {isAvailability && turn.showAvailableDot ? (
          <p className="mt-3 flex items-center gap-2 font-mono text-[0.74rem] uppercase tracking-widest text-bone-400">
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-marigold-400"
            />
            {profile.available ? "available" : "not available"}
          </p>
        ) : null}

        <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-widest text-bone-500">
          — Likith
        </p>
      </div>

      {/* Live project chips for project/work answers */}
      {turn.projectIds ? <ProjectChips ids={turn.projectIds} /> : null}

      {/* Inline deep-link ghost action */}
      {action ? (
        <button
          type="button"
          onClick={() => onDeepLink(action.id)}
          className="mt-1 inline-flex w-fit items-center gap-1.5 font-mono text-[0.74rem] uppercase tracking-widest text-bone-400 transition-colors duration-300 hover:text-bone-50"
        >
          {action.label}
          <span aria-hidden>→</span>
        </button>
      ) : null}

      {/* Availability / contact CTA + LinkedIn secondary link */}
      {turn.cta ? (
        <div className="mt-2 flex flex-col items-start gap-3">
          <ContactButton label={turn.cta.label} onClick={onCta} className="text-xs" />
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="font-mono text-[0.72rem] tracking-tight text-bone-400 underline decoration-line-strong underline-offset-4 transition-colors duration-300 hover:text-bone-50"
          >
            or connect on LinkedIn
          </a>
        </div>
      ) : null}
    </MotionDiv>
  );
};

export default TranscriptTurn;
