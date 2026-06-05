import { nav, profile, socials } from "../../data/site";
import { scrollToId } from "../../lib/scroll";

const Footer = () => (
  <footer className="relative border-t border-line">
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
      <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
        {/* Identity */}
        <div className="max-w-xs">
          <button
            onClick={() => scrollToId("home")}
            className="font-display text-2xl text-bone-50"
          >
            {profile.shortName}
            <span className="text-marigold-500">.</span>
          </button>
          <p className="mt-3 text-sm leading-relaxed text-bone-400">
            {profile.role} — {profile.focus}. Based in {profile.location}.
          </p>
        </div>

        {/* Sitemap */}
        <nav className="flex gap-16">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-bone-500">
              Index
            </span>
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className="text-left text-sm text-bone-300 transition-colors hover:text-marigold-400"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-bone-500">
              Elsewhere
            </span>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-sm text-bone-300 transition-colors hover:text-marigold-400"
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-bone-500 sm:flex-row sm:items-center sm:justify-between">
        <span>&copy; {profile.name}</span>
        <span>Designed &amp; built with React · Vite · Tailwind</span>
      </div>
    </div>
  </footer>
);

export default Footer;
