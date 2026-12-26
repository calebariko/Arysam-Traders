import { useEffect, useState } from "react";
import { Link } from "react-router";

function PillStack({ items, interval = 2500, showPauseButton = false }) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (isPaused || isHeld || reduceMotion) return;

    const id = setInterval(
      () => setActive((current) => (current + 1) % items.length),
      interval,
    );

    return () => clearInterval(id);
  }, [isPaused, isHeld, reduceMotion, interval, items.length]);

  return (
    <div className={`pill-stack ${reduceMotion ? "pill-stack--static" : ""}`}>
      <div
        className="pill-stack__deck"
        onMouseEnter={() => setIsHeld(true)}
        onMouseLeave={() => setIsHeld(false)}
        onFocus={() => setIsHeld(true)}
        onBlur={() => setIsHeld(false)}
      >
        {items.map(({ name, type, to }, index) => {
          const position = (index - active + items.length) % items.length;
          let state = position < 3 ? position : "hidden";
          if (position === items.length - 1) state = "leaving";
          // only visible pill can be clicked or focused
          const isReachable = reduceMotion ? position < 3 : position === 0;

          return (
            // each pill is a link
            <Link
              to={to}
              className="pill-stack__pill"
              data-state={state}
              inert={!isReachable}
              key={name}
            >
              <span className="pill-stack__tag">{type}</span>
              <span className="pill-stack__name">{name}</span>
            </Link>
          );
        })}
      </div>

      {showPauseButton && !reduceMotion && (
        <button
          type="button"
          className="pill-stack__control"
          
          aria-label={isPaused ? "Play the rotation" : "Pause the rotation"}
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

      {/* the names, for screen readers */}
      <ul className="pill-stack__list">
        {items.map(({ name }) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default PillStack;