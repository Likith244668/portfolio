import { createContext, useContext } from "react";

// Shared context + consumer hook live here (a plain module) so the provider
// file can export only its component — keeping react-refresh happy.
export const AssistantContext = createContext(null);

export function useAssistant() {
  const ctx = useContext(AssistantContext);
  if (!ctx) throw new Error("useAssistant must be used within AssistantProvider");
  return ctx;
}

let turnSeq = 0;
export const nextId = () => {
  turnSeq += 1;
  return `t${turnSeq}`;
};

export function transcriptReducer(state, action) {
  switch (action.type) {
    case "push":
      return [...state, action.turn];
    case "clear":
      return [];
    default:
      return state;
  }
}
