import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const MotionDiv = motion.div;

/**
 * A soft marigold light that trails the pointer. The native cursor stays visible
 * (no `cursor: none` tricks), and it's disabled entirely on touch devices.
 */
const CursorGlow = () => {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 260, damping: 32, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <MotionDiv
      aria-hidden
      style={{ left: sx, top: sy }}
      className="pointer-events-none fixed z-30 hidden h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold-500/[0.07] blur-[90px] md:block"
    />
  );
};

export default CursorGlow;
