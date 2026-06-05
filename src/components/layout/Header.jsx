import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, profile } from "../../data/site";
import useActiveSection from "../../hooks/useActiveSection";
import { scrollToId } from "../../lib/scroll";

const MotionSpan = motion.span;
const MotionNav = motion.nav;

const ids = nav.map((n) => n.id);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-ink-900/75 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        {/* Monogram + wordmark */}
        <button
          onClick={() => go("home")}
          className="group flex items-center gap-3"
          aria-label="Back to top"
        >
          <span className="grid h-9 w-9 place-items-center rounded-md border border-line-strong font-display text-sm text-bone-50 transition-colors duration-300 group-hover:border-marigold-500/60 group-hover:text-marigold-400">
            {profile.initials}
          </span>
          <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.22em] text-bone-400 transition-colors group-hover:text-bone-100 sm:block">
            {profile.shortName}
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center lg:flex">
          {nav.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`relative px-3 py-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                active === item.id ? "text-bone-50" : "text-bone-400 hover:text-bone-100"
              }`}
            >
              {item.label}
              {active === item.id && (
                <MotionSpan
                  layoutId="nav-active"
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-marigold-500"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => go("contact")}
            className="hidden rounded-full border border-line-strong px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-bone-100 transition-colors duration-300 hover:border-marigold-500/60 hover:text-marigold-400 sm:inline-block"
          >
            Let&rsquo;s talk
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative grid h-9 w-9 place-items-center rounded-md border border-line-strong lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="flex flex-col gap-[5px]">
              <span
                className={`h-px w-4 bg-bone-100 transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-4 bg-bone-100 transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-px w-4 bg-bone-100 transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <MotionNav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-line bg-ink-900/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
              {nav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`flex items-center justify-between border-b border-line/60 py-3 font-mono text-sm uppercase tracking-[0.12em] last:border-0 ${
                    active === item.id ? "text-marigold-400" : "text-bone-200"
                  }`}
                >
                  {item.label}
                  <span className="text-bone-500">&rarr;</span>
                </button>
              ))}
            </div>
          </MotionNav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
