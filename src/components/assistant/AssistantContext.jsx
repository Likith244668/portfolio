import { useCallback, useMemo, useReducer, useRef, useState } from "react";
import { matchIntent, FALLBACK } from "../../data/assistant.js";
import {
  AssistantContext,
  nextId,
  transcriptReducer,
} from "./assistantStore.js";

/**
 * Single source of open/close + transcript state, mounted once by AskLikith so
 * the dock and panel share it. Holds the in-flight turn id (for cancellable
 * typing) and the last user query (for ↑-recall in the composer).
 */
export function AssistantProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [transcript, dispatch] = useReducer(transcriptReducer, []);
  const [lastUserQuery, setLastUserQuery] = useState("");
  // The id of the turn whose answer is still typing — used to cancel/skip it.
  const inFlightTurnId = useRef(null);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  const submit = useCallback((rawText) => {
    const text = String(rawText || "").trim();
    if (!text) return;

    // The panel owns the typing MotionValue; here we just record that a new
    // turn supersedes any previous in-flight one.
    inFlightTurnId.current = null;
    setLastUserQuery(text);

    const { intent, matchedKeywords } = matchIntent(text);
    const id = nextId();

    if (!intent) {
      dispatch({
        type: "push",
        turn: {
          id,
          q: text,
          intentId: null,
          trace: FALLBACK.trace,
          answer: FALLBACK.answer,
          reoffer: true,
        },
      });
      inFlightTurnId.current = id;
      return;
    }

    const n = matchedKeywords.length;
    dispatch({
      type: "push",
      turn: {
        id,
        q: text,
        intentId: intent.id,
        trace: `routed → ${intent.id} · ${n} keyword${n === 1 ? "" : "s"} matched`,
        answer: intent.answer,
        deepLink: intent.deepLinkId || null,
        action: intent.action || null,
        projectIds: intent.projectIds || null,
        cta: intent.cta || null,
        showAvailableDot: !!intent.showAvailableDot,
      },
    });
    inFlightTurnId.current = id;
  }, []);

  const clear = useCallback(() => {
    inFlightTurnId.current = null;
    dispatch({ type: "clear" });
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      open,
      close,
      toggle,
      transcript,
      submit,
      clear,
      lastUserQuery,
      inFlightTurnId,
    }),
    [isOpen, open, close, toggle, transcript, submit, clear, lastUserQuery]
  );

  return (
    <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>
  );
}
