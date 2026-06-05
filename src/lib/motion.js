// Shared animation language. One easing curve, a few variants — used everywhere
// so motion feels authored rather than scattered.

export const easeExpo = [0.16, 1, 0.3, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeExpo } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: easeExpo } },
};

// Parent that releases its children in sequence.
export const stagger = (children = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: children, delayChildren: delay } },
});

// Reveal once, when ~30% of the element has entered the viewport.
export const viewportOnce = { once: true, amount: 0.3 };
