import { useEffect, useState } from "react";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counts from 0 to target once shouldStart is true, slowing near the end.
export default function useCountUp(target, shouldStart, duration = 1400) {
  const [count, setCount] = useState(() =>
    prefersReducedMotion() ? target : 0,
  );

  useEffect(() => {
    if (!shouldStart || prefersReducedMotion()) return;

    let frameId;
    let startTime;

    function step(time) {
      startTime ??= time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(target * eased));

      if (progress < 1) frameId = requestAnimationFrame(step);
    }

    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, [target, shouldStart, duration]);

  return count;
}