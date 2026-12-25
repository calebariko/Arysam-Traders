import { useEffect, useState } from "react";

function PillStack({ items, interval = 2500, showPauseButton = false }) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (isPaused || isHovered || reduceMotion) return;

    const id = setInterval(
      () => setActive((current) => (current + 1) % items.length),
      interval,
    );

    return () => clearInterval(id);
  }, [isPaused, isHovered, reduceMotion, interval, items.length]);

  return (
    <div
      className="pill-stack"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        className="pill-stack__deck"
        aria-pressed={isPaused}
        disabled={reduceMotion}
        aria-label="Pause the rotating resource names"
        onClick={() => setIsPaused((paused) => !paused)}
      >
        {items.map(({ name, type }, index) => {
          const position = (index - active + items.length) % items.length;
          let state = position < 3 ? position : "hidden";
          if (position === items.length - 1) state = "leaving";

          return (
            <span
              className="pill-stack__pill"
              data-state={state}
              aria-hidden="true"
              key={name}
            >
              <span className="pill-stack__tag">{type}</span>
              <span className="pill-stack__name">{name}</span>
            </span>
          );
        })}
      </button>

      {showPauseButton && !reduceMotion && (
        <button
          type="button"
          className="pill-stack__control"
          aria-label={isPaused ? "Play" : "Pause"}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path
              fill="currentColor"
              d={isPaused ? "M3 1l10 6-10 6z" : "M2 1h3v12H2zM9 1h3v12H9z"}
            />
          </svg>
        </button>
      )}
    </div>
  );
}

export default PillStack;
