import { motion } from "motion/react";
import { easeExpo, viewportOnce } from "../../lib/motion";

/**
 * Scroll-triggered reveal. Renders any motion-capable element (`as`) and slides
 * it up into place once, the first time it enters the viewport.
 */
const Reveal = ({
  as = "div",
  delay = 0,
  y = 22,
  duration = 0.7,
  className = "",
  children,
  ...rest
}) => {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration, ease: easeExpo, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
