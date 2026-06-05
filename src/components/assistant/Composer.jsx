import { forwardRef, useState } from "react";
import { useAssistant } from "./assistantStore.js";

/**
 * Borderless, bottom-hairline-only input + submit. Enter submits; ArrowUp on an
 * empty field recalls the last query (REPL history affordance); "clear" resets
 * the transcript and keeps focus here.
 */
const Composer = forwardRef(function Composer(_props, ref) {
  const { submit, clear, lastUserQuery, transcript } = useAssistant();
  const [value, setValue] = useState("");

  const send = () => {
    const text = value.trim();
    if (!text) return;
    submit(text);
    setValue("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      send();
      return;
    }
    if (e.key === "ArrowUp" && value === "" && lastUserQuery) {
      e.preventDefault();
      setValue(lastUserQuery);
    }
  };

  return (
    <div className="border-t border-line-strong pt-4">
      <div className="flex items-center gap-3">
        <span aria-hidden className="font-mono text-sm text-marigold-500">
          Q—
        </span>
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Ask Likith a question"
          placeholder="Type, or pick a thread —"
          autoComplete="off"
          spellCheck="false"
          className="peer min-w-0 flex-1 border-0 border-b border-line bg-transparent pb-1.5 font-sans text-bone-100 placeholder:text-bone-500 transition-colors duration-300 focus:border-line-strong focus:outline-none"
        />
        <button
          type="button"
          onClick={send}
          aria-label="Send question"
          className="font-mono text-[0.7rem] uppercase tracking-widest text-bone-400 transition-colors duration-300 hover:text-bone-50"
        >
          send
        </button>
      </div>
      {transcript.length > 0 ? (
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={clear}
            className="font-mono text-[0.66rem] uppercase tracking-widest text-bone-500 transition-colors duration-300 hover:text-bone-300"
          >
            clear
          </button>
        </div>
      ) : null}
    </div>
  );
});

export default Composer;
