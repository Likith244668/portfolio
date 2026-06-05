import Tag from "../ui/Tag.jsx";
import { experience } from "../../data/experience.js";
import { scrollToId } from "../../lib/scroll.js";
import { useAssistant } from "./assistantStore.js";

/**
 * Up to 3 mini project chips (title + 2 tech Tags) rendered inside project/work
 * answers, pulled live from experience.js. Clicking a chip deep-links to #work.
 */
const ProjectChips = ({ ids = [] }) => {
  const { close } = useAssistant();
  const items = ids
    .map((id) => experience.find((e) => e.id === id))
    .filter(Boolean)
    .slice(0, 3);

  if (!items.length) return null;

  const go = () => {
    close();
    // Defer so the panel's exit animation can settle before the page scrolls.
    requestAnimationFrame(() => scrollToId("work"));
  };

  return (
    <ul className="mt-4 flex flex-col gap-2">
      {items.map((p) => (
        <li key={p.id}>
          <button
            type="button"
            onClick={go}
            className="group flex w-full flex-col items-start gap-2 rounded-lg border border-line bg-ink-850/60 px-3.5 py-3 text-left transition-colors duration-300 hover:border-marigold-500/40"
          >
            <span className="font-mono text-[0.72rem] tracking-tight text-bone-300 transition-colors duration-300 group-hover:text-bone-50">
              {p.title}
            </span>
            <span className="flex flex-wrap gap-1.5">
              {p.tech.slice(0, 2).map((t) => (
                <Tag key={t} className="px-2 py-0.5 text-[0.66rem]">
                  {t}
                </Tag>
              ))}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
};

export default ProjectChips;
