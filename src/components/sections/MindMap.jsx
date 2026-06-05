import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Section, { SectionHeading } from "../ui/Section";
import Reveal from "../ui/Reveal";
import Tag from "../ui/Tag";
import AnimatedText from "../ui/AnimatedText";
import { easeExpo, fadeUp, stagger } from "../../lib/motion";
import { experience } from "../../data/experience";
import {
  categories,
  techNodes,
  categoryNodes,
  categorySignature,
  projectSignatureTech,
} from "../../data/mindmap";

// motion member components bound to capitalized consts (jsx-uses-vars / no-unused-vars ^[A-Z_])
const MotionDiv = motion.div;
const MotionPath = motion.path;
const MotionCircle = motion.circle;
const MotionSpan = motion.span;
const MotionLi = motion.li;

// --- deterministic geometry (index math, no measurement) --------------------
const ROW_H = 56; // category rail row height (px)
const NODE_H = 44; // tech node height (px)
const LANE_W = 64; // SVG bracket lane width (px)
const SPINE_X = 24; // x of the vertical spine within the lane

// Lookup an experience entry by id (single source of truth for title/link).
const projectById = (id) => experience.find((e) => e.id === id);

// Short, human label for a project chip (drop the trailing " — ..." descriptor).
const projectLabel = (id) => {
  const p = projectById(id);
  if (!p) return id;
  return p.title.split(" — ")[0];
};

/* ------------------------------------------------------------------ *
 * useIsDesktop — md breakpoint (768px). StrictMode-safe matchMedia.
 * Used to fully drop the SVG layer (and its effects) on phones.
 * ------------------------------------------------------------------ */
const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
};

/* ================================================================== *
 * CategoryRail — Column A. Single-open accordion of six <button> rows.
 * Roving tabindex; ArrowUp/Down move focus AND open; Enter/Space open.
 * ================================================================== */
const CategoryRail = ({ openCategory, onOpen, reduceMotion }) => {
  const btnRefs = useRef([]);

  const focusRow = (i) => {
    const clamped = (i + categories.length) % categories.length;
    const el = btnRefs.current[clamped];
    if (el) el.focus();
  };

  const onKeyDown = (e, i) => {
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight": {
        e.preventDefault();
        const next = (i + 1) % categories.length;
        focusRow(next);
        onOpen(categories[next].id);
        break;
      }
      case "ArrowUp":
      case "ArrowLeft": {
        e.preventDefault();
        const prev = (i - 1 + categories.length) % categories.length;
        focusRow(prev);
        onOpen(categories[prev].id);
        break;
      }
      case "Home":
        e.preventDefault();
        focusRow(0);
        onOpen(categories[0].id);
        break;
      case "End":
        e.preventDefault();
        focusRow(categories.length - 1);
        onOpen(categories[categories.length - 1].id);
        break;
      default:
        break;
    }
  };

  return (
    <div className="divide-y divide-line border-y border-line">
      {categories.map((cat, i) => {
        const open = cat.id === openCategory;
        return (
          <button
            key={cat.id}
            ref={(el) => {
              btnRefs.current[i] = el;
            }}
            type="button"
            aria-expanded={open}
            aria-controls={`techlist-${cat.id}`}
            tabIndex={open ? 0 : -1}
            onClick={() => onOpen(cat.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            style={{ minHeight: ROW_H }}
            className="group flex w-full items-center gap-3 px-1 py-4 text-left font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-300 hover:bg-ink-850/40"
          >
            {/* leading dot — present (brighter) only when open; never color-only (paired with index brightness + text) */}
            <span className="relative flex h-2 w-2 flex-none items-center justify-center">
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  open ? "bg-marigold-300" : "bg-bone-600/50 group-hover:bg-bone-500"
                }`}
              />
              {open && !reduceMotion && (
                <span className="absolute inset-0 animate-ping rounded-full bg-marigold-500/50" />
              )}
            </span>

            <span
              className={`transition-colors duration-300 ${
                open ? "text-marigold-400" : "text-marigold-500/60"
              }`}
            >
              0{i + 1}
            </span>
            <span
              className={`flex-1 transition-colors duration-300 ${
                open ? "text-bone-50" : "text-bone-400 group-hover:text-bone-200"
              }`}
            >
              {cat.label}
            </span>
            <span
              className={`flex-none rounded-full border px-2 py-0.5 text-[0.62rem] tracking-[0.12em] transition-colors duration-300 ${
                open
                  ? "border-marigold-500/40 text-marigold-400"
                  : "border-line text-bone-500"
              }`}
            >
              {cat.count} tech
            </span>
          </button>
        );
      })}
    </div>
  );
};

/* ================================================================== *
 * BranchWires — decorative SVG (md+ only). Orthogonal elbow connectors
 * from the open category row out to each tech node, drawn top-to-bottom.
 * The selected wire tints marigold and carries one traveling pulse.
 * ================================================================== */
const BranchWires = ({ openCategory, nodeIds, selectedNodeId, hoveredNodeId, reduceMotion }) => {
  // Each node's center Y within the list column.
  const nodeY = (i) => i * NODE_H + NODE_H / 2;

  const count = nodeIds.length;
  const height = count * NODE_H;

  // Orthogonal connector for node i: a shared vertical spine (reading as a feed from
  // the open category above the lane) that branches right into each node's center.
  // The spine lives in the LANE's own coordinate space and starts at its top — it
  // must NOT use the category rail's row index, or it overshoots hundreds of px below
  // for later categories.
  const pathFor = (i) => `M ${SPINE_X} 0 V ${nodeY(i)} H ${LANE_W}`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={LANE_W}
      height={height}
      viewBox={`0 0 ${LANE_W} ${height}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 top-0 overflow-visible"
    >
      {nodeIds.map((id, i) => {
        const d = pathFor(i);
        const selected = id === selectedNodeId;
        const hovered = id === hoveredNodeId;
        const stroke = selected
          ? "var(--color-marigold-500, #c061b4)"
          : hovered
            ? "rgba(215,226,234,0.2)"
            : "rgba(215,226,234,0.1)";
        return (
          <g key={id}>
            <MotionPath
              // re-key by category so each path remounts and re-draws on open
              key={`${openCategory}-${id}`}
              d={d}
              fill="none"
              stroke={stroke}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1, stroke }}
              transition={{
                pathLength: reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.5, ease: easeExpo, delay: i * 0.06 },
                stroke: { duration: 0.3, ease: easeExpo },
              }}
            />
            {/* one traveling pulse on the selected wire only — never under reduced motion */}
            {selected && !reduceMotion && (
              <MotionCircle
                key={`pulse-${openCategory}-${id}`}
                r={3}
                fill="var(--color-marigold-400, #d486c8)"
                style={{ offsetPath: `path('${d}')`, willChange: "transform" }}
                initial={{ offsetDistance: "0%", opacity: 0 }}
                animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.6, ease: easeExpo }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

/* ================================================================== *
 * TechList — Column C listbox. Options = the open category's tech nodes.
 * Arrow/Home/End move selection; Enter/Space commit (focus -> panel).
 * ================================================================== */
const TechList = ({
  category,
  nodeIds,
  selectedNodeId,
  onSelect,
  onCommit,
  onHover,
  reduceMotion,
}) => {
  const listRef = useRef(null);
  const catLabel = categories.find((c) => c.id === category)?.label ?? "";

  const move = (delta) => {
    const idx = nodeIds.indexOf(selectedNodeId);
    const base = idx < 0 ? 0 : idx;
    const next = (base + delta + nodeIds.length) % nodeIds.length;
    onSelect(nodeIds[next]);
  };

  const onKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        e.preventDefault();
        move(1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        e.preventDefault();
        move(-1);
        break;
      case "Home":
        e.preventDefault();
        onSelect(nodeIds[0]);
        break;
      case "End":
        e.preventDefault();
        onSelect(nodeIds[nodeIds.length - 1]);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        // selection already follows arrows (live panel) — keep focus in the listbox
        onSelect(selectedNodeId);
        break;
      case "Escape":
        e.preventDefault();
        listRef.current?.blur();
        break;
      default:
        break;
    }
  };

  return (
    <ul
      ref={listRef}
      id={`techlist-${category}`}
      role="listbox"
      aria-label={`${catLabel} technologies`}
      aria-activedescendant={`node-${selectedNodeId}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="relative flex list-none flex-col gap-0 rounded-lg outline-none"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={category}
          initial={reduceMotion ? { opacity: 0 } : "hidden"}
          animate={reduceMotion ? { opacity: 1 } : "show"}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
          variants={reduceMotion ? undefined : stagger(0.06, 0.12)}
        >
          {nodeIds.map((id) => {
            const node = techNodes[id];
            const selected = id === selectedNodeId;
            const option = (
              <button
                type="button"
                id={`node-${id}`}
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                onClick={() => onCommit(id)}
                onMouseEnter={() => onHover(id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(id)}
                onBlur={() => onHover(null)}
                style={{ minHeight: NODE_H }}
                className={`flex w-full items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left font-mono text-[0.72rem] tracking-tight transition-colors duration-300 ${
                  selected
                    ? "border-marigold-500/40 bg-ink-800/80 text-bone-50"
                    : "border-line bg-ink-800/40 text-bone-500 hover:border-marigold-500/30 hover:text-bone-200"
                }`}
              >
                <span className="relative flex h-2 w-2 flex-none items-center justify-center">
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                      selected ? "bg-marigold-300" : "bg-bone-600/60"
                    }`}
                  />
                </span>
                <span className="truncate">{node.label}</span>
                {selected && (
                  <span className="ml-auto flex-none text-marigold-400" aria-hidden="true">
                    &rarr;
                  </span>
                )}
              </button>
            );

            return (
              <MotionLi
                key={id}
                style={{ minHeight: NODE_H, willChange: "transform, opacity" }}
                className="flex items-center"
                variants={reduceMotion ? undefined : fadeUp}
              >
                {option}
              </MotionLi>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </ul>
  );
};

/* ================================================================== *
 * DetailPanel — Column D. The resolved record. aria-live source of truth.
 * ================================================================== */
const DetailPanel = ({ data, headingRef, onJumpToTech, reduceMotion, sticky }) => {
  const catLabel = categories.find((c) => c.id === data.category)?.label ?? "";
  const projects = data.usedIn.map((id) => projectById(id)).filter(Boolean);

  const enter = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -6 },
      };

  return (
    <div
      className={`rounded-xl border border-line bg-ink-850 p-6 sm:p-8 ${
        sticky ? "md:sticky md:top-24" : ""
      }`}
    >
      {/* live region announces the resolved record on each selection */}
      <div aria-live="polite" className="sr-only">
        {`${data.label}. Used in ${data.resolveCount} ${
          data.resolveCount === 1 ? "system" : "systems"
        }: ${projects.map((p) => projectLabel(p.id)).join(", ")}.`}
      </div>

      {/* breadcrumb — the path through the tree, always legible */}
      <div className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-bone-500">
        {catLabel} <span className="text-bone-700">/</span>{" "}
        <span className="text-bone-300">{data.label}</span>
      </div>

      <AnimatePresence mode="wait">
        <MotionDiv
          key={data.id}
          initial={enter.initial}
          animate={enter.animate}
          exit={enter.exit}
          transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: easeExpo }}
        >
          {/* resolve echo — literal code voice; query token in marigold, count == usedIn.length */}
          <p className="mt-4 font-mono text-[0.78rem] text-bone-500">
            <span className="text-bone-600">&gt; </span>
            resolve(
            <span className="text-marigold-400">&quot;{data.label}&quot;</span>) -&gt;{" "}
            {data.resolveCount} {data.resolveCount === 1 ? "system" : "systems"}
          </p>

          {/* node heading with clip-reveal; receives focus on commit */}
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="mt-3 text-3xl font-medium leading-tight text-bone-50 outline-none sm:text-4xl"
          >
            {reduceMotion ? (
              data.label
            ) : (
              <MotionSpan
                className="inline-block"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0 0 0)" }}
                transition={{ duration: 0.5, ease: easeExpo }}
              >
                {data.label}
              </MotionSpan>
            )}
          </h3>

          <span className="mt-4 block h-px w-12 bg-marigold-500/60" />

          {/* the decision blurb — re-keyed per node so it re-fires char-by-char */}
          <AnimatedText
            key={data.id}
            text={data.decision}
            className="mt-4 max-w-prose leading-relaxed text-bone-300"
          />

          {/* USED IN — clickable project chips (reverse-link) */}
          {projects.length > 0 && (
            <div className="mt-6">
              <div className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-bone-500">
                Used in
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {projects.map((p) => {
                  const target = projectSignatureTech[p.id];
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onJumpToTech(target)}
                      aria-label={`Jump to ${
                        techNodes[target]?.label ?? "related tech"
                      }, the lead technology of ${projectLabel(p.id)}`}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-800/60 px-3 py-1.5 font-mono text-[0.72rem] tracking-tight text-bone-300 transition-colors duration-300 hover:border-marigold-500/40 hover:text-bone-50"
                    >
                      {projectLabel(p.id)}
                      <span className="text-marigold-500/70" aria-hidden="true">
                        &rarr;
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* co-technologies */}
          {data.co.length > 0 && (
            <div className="mt-6">
              <div className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-bone-500">
                Pairs with
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.co.map((c) => (
                  <Tag key={c}>{c}</Tag>
                ))}
              </div>
            </div>
          )}

        </MotionDiv>
      </AnimatePresence>
    </div>
  );
};

/* ================================================================== *
 * MindMap (section) — owns state, geometry shell, wiring.
 * ================================================================== */
const MindMap = () => {
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  const [openCategory, setOpenCategory] = useState("frontend");
  const [selectedNodeId, setSelectedNodeId] = useState("react");
  const [hoveredNodeId, setHoveredNodeId] = useState(null);

  const pendingFocus = useRef(false);
  // Callback ref on the resolved-record heading: focus it the moment it mounts, but
  // only when an explicit commit set the pending flag. This is immune to the panel's
  // AnimatePresence mode="wait" exit timing (the ref fires exactly at mount) and
  // never steals focus on initial render or plain arrow-key selection.
  const focusHeading = useCallback((el) => {
    if (el && pendingFocus.current) {
      pendingFocus.current = false;
      el.focus();
    }
  }, []);

  const nodeIds = useMemo(
    () => categoryNodes[openCategory] ?? [],
    [openCategory],
  );
  const selectedNode = useMemo(
    () => techNodes[selectedNodeId],
    [selectedNodeId],
  );

  // Open a category and auto-select its signature node (panel never empties).
  const handleOpen = useCallback((catId) => {
    setOpenCategory((prev) => {
      if (prev === catId) return prev;
      const sig = categorySignature[catId] ?? categoryNodes[catId]?.[0];
      if (sig) setSelectedNodeId(sig);
      return catId;
    });
  }, []);

  const handleSelect = useCallback((nodeId) => {
    setSelectedNodeId(nodeId);
  }, []);

  // Commit: load the panel; DetailPanel's commit effect moves focus to the resolved
  // heading once the swapped content has mounted. The token gates that focus so it
  // fires only on explicit commit, never on arrow-select or category-open.
  const handleCommit = useCallback((nodeId) => {
    pendingFocus.current = true;
    setSelectedNodeId(nodeId);
  }, []);

  // Reverse-link: jump selection to a project's signature tech + open its category.
  const handleJumpToTech = useCallback((nodeId) => {
    const node = techNodes[nodeId];
    if (!node) return;
    pendingFocus.current = true;
    setOpenCategory(node.category);
    setSelectedNodeId(nodeId);
  }, []);

  return (
    <Section id="system">
      <SectionHeading index="03" label="System" title="HOW THE STACK FITS TOGETHER." />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
        {/* Tree column: rail + (desktop) wire lane + tech list */}
        <div className="md:col-span-5">
          <Reveal>
            <CategoryRail
              openCategory={openCategory}
              onOpen={handleOpen}
              reduceMotion={reduceMotion}
            />
          </Reveal>

          {/* Tech nodes — on desktop the SVG lane sits to the left of the list */}
          <div className="relative mt-8 flex">
            {isDesktop && (
              <div
                className="relative flex-none"
                style={{ width: LANE_W, minHeight: nodeIds.length * NODE_H }}
                aria-hidden="true"
              >
                <BranchWires
                  openCategory={openCategory}
                  nodeIds={nodeIds}
                  selectedNodeId={selectedNodeId}
                  hoveredNodeId={hoveredNodeId}
                  reduceMotion={reduceMotion}
                />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <TechList
                category={openCategory}
                nodeIds={nodeIds}
                selectedNodeId={selectedNodeId}
                onSelect={handleSelect}
                onCommit={handleCommit}
                onHover={setHoveredNodeId}
                reduceMotion={reduceMotion}
              />
            </div>
          </div>
        </div>

        {/* Detail panel — sticky on desktop, inline below the list on mobile */}
        <div className="md:col-span-7">
          {selectedNode && (
            <DetailPanel
              data={selectedNode}
              headingRef={focusHeading}
              onJumpToTech={handleJumpToTech}
              reduceMotion={reduceMotion}
              sticky={isDesktop}
            />
          )}
        </div>
      </div>
    </Section>
  );
};

export default MindMap;
