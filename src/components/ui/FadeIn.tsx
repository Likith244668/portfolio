import { useMemo, type ComponentProps, type CSSProperties, type ElementType, type ReactNode } from "react";
import { motion } from "motion/react";

type FadeInProps = {
  children?: ReactNode;
  /** Element/tag to render (e.g. "div", "h1", "img", "nav"). */
  as?: ElementType;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
} & Omit<ComponentProps<"div">, "ref" | "style" | "children">;

/**
 * whileInView fade/slide wrapper. Reveals once when scrolled into view (and
 * immediately on load when already visible). Renders any element type.
 */
const FadeIn = ({
  children,
  as = "div",
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  style,
  ...rest
}: FadeInProps) => {
  const MotionTag = useMemo(() => motion.create(as as ElementType), [as]);

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export default FadeIn;
