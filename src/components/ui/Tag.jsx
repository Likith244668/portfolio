/** Monospace pill used for technologies and metadata. */
const Tag = ({ children, className = "" }) => (
  <span
    className={
      "inline-flex items-center rounded-full border border-line bg-ink-800/60 px-3 py-1 " +
      "font-mono text-[0.72rem] tracking-tight text-bone-300 transition-colors duration-300 " +
      "hover:border-marigold-500/40 hover:text-bone-50 " +
      className
    }
  >
    {children}
  </span>
);

export default Tag;
