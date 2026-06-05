import { useEffect, useState } from "react";
import { profile } from "../../data/site.js";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

const cityFromLocation = (loc) => String(loc || "").split(",")[0].trim();

/**
 * Quiet "Hyderabad · GMT+5:30 · HH:mm" mono punctuation in the header — the
 * subtle "real person" device. Ticks every 30s; aria-hidden decoration.
 */
const LiveClock = () => {
  const [now, setNow] = useState(() => fmt.format(new Date()));

  useEffect(() => {
    const id = setInterval(() => setNow(fmt.format(new Date())), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      aria-hidden
      className="font-mono text-[0.68rem] tracking-tight text-bone-500"
    >
      {cityFromLocation(profile.location)} · {profile.timezone} · {now}
    </span>
  );
};

export default LiveClock;
