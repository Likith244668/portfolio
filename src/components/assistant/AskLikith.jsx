import { useEffect, useRef } from "react";
import { AnimatePresence } from "motion/react";
import { AssistantProvider } from "./AssistantContext.jsx";
import { useAssistant } from "./assistantStore.js";
import AssistantDock from "./AssistantDock.jsx";
import AssistantPanel from "./AssistantPanel.jsx";

const isTypingTarget = (el) => {
  if (!el) return false;
  const tag = el.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    el.isContentEditable
  );
};

/**
 * Inner shell — has access to the assistant context. Owns:
 *  - the global "/" open shortcut (ignored when typing in a field),
 *  - body-scroll lock while open,
 *  - returning focus to the dock on close,
 *  - the one-shot dock "breath" key when a message lands while closed.
 */
function AskLikithShell() {
  const { isOpen, open, transcript } = useAssistant();
  const dockWasOpen = useRef(false);

  // Global "/" opens the dock unless the user is typing somewhere.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (isTypingTarget(document.activeElement)) return;
      if (isOpen) return;
      e.preventDefault();
      open();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, open]);

  // Body-scroll lock while open; restored on close/unmount.
  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Return focus to the dock when the panel closes (after having been open).
  useEffect(() => {
    if (isOpen) {
      dockWasOpen.current = true;
    } else if (dockWasOpen.current) {
      dockWasOpen.current = false;
      const dock = document.querySelector('[aria-haspopup="dialog"]');
      if (dock instanceof HTMLElement) dock.focus();
    }
  }, [isOpen]);

  // The dock's marigold dot "breathes" once whenever a new message lands while
  // the panel is closed. We model this as a remount key (no setState-in-effect):
  // while closed the key tracks transcript.length, so a new turn remounts the
  // dot and replays its one-shot breath; while open the key is frozen so it
  // never breathes for answers the visitor is already watching arrive.
  const pulseKey = isOpen ? "open" : `m${transcript.length}`;

  return (
    <>
      <AssistantDock pulseKey={pulseKey} animateBreath={!isOpen && transcript.length > 0} />
      <AnimatePresence>
        {isOpen ? <AssistantPanel key="panel" /> : null}
      </AnimatePresence>
    </>
  );
}

/**
 * Ask Likith — the docked "interview transcript" assistant. Single default-export
 * root the integrator mounts once (after <Footer/> in App.jsx). Owns the provider;
 * everything else lives inside the context. Fixed-position, z-[55].
 */
export default function AskLikith() {
  return (
    <AssistantProvider>
      <AskLikithShell />
    </AssistantProvider>
  );
}
