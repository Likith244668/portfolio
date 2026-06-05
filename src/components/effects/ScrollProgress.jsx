import { motion, useScroll, useSpring } from "motion/react";

const MotionDiv = motion.div;

/** Hairline reading-progress bar pinned to the very top of the viewport. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <MotionDiv
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-marigold-500"
    />
  );
};

export default ScrollProgress;
