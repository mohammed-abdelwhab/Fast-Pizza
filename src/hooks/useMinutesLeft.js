import { useEffect, useState } from "react";

// re-check the clock every 30 seconds
const TICK_MS = 30_000;

//* The timer is set up once (on mount) and we run this effect to cleanup when the component unmounts

export function useMinutesLeft(deadline) {
  const [now, setNow] = useState(() => Date.now());

  // "without Cleanup, the timer runs after component unmounts"
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(id);
  }, []);

  // this effect returns the now state
  return Math.round((new Date(deadline).getTime() - now) / 60_000);
}
