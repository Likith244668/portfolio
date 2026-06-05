import { motion, useTransform } from "motion/react";

const MotionDiv = motion.div;

/**
 * Depth wrapper that grants the hero code card a subtle, true CSS 3D tilt toward
 * the cursor. Provides the perspective context (outer) and the rotateX/rotateY
 * tilt node (inner, preserve-3d), and composes the layer parallax + scroll
 * dolly-out. It deliberately adds NO extra background shapes (no cast shadow, no
 * specular glare) so the card stays a single clean object on the canvas.
 *
 * Wraps the EXISTING FadeIn + Magnet + CodeCard WITHOUT touching them, so the tilt
 * transform and Magnet's inner translate3d live on different DOM nodes (transform
 * isolation is load-bearing). All pointer/scroll inputs arrive as already-smoothed
 * MotionValues from Hero, so this component re-renders zero times on pointer move.
 */
const TiltStage = ({
  spx,
  spy,
  layerX,
  layerY,
  cardZ,
  cardScale,
  cardOpacity,
  cardBlur,
  reduced,
  children,
}) => {
  // Card pitch/yaw toward the cursor. Hooks run unconditionally; outputs are only
  // bound to style when motion is allowed.
  const rotateX = useTransform(spy, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(spx, [-0.5, 0.5], ["-8deg", "8deg"]);

  if (reduced) {
    // Calm static stage — no perspective math, no parallax, no extra layers.
    return <div className="relative">{children}</div>;
  }

  return (
    <MotionDiv className="relative" style={{ perspective: 1200, x: layerX, y: layerY }}>
      <MotionDiv
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
          z: cardZ,
          scale: cardScale,
          opacity: cardOpacity,
          filter: cardBlur,
          willChange: "transform",
        }}
      >
        {children}
      </MotionDiv>
    </MotionDiv>
  );
};

export default TiltStage;
